// ==========================================
// JJ TECH - DATA SERVICE (HYBRID CLOUD & LOCAL PERSISTENCE ENGINE)
// ==========================================
import { 
  collection, 
  doc, 
  getDocs, 
  setDoc, 
  deleteDoc, 
  onSnapshot,
  writeBatch
} from 'firebase/firestore';
import { db, isFirebaseConnected, uploadMediaToStorage } from '../config/firebase';
import { 
  INITIAL_PRODUCTS, 
  INITIAL_FINANCIAL_METRICS, 
  INITIAL_QUOTES, 
  INITIAL_BOOKINGS, 
  INITIAL_PROJECTS,
  INITIAL_USERS
} from './seedData';

const STORAGE_KEYS = {
  PRODUCTS: 'jjtech_products_v1',
  FINANCES: 'jjtech_finances_v1',
  QUOTES: 'jjtech_quotes_v1',
  BOOKINGS: 'jjtech_bookings_v1',
  USER_QUOTES: 'jjtech_user_quotes_v1',
  PROJECTS: 'jjtech_projects_v1',
  USERS: 'jjtech_users_v2',
  ACCESS_LOGS: 'jjtech_access_logs_v1'
};

const COLLECTIONS = {
  PRODUCTS: 'jjtech_products',
  FINANCES: 'jjtech_settings',
  QUOTES: 'jjtech_quotes',
  BOOKINGS: 'jjtech_bookings',
  PROJECTS: 'jjtech_projects',
  USERS: 'jjtech_users',
  ACCESS_LOGS: 'jjtech_access_logs'
};

// Safe LocalStorage helpers
const getStoredData = (key, fallback) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch (e) {
    console.warn(`Error reading localStorage key ${key}:`, e);
    return fallback;
  }
};

const setStoredData = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.warn(`Error saving localStorage key ${key}:`, e);
  }
};

const sanitizeForFirestore = (obj) => {
  if (!obj || typeof obj !== 'object') return obj;
  if (Array.isArray(obj)) {
    return obj.map(item => sanitizeForFirestore(item));
  }
  const clean = {};
  Object.keys(obj).forEach(key => {
    const val = obj[key];
    if (val !== undefined) {
      if (val !== null && typeof val === 'object' && !(val instanceof Date)) {
        clean[key] = sanitizeForFirestore(val);
      } else {
        clean[key] = val;
      }
    }
  });
  return clean;
};

const mergeCatalogSeed = (currentList, seedList, v2AnchorIds = []) => {
  const list = Array.isArray(currentList) ? [...currentList] : [];
  const existingMap = new Map(list.map((item, idx) => [item.id, idx]));
  const shouldInsertMissing = v2AnchorIds.length === 0 || !list.some(item => v2AnchorIds.includes(item.id));
  const updatedCloudItems = [];
  let hasChanges = false;

  seedList.forEach((seedItem) => {
    const existingIdx = existingMap.get(seedItem.id);
    if (existingIdx === undefined) {
      if (shouldInsertMissing) {
        list.push(seedItem);
        updatedCloudItems.push(seedItem);
        hasChanges = true;
      }
    } else {
      const current = list[existingIdx];
      const isLegacyImage = typeof current.image === 'string' && current.image.startsWith('/assets/images/');
      const hasNewProductImage = typeof seedItem.image === 'string' && seedItem.image.startsWith('/assets/products/');
      if (isLegacyImage && hasNewProductImage) {
        const upgraded = { ...current, ...seedItem };
        list[existingIdx] = upgraded;
        updatedCloudItems.push(upgraded);
        hasChanges = true;
      }
    }
  });

  return { merged: list, hasChanges, updatedCloudItems };
};

export const dataService = {
  isCloudActive: () => isFirebaseConnected,

  // ==========================================
  // CLOUD SYNC & REALTIME SUBSCRIPTION
  // ==========================================
  subscribeToCloudSync: (onUpdateCallback) => {
    if (!isFirebaseConnected || !db) {
      return () => {};
    }

    const unsubscribers = [];
    let syncedSeedProducts = false;
    let syncedSeedProjects = false;

    const syncBatchItems = async (collectionName, items) => {
      if (!items || items.length === 0) return;
      try {
        const batch = writeBatch(db);
        items.forEach(item => {
          batch.set(doc(db, collectionName, item.id), sanitizeForFirestore(item), { merge: true });
        });
        await batch.commit();
      } catch (err) {
        console.warn(`Aviso al sincronizar ${collectionName} en Firestore:`, err.message);
      }
    };

    try {
      // 1. Productos en Tiempo Real
      const prodCol = collection(db, COLLECTIONS.PRODUCTS);
      const unsubProd = onSnapshot(prodCol, (snapshot) => {
        if (!snapshot.empty) {
          const cloudProducts = [];
          snapshot.forEach(docSnap => cloudProducts.push({ id: docSnap.id, ...docSnap.data() }));
          const { merged, updatedCloudItems } = mergeCatalogSeed(cloudProducts, INITIAL_PRODUCTS, ['prod-cort-04', 'prod-ent-04', 'prod-seg-04']);
          setStoredData(STORAGE_KEYS.PRODUCTS, merged);
          onUpdateCallback({ products: merged });
          if (!syncedSeedProducts && updatedCloudItems.length > 0) {
            syncedSeedProducts = true;
            syncBatchItems(COLLECTIONS.PRODUCTS, updatedCloudItems);
          }
        } else {
          // Si la base en la nube está vacía, sembramos el catálogo inicial JJ Tech
          dataService.seedCloudIfEmpty();
        }
      }, (error) => {
        console.warn("Firestore snapshot products warning:", error.message);
      });
      unsubscribers.push(unProdSafe(unsubProd));

      // 2. Proyectos / Portafolio en Tiempo Real
      const projCol = collection(db, COLLECTIONS.PROJECTS);
      const unsubProj = onSnapshot(projCol, (snapshot) => {
        if (!snapshot.empty) {
          const cloudProjects = [];
          snapshot.forEach(docSnap => cloudProjects.push({ id: docSnap.id, ...docSnap.data() }));
          const { merged, updatedCloudItems } = mergeCatalogSeed(cloudProjects, INITIAL_PROJECTS, ['proj-05', 'proj-06']);
          setStoredData(STORAGE_KEYS.PROJECTS, merged);
          onUpdateCallback({ projects: merged });
          if (!syncedSeedProjects && updatedCloudItems.length > 0) {
            syncedSeedProjects = true;
            syncBatchItems(COLLECTIONS.PROJECTS, updatedCloudItems);
          }
        } else if (!syncedSeedProjects) {
          syncedSeedProjects = true;
          syncBatchItems(COLLECTIONS.PROJECTS, INITIAL_PROJECTS);
        }
      }, (error) => {
        console.warn("Firestore snapshot projects warning:", error.message);
      });
      unsubscribers.push(unProdSafe(unsubProj));

      // 3. Cotizaciones en Tiempo Real
      const quotesCol = collection(db, COLLECTIONS.QUOTES);
      const unsubQuotes = onSnapshot(quotesCol, (snapshot) => {
        if (!snapshot.empty) {
          const cloudQuotes = [];
          snapshot.forEach(docSnap => cloudQuotes.push({ id: docSnap.id, ...docSnap.data() }));
          setStoredData(STORAGE_KEYS.QUOTES, cloudQuotes);
          onUpdateCallback({ quotes: cloudQuotes });
        }
      }, (error) => {
        console.warn("Firestore snapshot quotes warning:", error.message);
      });
      unsubscribers.push(unProdSafe(unsubQuotes));

      // 4. Mantenimientos / Bookings en Tiempo Real
      const bookingsCol = collection(db, COLLECTIONS.BOOKINGS);
      const unsubBookings = onSnapshot(bookingsCol, (snapshot) => {
        if (!snapshot.empty) {
          const cloudBookings = [];
          snapshot.forEach(docSnap => cloudBookings.push({ id: docSnap.id, ...docSnap.data() }));
          setStoredData(STORAGE_KEYS.BOOKINGS, cloudBookings);
          onUpdateCallback({ bookings: cloudBookings });
        }
      }, (error) => {
        console.warn("Firestore snapshot bookings warning:", error.message);
      });
      unsubscribers.push(unProdSafe(unsubBookings));

      // 5. Usuarios & Roles en Tiempo Real
      const usersCol = collection(db, COLLECTIONS.USERS);
      const unsubUsers = onSnapshot(usersCol, (snapshot) => {
        if (!snapshot.empty) {
          const cloudUsers = [];
          snapshot.forEach(docSnap => cloudUsers.push({ id: docSnap.id, ...docSnap.data() }));
          setStoredData(STORAGE_KEYS.USERS, cloudUsers);
          onUpdateCallback({ users: cloudUsers });
        } else {
          dataService.seedUsersIfEmpty();
        }
      }, (error) => {
        console.warn("Firestore snapshot users warning:", error.message);
      });
      unsubscribers.push(unProdSafe(unsubUsers));

      // 6. Historial de Accesos (Auditoría) en Tiempo Real
      const logsCol = collection(db, COLLECTIONS.ACCESS_LOGS);
      const unsubLogs = onSnapshot(logsCol, (snapshot) => {
        if (!snapshot.empty) {
          const cloudLogs = [];
          snapshot.forEach(docSnap => cloudLogs.push({ id: docSnap.id, ...docSnap.data() }));
          cloudLogs.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
          setStoredData(STORAGE_KEYS.ACCESS_LOGS, cloudLogs);
          onUpdateCallback({ accessLogs: cloudLogs });
        }
      }, (error) => {
        console.warn("Firestore snapshot logs warning:", error.message);
      });
      unsubscribers.push(unProdSafe(unsubLogs));

    } catch (e) {
      console.warn("Error configurando observadores Firestore:", e.message);
    }

    return () => {
      unsubscribers.forEach(fn => {
        try { if (typeof fn === 'function') fn(); } catch (_) {}
      });
    };
  },

  // Si Firestore está recién creado y vacío, migra automáticamente el catálogo
  seedCloudIfEmpty: async () => {
    if (!isFirebaseConnected || !db) return;
    try {
      const snap = await getDocs(collection(db, COLLECTIONS.PRODUCTS));
      if (snap.empty) {
        console.log("🚀 Sincronizando catálogo inicial JJ Tech a Google Firestore...");
        const batch = writeBatch(db);
        for (const prod of INITIAL_PRODUCTS) {
          batch.set(doc(db, COLLECTIONS.PRODUCTS, prod.id), sanitizeForFirestore(prod));
        }
        for (const proj of INITIAL_PROJECTS) {
          batch.set(doc(db, COLLECTIONS.PROJECTS, proj.id), sanitizeForFirestore(proj));
        }
        for (const u of INITIAL_USERS) {
          batch.set(doc(db, COLLECTIONS.USERS, u.id), sanitizeForFirestore(u));
        }
        batch.set(doc(db, COLLECTIONS.FINANCES, 'financial_metrics'), sanitizeForFirestore(INITIAL_FINANCIAL_METRICS));
        
        await Promise.race([
          batch.commit(),
          new Promise((_, reject) => setTimeout(() => reject(new Error("Timeout al escribir en Firestore")), 4500))
        ]);
        console.log("✅ Catálogo inicial sincronizado en Firestore exitosamente.");
      }
    } catch (err) {
      console.warn("Nota Firestore: Si ves error de permisos, asegúrate de activar las reglas en Firebase Console:", err.message);
    }
  },

  seedUsersIfEmpty: async () => {
    if (!isFirebaseConnected || !db) return;
    try {
      const snapUsers = await getDocs(collection(db, COLLECTIONS.USERS));
      if (snapUsers.empty) {
        const batch = writeBatch(db);
        for (const u of INITIAL_USERS) {
          batch.set(doc(db, COLLECTIONS.USERS, u.id), sanitizeForFirestore(u));
        }
        await batch.commit();
      }
    } catch (_) {}
  },

  // Subida de archivos / fotos a Firebase Storage con fallback a Base64
  uploadMedia: async (fileOrDataUrl, path) => {
    return await uploadMediaToStorage(fileOrDataUrl, path);
  },

  // ==========================================
  // PRODUCTS CRUD (HYBRID)
  // ==========================================
  getProducts: () => {
    const stored = getStoredData(STORAGE_KEYS.PRODUCTS, null);
    if (!stored || !Array.isArray(stored)) {
      setStoredData(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS);
      return INITIAL_PRODUCTS;
    }
    const { merged, hasChanges } = mergeCatalogSeed(stored, INITIAL_PRODUCTS, ['prod-cort-04', 'prod-ent-04', 'prod-seg-04']);
    if (hasChanges) {
      setStoredData(STORAGE_KEYS.PRODUCTS, merged);
    }
    return merged;
  },

  saveProduct: async (product) => {
    const products = dataService.getProducts();
    let updated;
    let finalProduct = { ...product };

    if (finalProduct.id) {
      updated = products.map(p => p.id === finalProduct.id ? { ...p, ...finalProduct } : p);
    } else {
      finalProduct.id = `prod-${Date.now()}`;
      finalProduct.rating = finalProduct.rating || 5.0;
      updated = [finalProduct, ...products];
    }
    setStoredData(STORAGE_KEYS.PRODUCTS, updated);

    // Sync to Firestore en background sin bloquear la interfaz
    if (isFirebaseConnected && db) {
      try {
        const cleanProduct = sanitizeForFirestore(finalProduct);
        Promise.race([
          setDoc(doc(db, COLLECTIONS.PRODUCTS, finalProduct.id), cleanProduct, { merge: true }),
          new Promise((_, reject) => setTimeout(() => reject(new Error("Timeout Firestore")), 3500))
        ]).catch(err => {
          console.warn("Aviso Firestore productos (guardado localmente):", err.message);
        });
      } catch (err) {
        console.warn("Error guardando producto en Firestore:", err);
      }
    }

    return updated;
  },

  deleteProduct: async (productId) => {
    const products = dataService.getProducts();
    const updated = products.filter(p => p.id !== productId);
    setStoredData(STORAGE_KEYS.PRODUCTS, updated);

    if (isFirebaseConnected && db) {
      try {
        Promise.race([
          deleteDoc(doc(db, COLLECTIONS.PRODUCTS, productId)),
          new Promise((_, reject) => setTimeout(() => reject(new Error("Timeout Firestore")), 3500))
        ]).catch(err => {
          console.warn("Aviso eliminando en Firestore:", err.message);
        });
      } catch (err) {
        console.warn("Error eliminando producto en Firestore:", err);
      }
    }

    return updated;
  },

  // ==========================================
  // FINANCIAL ANALYTICS & MOODBOARD
  // ==========================================
  getFinancialMetrics: () => {
    return getStoredData(STORAGE_KEYS.FINANCES, INITIAL_FINANCIAL_METRICS);
  },

  recordTransaction: async (amount, cost, category, line) => {
    const metrics = dataService.getFinancialMetrics();
    const net = amount - cost;

    metrics.totalRevenue += amount;
    metrics.operatingExpenses += cost;
    metrics.netProfit += net;
    metrics.profitMarginPercentage = Number(((metrics.netProfit / metrics.totalRevenue) * 100).toFixed(1));

    const lineItem = metrics.revenueByLine.find(l => l.line.toLowerCase().includes(line.toLowerCase()));
    if (lineItem) {
      lineItem.revenue += amount;
      lineItem.count += 1;
    }

    setStoredData(STORAGE_KEYS.FINANCES, metrics);

    if (isFirebaseConnected && db) {
      try {
        await setDoc(doc(db, COLLECTIONS.FINANCES, 'financial_metrics'), metrics, { merge: true });
      } catch (err) {
        console.error("Error guardando finanzas en Firestore:", err);
      }
    }

    return metrics;
  },

  // ==========================================
  // QUOTES (COTIZACIONES)
  // ==========================================
  getQuotes: () => {
    return getStoredData(STORAGE_KEYS.QUOTES, INITIAL_QUOTES);
  },

  saveQuote: async (quote) => {
    const quotes = dataService.getQuotes();
    const newQuote = {
      ...quote,
      id: quote.id || `COT-${new Date().getFullYear()}-${String(quotes.length + 1).padStart(4, '0')}`,
      date: new Date().toISOString().split('T')[0],
      status: quote.status || "Guardada"
    };
    const updated = [newQuote, ...quotes];
    setStoredData(STORAGE_KEYS.QUOTES, updated);

    if (isFirebaseConnected && db) {
      try {
        await setDoc(doc(db, COLLECTIONS.QUOTES, newQuote.id), newQuote, { merge: true });
      } catch (err) {
        console.error("Error guardando cotización en Firestore:", err);
      }
    }

    return newQuote;
  },

  updateQuoteStatus: async (quoteId, status) => {
    const quotes = dataService.getQuotes();
    let targetQuote = null;
    const updated = quotes.map(q => {
      if (q.id === quoteId) {
        targetQuote = { ...q, status };
        return targetQuote;
      }
      return q;
    });
    setStoredData(STORAGE_KEYS.QUOTES, updated);

    if (isFirebaseConnected && db && targetQuote) {
      try {
        await setDoc(doc(db, COLLECTIONS.QUOTES, quoteId), { status }, { merge: true });
      } catch (err) {
        console.error("Error actualizando cotización en Firestore:", err);
      }
    }

    return updated;
  },

  // ==========================================
  // BOOKINGS (MANTENIMIENTOS)
  // ==========================================
  getBookings: () => {
    return getStoredData(STORAGE_KEYS.BOOKINGS, INITIAL_BOOKINGS);
  },

  saveBooking: async (booking) => {
    const bookings = dataService.getBookings();
    const newBooking = {
      ...booking,
      id: booking.id || `CIT-${String(bookings.length + 1).padStart(4, '0')}`,
      createdAt: new Date().toISOString(),
      status: "Confirmado"
    };
    const updated = [newBooking, ...bookings];
    setStoredData(STORAGE_KEYS.BOOKINGS, updated);

    if (isFirebaseConnected && db) {
      try {
        await setDoc(doc(db, COLLECTIONS.BOOKINGS, newBooking.id), newBooking, { merge: true });
      } catch (err) {
        console.error("Error guardando cita en Firestore:", err);
      }
    }

    return newBooking;
  },

  updateBookingStatus: async (bookingId, status) => {
    const bookings = dataService.getBookings();
    const updated = bookings.map(b => b.id === bookingId ? { ...b, status } : b);
    setStoredData(STORAGE_KEYS.BOOKINGS, updated);

    if (isFirebaseConnected && db) {
      try {
        await setDoc(doc(db, COLLECTIONS.BOOKINGS, bookingId), { status }, { merge: true });
      } catch (err) {
        console.error("Error actualizando cita en Firestore:", err);
      }
    }

    return updated;
  },

  // ==========================================
  // REAL PROJECTS / OBRAS
  // ==========================================
  getProjects: () => {
    const stored = getStoredData(STORAGE_KEYS.PROJECTS, null);
    if (!stored || !Array.isArray(stored)) {
      setStoredData(STORAGE_KEYS.PROJECTS, INITIAL_PROJECTS);
      return INITIAL_PROJECTS;
    }
    const { merged, hasChanges } = mergeCatalogSeed(stored, INITIAL_PROJECTS, ['proj-05', 'proj-06']);
    if (hasChanges) {
      setStoredData(STORAGE_KEYS.PROJECTS, merged);
    }
    return merged;
  },

  saveProject: async (project) => {
    const projects = dataService.getProjects();
    let updated;
    let finalProject = { ...project };

    if (finalProject.id) {
      updated = projects.map(p => p.id === finalProject.id ? { ...p, ...finalProject } : p);
    } else {
      finalProject.id = `proj-${Date.now()}`;
      updated = [finalProject, ...projects];
    }
    setStoredData(STORAGE_KEYS.PROJECTS, updated);

    if (isFirebaseConnected && db) {
      try {
        const cleanProject = sanitizeForFirestore(finalProject);
        Promise.race([
          setDoc(doc(db, COLLECTIONS.PROJECTS, finalProject.id), cleanProject, { merge: true }),
          new Promise((_, reject) => setTimeout(() => reject(new Error("Timeout Firestore")), 3500))
        ]).catch(err => {
          console.warn("Aviso Firestore proyectos (guardado localmente):", err.message);
        });
      } catch (err) {
        console.warn("Error guardando proyecto en Firestore:", err);
      }
    }

    return updated;
  },

  deleteProject: async (projectId) => {
    const projects = dataService.getProjects();
    const updated = projects.filter(p => p.id !== projectId);
    setStoredData(STORAGE_KEYS.PROJECTS, updated);

    if (isFirebaseConnected && db) {
      try {
        Promise.race([
          deleteDoc(doc(db, COLLECTIONS.PROJECTS, projectId)),
          new Promise((_, reject) => setTimeout(() => reject(new Error("Timeout Firestore")), 3500))
        ]).catch(err => {
          console.warn("Aviso eliminando obra en Firestore:", err.message);
        });
      } catch (err) {
        console.warn("Error eliminando proyecto en Firestore:", err);
      }
    }

    return updated;
  },

  // ==========================================
  // USERS & ROLES DELEGATION
  // ==========================================
  getUsers: () => {
    return getStoredData(STORAGE_KEYS.USERS, INITIAL_USERS);
  },

  saveUser: async (userData) => {
    const users = dataService.getUsers();
    const cleanEmail = userData.email?.trim().toLowerCase();
    const existingIndex = users.findIndex(u => u.email?.toLowerCase() === cleanEmail || (userData.id && u.id === userData.id));
    
    // El fundador y correos oficiales siempre son reconocidos como Administrador
    const isMasterOwner = 
      cleanEmail === 'jjtechnotogy0702@gmail.com' ||
      cleanEmail === 'jhonatanareiza1@hotmail.com' || 
      cleanEmail === 'admin@jjtech.com' || 
      cleanEmail.endsWith('@jjtech.com') ||
      cleanEmail.includes('jjtechnotogy');
    const finalRole = isMasterOwner ? 'admin' : (userData.role || 'client');

    const finalUser = {
      id: userData.id || (existingIndex >= 0 ? users[existingIndex].id : `user-${Date.now()}`),
      displayName: userData.displayName || cleanEmail.split('@')[0],
      email: cleanEmail,
      phone: userData.phone || '',
      city: userData.city || 'Medellín',
      role: finalRole,
      createdAt: userData.createdAt || (existingIndex >= 0 ? users[existingIndex].createdAt : new Date().toISOString()),
      lastLoginAt: new Date().toISOString()
    };

    let updated;
    if (existingIndex >= 0) {
      updated = [...users];
      updated[existingIndex] = { ...updated[existingIndex], ...finalUser };
    } else {
      updated = [finalUser, ...users];
    }

    setStoredData(STORAGE_KEYS.USERS, updated);

    // Sync to Firestore en background
    if (isFirebaseConnected && db) {
      try {
        const cleanUser = sanitizeForFirestore(finalUser);
        Promise.race([
          setDoc(doc(db, COLLECTIONS.USERS, finalUser.id), cleanUser, { merge: true }),
          new Promise((_, reject) => setTimeout(() => reject(new Error("Timeout Firestore")), 3500))
        ]).catch(err => console.warn("Aviso Firestore usuarios:", err.message));
      } catch (err) {
        console.warn("Error guardando usuario en Firestore:", err);
      }
    }

    return finalUser;
  },

  updateUserRole: async (userId, newRole) => {
    const users = dataService.getUsers();
    const updated = users.map(u => {
      if (u.id === userId || u.email?.toLowerCase() === userId?.toLowerCase()) {
        return { ...u, role: newRole, roleUpdatedAt: new Date().toISOString() };
      }
      return u;
    });

    setStoredData(STORAGE_KEYS.USERS, updated);

    if (isFirebaseConnected && db) {
      try {
        const target = updated.find(u => u.id === userId || u.email?.toLowerCase() === userId?.toLowerCase());
        if (target) {
          Promise.race([
            setDoc(doc(db, COLLECTIONS.USERS, target.id), sanitizeForFirestore(target), { merge: true }),
            new Promise((_, reject) => setTimeout(() => reject(new Error("Timeout Firestore")), 3500))
          ]).catch(err => console.warn("Aviso actualizando rol en Firestore:", err.message));
        }
      } catch (err) {
        console.warn("Error actualizando rol en Firestore:", err);
      }
    }

    return updated;
  },

  // ==========================================
  // ACCESS LOGS AUDIT (MEMORIA DE ACCESOS)
  // ==========================================
  getAccessLogs: () => {
    return getStoredData(STORAGE_KEYS.ACCESS_LOGS, []);
  },

  recordAccessLog: async (user, action = "Inicio de Sesión") => {
    const logs = dataService.getAccessLogs();
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    const newLog = {
      id: `log-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      userId: user.id || user.uid || 'unknown',
      email: user.email,
      displayName: user.displayName || user.email?.split('@')[0],
      role: user.role || 'client',
      action: action,
      device: isMobile ? '📱 Celular / Móvil' : '💻 Computador / Escritorio',
      timestamp: new Date().toISOString(),
      displayDate: new Date().toLocaleString('es-CO', { 
        dateStyle: 'medium', 
        timeStyle: 'short',
        timeZone: 'America/Bogota' 
      })
    };

    const updated = [newLog, ...logs].slice(0, 100);
    setStoredData(STORAGE_KEYS.ACCESS_LOGS, updated);

    if (isFirebaseConnected && db) {
      try {
        Promise.race([
          setDoc(doc(db, COLLECTIONS.ACCESS_LOGS, newLog.id), sanitizeForFirestore(newLog)),
          new Promise((_, reject) => setTimeout(() => reject(new Error("Timeout Firestore")), 3500))
        ]).catch(err => console.warn("Aviso guardando log de acceso en Firestore:", err.message));
      } catch (err) {
        console.warn("Error guardando log de acceso en Firestore:", err);
      }
    }

    return updated;
  },

  // Reset to initial demo data
  resetToSeed: () => {
    setStoredData(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS);
    setStoredData(STORAGE_KEYS.FINANCES, INITIAL_FINANCIAL_METRICS);
    setStoredData(STORAGE_KEYS.QUOTES, INITIAL_QUOTES);
    setStoredData(STORAGE_KEYS.BOOKINGS, INITIAL_BOOKINGS);
    setStoredData(STORAGE_KEYS.PROJECTS, INITIAL_PROJECTS);
    setStoredData(STORAGE_KEYS.USERS, INITIAL_USERS);
    setStoredData(STORAGE_KEYS.ACCESS_LOGS, []);
    return {
      products: INITIAL_PRODUCTS,
      finances: INITIAL_FINANCIAL_METRICS,
      quotes: INITIAL_QUOTES,
      bookings: INITIAL_BOOKINGS,
      projects: INITIAL_PROJECTS,
      users: INITIAL_USERS,
      accessLogs: []
    };
  }
};

function unProdSafe(fn) {
  return typeof fn === 'function' ? fn : () => {};
}
