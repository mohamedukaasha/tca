import { Award, Users, Clock, CheckCircle } from "lucide-react";

const highlights = [
  "Factory-trained certified technicians",
  "State-of-the-art diagnostic equipment",
  "Genuine OEM and quality aftermarket parts",
  "Transparent pricing with no hidden fees",
  "Comprehensive warranty on all services",
  "Convenient pickup and delivery available",
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-background relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <div className="relative">
            {/* Main Image */}
            <div className="relative z-10">
              <img
                src="https://images.unsplash.com/photo-1625047509248-ec889cbff17f?auto=format&fit=crop&w=800&q=80"
                alt="Professional mechanic at work"
                className="w-full h-[500px] object-cover"
              />
              {/* Red Accent Overlay */}
              <div className="absolute bottom-0 left-0 w-full h-2 bg-primary" />
            </div>

            {/* Decorative Background Block */}
            <div className="absolute -bottom-6 -right-6 w-full h-full bg-secondary -z-10" />
            
            {/* Experience Badge */}
            <div className="absolute -bottom-8 -left-4 bg-primary text-white p-6 z-20">
              <div className="font-display text-4xl">25+</div>
              <div className="text-sm text-white/80">Years of Excellence</div>
            </div>
          </div>

          {/* Content Side */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-0.5 bg-primary" />
              <span className="font-display text-primary text-sm tracking-[0.3em]">
                About us
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-display text-foreground mb-6 leading-tight">
              Driven by
              <br />
              <span className="text-primary">Excellence</span>
            </h2>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              Since 1998, Track Carr Automotive has been the trusted choice for vehicle owners 
              who demand the highest quality service. Our team of master technicians combines 
              decades of experience with continuous training in the latest automotive technologies.
            </p>

            <p className="text-muted-foreground mb-8 leading-relaxed">
              We believe every vehicle deserves premium care, which is why we use only 
              the finest parts and equipment. From vintage classics to the latest models, 
              we have the expertise to keep your car running at peak performance.
            </p>

            {/* Highlights List */}
            <div className="grid sm:grid-cols-2 gap-3 mb-10">
              {highlights.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-sm text-foreground">{item}</span>
                </div>
              ))}
            </div>

            {/* Stats Row */}
            <div className="flex flex-col sm:flex-row gap-8 lg:gap-12 pt-8 border-t border-border">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <div className="font-display text-2xl text-foreground">ASE</div>
                  <div className="text-xs text-muted-foreground">Certified</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <div className="font-display text-2xl text-foreground">12</div>
                  <div className="text-xs text-muted-foreground">Expert Techs</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <div className="font-display text-2xl text-foreground">6</div>
                  <div className="text-xs text-muted-foreground">Days a Week</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
