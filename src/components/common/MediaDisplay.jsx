// ==========================================
// JJ TECH - UNIFIED MEDIA DISPLAY (IMAGE & VIDEO)
// ==========================================
import React from 'react';

const VIDEO_EXT_RE = /\.(mp4|webm|mov|m4v|ogg)(\?.*)?$/i;

const getYouTubeEmbedUrl = (url) => {
  if (!url || typeof url !== 'string') return null;
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([\w-]{6,})/);
  return match ? `https://www.youtube.com/embed/${match[1]}?rel=0` : null;
};

export const isVideoMedia = (src, video) => {
  if (video) return true;
  if (typeof src !== 'string') return false;
  return VIDEO_EXT_RE.test(src) || Boolean(getYouTubeEmbedUrl(src));
};

export const MediaDisplay = ({
  src,
  video,
  alt = 'JJ Tech Media',
  className = '',
  showControls = false,
  poster
}) => {
  const videoSource = video || (VIDEO_EXT_RE.test(src || '') ? src : null);
  const youtubeEmbed = getYouTubeEmbedUrl(videoSource || src);

  if (youtubeEmbed) {
    if (!showControls && src && !getYouTubeEmbedUrl(src)) {
      return <img src={src} alt={alt} className={className} />;
    }
    return (
      <iframe
        src={youtubeEmbed}
        title={alt}
        className={`media-video-frame ${className}`}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        frameBorder="0"
      />
    );
  }

  if (videoSource) {
    return (
      <video
        src={videoSource}
        poster={poster || (src && !VIDEO_EXT_RE.test(src) ? src : undefined)}
        controls={showControls}
        autoPlay={!showControls}
        muted={!showControls}
        loop={!showControls}
        playsInline
        preload="metadata"
        className={className}
      />
    );
  }

  return <img src={src} alt={alt} className={className} />;
};
