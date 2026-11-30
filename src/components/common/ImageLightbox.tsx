import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';

interface ImageLightboxProps {
  images: string[];
  initialIndex?: number;
  isOpen: boolean;
  onClose: () => void;
  productTitle: string;
}

export const ImageLightbox: React.FC<ImageLightboxProps> = ({
  images,
  initialIndex = 0,
  isOpen,
  onClose,
  productTitle,
}) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [isZoomed, setIsZoomed] = useState(false);

  if (!isOpen) return null;

  const nextImage = () => {
    setIsZoomed(false);
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setIsZoomed(false);
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/90 backdrop-blur-md p-4">
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 p-2 text-white/80 hover:text-white bg-navy-900/60 rounded-full hover:bg-navy-800 transition"
        aria-label="Close lightbox"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Main Image Container */}
      <div className="relative max-w-4xl w-full h-[75vh] flex items-center justify-center">
        <div
          className={`relative max-w-full max-h-full overflow-hidden transition-all duration-300 cursor-zoom-in ${
            isZoomed ? 'scale-150 cursor-zoom-out' : ''
          }`}
          onClick={() => setIsZoomed(!isZoomed)}
        >
          <img
            src={images[currentIndex]}
            alt={`${productTitle} - Angle ${currentIndex + 1}`}
            className="max-h-[70vh] max-w-full object-contain rounded-xl select-none"
          />
        </div>

        {/* Prev / Next Controls */}
        {images.length > 1 && (
          <>
            <button
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
              className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-navy-900/70 hover:bg-navy-800 text-white shadow-lg transition"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); nextImage(); }}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-navy-900/70 hover:bg-navy-800 text-white shadow-lg transition"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </>
        )}
      </div>

      {/* Bottom Bar with Thumbnails & Caption */}
      <div className="absolute bottom-4 left-0 right-0 flex flex-col items-center gap-2">
        <p className="text-xs text-white/70 max-w-md text-center truncate">
          {productTitle} ({currentIndex + 1} of {images.length})
        </p>
        <div className="flex gap-2">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => { setIsZoomed(false); setCurrentIndex(idx); }}
              className={`w-12 h-12 rounded-lg overflow-hidden border-2 transition ${
                idx === currentIndex ? 'border-cyan-400 scale-105' : 'border-transparent opacity-60 hover:opacity-100'
              }`}
            >
              <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
