import { Wrench, Car, Settings, Zap, Shield, Gauge } from "lucide-react";

const services = [
  {
    icon: Wrench,
    title: "Engine repair",
    description: "Complete engine diagnostics, repair, and rebuilds using state-of-the-art equipment and genuine parts.",
  },
  {
    icon: Car,
    title: "Body work",
    description: "Expert collision repair, dent removal, and paint services to restore your vehicle's appearance.",
  },
  {
    icon: Settings,
    title: "Transmission",
    description: "Automatic and manual transmission service, repair, and complete rebuilds with warranty.",
  },
  {
    icon: Zap,
    title: "Electrical",
    description: "Modern diagnostics for complex electrical systems, wiring repairs, and component replacement.",
  },
  {
    icon: Shield,
    title: "Maintenance",
    description: "Scheduled maintenance services including oil changes, brake service, and tune-ups.",
  },
  {
    icon: Gauge,
    title: "Performance",
    description: "Custom performance upgrades, tuning, and modifications for enhanced power and handling.",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-secondary relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 diagonal-stripe opacity-50" />
      
      {/* Red Accent Bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-primary to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-0.5 bg-primary" />
            <span className="font-display text-primary text-sm tracking-[0.3em]">
              What we do
            </span>
            <div className="w-8 h-0.5 bg-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-display text-foreground mb-4">
            Our <span className="text-primary">services</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Comprehensive automotive solutions delivered with precision and expertise. 
            Every service backed by our satisfaction guarantee.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="group bg-white p-8 hover:shadow-xl transition-all duration-300 border-l-4 border-transparent hover:border-primary relative overflow-hidden"
            >
              {/* Hover Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative">
                {/* Icon */}
                <div className="w-14 h-14 bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                  <service.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors duration-300" />
                </div>

                {/* Content */}
                <h3 className="font-display text-xl text-foreground mb-3 tracking-wide">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {service.description}
                </p>

                {/* Learn More Link */}
                <div className="mt-6 pt-4 border-t border-border">
                  <a
                    href="#contact"
                    className="font-display text-xs tracking-wider text-primary hover:text-red-700 transition-colors inline-flex items-center gap-2"
                  >
                    Learn more
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
