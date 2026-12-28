import { useState } from 'react';
import PropTypes from 'prop-types';

// Картинка с запасным вариантом: нет файла — показываем эмодзи, а не «битую» картинку
export default function CoverImage({ src, alt, emoji = '🍽️', className = '' }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return (
      <div className={`cover cover--fallback ${className}`.trim()} role="img" aria-label={alt}>
        <span aria-hidden="true">{emoji}</span>
      </div>
    );
  }
  return <img className={`cover ${className}`.trim()} src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />;
}
CoverImage.propTypes = { src: PropTypes.string, alt: PropTypes.string.isRequired, emoji: PropTypes.string, className: PropTypes.string };
