import { ChevronRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1920&q=80"
          alt="Luxury car"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          <br />
          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display text-white leading-[1.1] mb-6">
            Precision
            <br />
            <span className="text-primary">Engineering</span>
            <br />
            For your vehicle
          </h1>

          {/* Description */}
          <p className="text-lg text-gray-300 max-w-xl mb-10 leading-relaxed">
            Expert automotive care backed by 25+ years of experience. From routine maintenance 
            to complete engine rebuilds, we deliver excellence in every service.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 bg-primary text-white px-8 py-4 font-display text-sm tracking-wider hover:bg-red-700 transition-all duration-200 group"
            >
              Schedule service
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm text-white px-8 py-4 font-display text-sm tracking-wider hover:bg-white/20 transition-all duration-200 border border-white/20"
            >
              Our services
            </a>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8 sm:gap-12 mt-16 pt-8 border-t border-white/20">
            <div>
              <div className="font-display text-4xl text-white mb-1">25+</div>
              <div className="text-gray-400 text-sm">Years Experience</div>
            </div>
            <div>
              <div className="font-display text-4xl text-white mb-1">15K+</div>
              <div className="text-gray-400 text-sm">Cars Serviced</div>
            </div>
            <div>
              <div className="font-display text-4xl text-white mb-1">98%</div>
              <div className="text-gray-400 text-sm">Customer Satisfaction</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
