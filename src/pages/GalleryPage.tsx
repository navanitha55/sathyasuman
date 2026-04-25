import { useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn, Download, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import brochure1 from "@/assets/brochure-1.jpg";
import brochure2 from "@/assets/brochure-2.jpg";
import cityModel from "@/assets/city-model.jpg";
import familyVilla from "@/assets/family-villa.jpg";
import sitePhoto1 from "@/assets/site-photo-2.jpeg";
import sitePhoto2 from "@/assets/site-photo-3.jpeg";
import sitePhoto3 from "@/assets/site-photo-4.jpeg";
import sitePhoto4 from "@/assets/site-photo-5.jpeg";

const images = [
  { src: sitePhoto1, alt: "Plotza Phase 1 — Road & Boundary", category: "Site Photos" },
  { src: sitePhoto2, alt: "Plotza Phase 1 — 3rd Street View", category: "Site Photos" },
  { src: sitePhoto3, alt: "Plotza Phase 1 — Plot Area", category: "Site Photos" },
  { src: sitePhoto4, alt: "Plotza Phase 1 — 3rd Street & Visitors", category: "Site Photos" },
  { src: brochure1, alt: "Sumangali Plotza Brochure - Main View", category: "Brochure" },
  { src: brochure2, alt: "Sumangali Plotza Layout Plan", category: "Layout" },
  { src: cityModel, alt: "Project Location Overview", category: "Location" },
  { src: familyVilla, alt: "Family Villa Community", category: "Community" },
];

const GalleryPage = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<"photos" | "video">("photos");

  return (
    <>
      {/* Banner */}
      <section className="relative bg-secondary text-secondary-foreground py-20">
        <div className="absolute inset-0">
          <div className="grid grid-cols-4 h-full opacity-10">
            {images.slice(0, 4).map((img, i) => (
              <div key={i} className="overflow-hidden">
                <img src={img.src} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
          <div className="absolute inset-0 bg-secondary/90" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            Project <span className="text-accent">Gallery</span>
          </h1>
          <p className="text-secondary-foreground/80 text-lg max-w-2xl mx-auto">
            Explore Sumangali Plotza through our detailed images and site video
          </p>
        </div>
      </section>

      {/* Tabs */}
      <section className="bg-card border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex justify-center gap-4 py-4">
            <button
              onClick={() => setActiveTab("photos")}
              className={`px-6 py-2 rounded-full font-medium text-sm transition-all ${activeTab === "photos" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}
            >
              📷 Photos
            </button>
            <button
              onClick={() => setActiveTab("video")}
              className={`px-6 py-2 rounded-full font-medium text-sm transition-all ${activeTab === "video" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}
            >
              <Play className="inline h-4 w-4 mr-1" /> Video
            </button>
          </div>
        </div>
      </section>

      {/* Photos Tab */}
      {activeTab === "photos" && (
        <section className="section-padding bg-background">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {images.map((image, index) => (
                <div
                  key={index}
                  className="relative group cursor-pointer rounded-2xl overflow-hidden shadow-card hover-lift"
                  onClick={() => setSelectedIndex(index)}
                >
                  <div className="aspect-[4/3]">
                    <img src={image.src} alt={image.alt} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <span className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-semibold">
                        {image.category}
                      </span>
                      <p className="text-white font-medium mt-2">{image.alt}</p>
                    </div>
                  </div>
                  <div className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="h-5 w-5 text-white" />
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Button variant="hero" size="xl" onClick={() => window.open("/brochure.pdf", "_blank")}>
                <Download className="mr-2 h-5 w-5" />
                Download Full Brochure
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* Video Tab */}
      {activeTab === "video" && (
        <section className="section-padding bg-background">
          <div className="container mx-auto max-w-4xl">
            <div className="rounded-2xl overflow-hidden shadow-elevated bg-card">
              <video
                controls
                className="w-full aspect-video"
                poster={images[0]?.src}
              >
                <source src="/videos/site-video.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <div className="p-6">
                <h3 className="font-serif text-xl font-bold text-foreground">Sumangali Plotza Phase 1 — Site Tour</h3>
                <p className="text-muted-foreground text-sm mt-2">Watch a walkthrough of our DTCP & RERA approved residential plots</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Lightbox */}
      {selectedIndex !== null && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <button onClick={() => setSelectedIndex(null)} className="absolute top-4 right-4 p-2 text-white hover:text-accent transition-colors">
            <X className="h-8 w-8" />
          </button>
          <button
            onClick={() => setSelectedIndex(selectedIndex === 0 ? images.length - 1 : selectedIndex - 1)}
            className="absolute left-4 p-2 text-white hover:text-accent transition-colors"
          >
            <ChevronLeft className="h-10 w-10" />
          </button>
          <img src={images[selectedIndex].src} alt={images[selectedIndex].alt} className="max-w-full max-h-[80vh] object-contain rounded-lg" />
          <button
            onClick={() => setSelectedIndex(selectedIndex === images.length - 1 ? 0 : selectedIndex + 1)}
            className="absolute right-4 p-2 text-white hover:text-accent transition-colors"
          >
            <ChevronRight className="h-10 w-10" />
          </button>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-sm">
            {selectedIndex + 1} / {images.length}
          </div>
        </div>
      )}
    </>
  );
};

export default GalleryPage;
