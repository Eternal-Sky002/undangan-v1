import { useEffect, useRef, useState } from 'react';
import { Icon } from './Icons.jsx';

const PHOTOS = [
  { src: '/photos/gallery_1.JPG', alt: 'Potret pasangan dalam suasana hangat' },
  { src: '/photos/gallery_2.JPG', alt: 'Momen romantis pasangan di alam terbuka' },
  { src: '/photos/gallery_3.JPG', alt: 'Momen bahagia menjelang pernikahan' },
  { src: '/photos/gallery_4.JPG', alt: 'Alya dan Bima menikmati waktu bersama' },
  { src: '/photos/gallery_5.JPG', alt: 'Momen kebersamaan pasangan' },
  { src: '/photos/gallery_6.JPG', alt: 'Kenangan indah pasangan' },
];

export default function GallerySection() {
  const [selectedPhoto, setSelectedPhoto] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [slideDirection, setSlideDirection] = useState('next');
  const touchStartX = useRef(null);

  const selectPhoto = (index, direction) => {
    setSlideDirection(direction);
    setSelectedPhoto(index);
  };
  const showPrevious = () => {
    setSlideDirection('previous');
    setSelectedPhoto((index) => (index - 1 + PHOTOS.length) % PHOTOS.length);
  };
  const showNext = () => {
    setSlideDirection('next');
    setSelectedPhoto((index) => (index + 1) % PHOTOS.length);
  };

  useEffect(() => {
    if (!isLightboxOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsLightboxOpen(false);
      if (event.key === 'ArrowLeft') showPrevious();
      if (event.key === 'ArrowRight') showNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isLightboxOpen]);

  const handleTouchStart = (event) => {
    touchStartX.current = event.changedTouches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const swipeDistance = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(swipeDistance) < 40) return;
    if (swipeDistance > 0) showPrevious();
    else showNext();
  };

  return (
    <section className="gallery" id="gallery">
      <div className="gallery-heading">
        <div className="section-index"><span>03</span> MEMORY CARD</div>
        <p className="eyebrow">A FEW FAVORITE FRAMES</p>
        <h2>Our little <em>universe.</em></h2>
      </div>
      <div className="gallery-carousel">
        <div
          className="gallery-featured pixel-frame"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <button
            className="gallery-photo-trigger"
            type="button"
            onClick={() => setIsLightboxOpen(true)}
            aria-label={`Open full-size photo: ${PHOTOS[selectedPhoto].alt}`}
          >
            <img
              key={selectedPhoto}
              className={`gallery-slide-in gallery-slide-in-${slideDirection}`}
              src={PHOTOS[selectedPhoto].src}
              alt={PHOTOS[selectedPhoto].alt}
            />
          </button>
          <button className="gallery-carousel-arrow gallery-carousel-previous" type="button" onClick={showPrevious} aria-label="Previous photo">
            <Icon name="arrow-left" />
          </button>
          <button className="gallery-carousel-arrow gallery-carousel-next" type="button" onClick={showNext} aria-label="Next photo">
            <Icon name="arrow-right" />
          </button>
          <span className="gallery-photo-count">{selectedPhoto + 1} / {PHOTOS.length}</span>
        </div>
        <div className="gallery-thumbnails" aria-label="Choose a photo">
          {PHOTOS.map((photo, index) => index !== selectedPhoto && (
            <button
              className="gallery-thumbnail"
              type="button"
              key={photo.src}
              onClick={() => selectPhoto(index, index > selectedPhoto ? 'next' : 'previous')}
              aria-label={`Show photo ${index + 1}: ${photo.alt}`}
            >
              <img src={photo.src} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      </div>
      {isLightboxOpen && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          onClick={(event) => {
            if (event.target === event.currentTarget) setIsLightboxOpen(false);
          }}
        >
          <button className="gallery-lightbox-close" type="button" onClick={() => setIsLightboxOpen(false)} aria-label="Close photo viewer">
            <Icon name="x-lg" />
          </button>
          <button className="gallery-lightbox-arrow gallery-lightbox-previous" type="button" onClick={showPrevious} aria-label="Previous photo">
            <Icon name="arrow-left" />
          </button>
          <div
            className="gallery-lightbox-content"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <img
              key={selectedPhoto}
              className={`gallery-lightbox-image gallery-slide-in gallery-slide-in-${slideDirection}`}
              src={PHOTOS[selectedPhoto].src}
              alt={PHOTOS[selectedPhoto].alt}
            />
            <div className="gallery-lightbox-footer">
              <p>{PHOTOS[selectedPhoto].alt}</p>
              <a href={PHOTOS[selectedPhoto].src} download aria-label="Download photo">
                <Icon name="download" /> Download
              </a>
            </div>
          </div>
          <button className="gallery-lightbox-arrow gallery-lightbox-next" type="button" onClick={showNext} aria-label="Next photo">
            <Icon name="arrow-right" />
          </button>
        </div>
      )}
      <p className="gallery-note"><span>+</span> MOMEN-MOMEN KECIL, KENANGAN BESAR <span>+</span></p>
      <a className="section-next" href="#rsvp">NEXT: RSVP <span><Icon name="chevron-down" /></span></a>
    </section>
  );
}
