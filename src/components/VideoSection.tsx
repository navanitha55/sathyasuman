import { Play, Pause } from "lucide-react";
import { useState, useRef } from "react";

const VideoSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) { videoRef.current.pause(); } else { videoRef.current.play(); }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <section className="section-padding bg-card">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <span className="text-accent font-semibold uppercase tracking-wider text-sm">Take a Virtual Tour</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-4 text-foreground">
            Experience Sumangali Plotza
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Watch our project video to get a feel of the beautiful community we're building
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-elevated">
          <video ref={videoRef} className="w-full aspect-video object-cover"
            poster="/videos/promo-video.mp4"
            onPlay={() => setIsPlaying(true)} onPause={() => setIsPlaying(false)} controls>
            <source src="/videos/promo-video.mp4" type="video/mp4" />
          </video>
          {!isPlaying && (
            <div className="absolute inset-0 flex items-center justify-center bg-secondary/30 cursor-pointer" onClick={togglePlay}>
              <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center shadow-glow animate-pulse-glow">
                <Play className="h-8 w-8 text-accent-foreground ml-1" />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
