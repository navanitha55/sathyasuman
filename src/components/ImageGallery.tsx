import { useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import brochure1 from "@/assets/brochure-1.jpg";
import brochure2 from "@/assets/brochure-2.jpg";
import cityModel from "@/assets/city-model.jpg";
import familyVilla from "@/assets/family-villa.jpg";

const images = [
  { src: brochure1, alt: "PLOTZA Phase 1 Brochure - Main View" },
  { src: brochure2, alt: "PLOTZA Phase 1 Layout Plan" },
  { src: cityModel, alt: "Project Location Overview" },
  { src: familyVilla, alt: "Family Villa Community" },
];

const ImageGallery = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => setSelectedIndex(index);
  const closeLightbox = () => setSelectedIndex(null);

  const goToPrevious = () => {
    if (selectedIndex !== null) {
      setSelectedIndex(selectedIndex === 0 ? images.length - 1 : selectedIndex - 1);
    }
  };

  const goToNext = () => {
    if (selectedIndex !== null) {
      setSelectedIndex(selectedIndex === images.length - 1 ? 0 : selectedIndex + 1);
    }
  };

  return (
    <section id="gallery" className="section-padding bg-muted/30">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-primary font-semibold uppercase tracking-wider text-sm">
            📸 Gallery
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-4 text-foreground">
            Project Images
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore our project through these detailed images and layouts
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((image, index) => (
            <div
              key={index}
              className="relative group cursor-pointer rounded-xl overflow-hidden aspect-square hover-lift"
              onClick={() => openLightbox(index)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-secondary/0 group-hover:bg-secondary/50 transition-colors duration-300 flex items-center justify-center">
                <ZoomIn className="h-8 w-8 text-primary-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {selectedIndex !== null && (
          <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
            {/* Close button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 p-2 text-white hover:text-primary transition-colors"
            >
              <X className="h-8 w-8" />
            </button>

            {/* Previous button */}
            <button
              onClick={goToPrevious}
              className="absolute left-4 p-2 text-white hover:text-primary transition-colors"
            >
              <ChevronLeft className="h-10 w-10" />
            </button>

            {/* Image */}
            <img
              src={images[selectedIndex].src}
              alt={images[selectedIndex].alt}
              className="max-w-full max-h-[80vh] object-contain rounded-lg"
            />

            {/* Next button */}
            <button
              onClick={goToNext}
              className="absolute right-4 p-2 text-white hover:text-primary transition-colors"
            >
              <ChevronRight className="h-10 w-10" />
            </button>

            {/* Image counter */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-sm">
              {selectedIndex + 1} / {images.length}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ImageGallery;
