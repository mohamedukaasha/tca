import { ThumbsUp, Banknote, CalendarCheck, HeartHandshake } from "lucide-react";

const reasons = [
  {
    icon: ThumbsUp,
    title: "Quality guaranteed",
    description: "Every service comes with our satisfaction guarantee. We stand behind our work with comprehensive warranties.",
    number: "01",
  },
  {
    icon: Banknote,
    title: "Fair pricing",
    description: "Transparent, competitive pricing with detailed estimates. No surprise charges or hidden fees—ever.",
    number: "02",
  },
  {
    icon: CalendarCheck,
    title: "Convenient service",
    description: "Flexible scheduling, quick turnaround times, and complimentary shuttle service to minimize disruption.",
    number: "03",
  },
  {
    icon: HeartHandshake,
    title: "Trusted expertise",
    description: "Our ASE-certified technicians receive ongoing training to stay current with evolving vehicle technology.",
    number: "04",
  },
];

export default function WhyUsSection() {
  return (
    <section id="why-us" className="py-24 bg-foreground text-white relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1920&q=80"
          alt="Car engine"
          className="w-full h-full object-cover opacity-10"
        />
      </div>

      {/* Red Accent Lines */}
      <div className="absolute top-0 left-0 w-32 h-1 bg-primary" />
      <div className="absolute bottom-0 right-0 w-32 h-1 bg-primary" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-0.5 bg-primary" />
            <span className="font-display text-primary text-sm tracking-[0.3em]">
              Our promise
            </span>
            <div className="w-8 h-0.5 bg-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-display text-white mb-4">
            Why choose <span className="text-primary">Carr</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            We're not just another auto shop. We're your partners in keeping your vehicle 
            safe, reliable, and performing at its best.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="group relative p-8 border border-white/10 hover:border-primary/50 transition-all duration-300 bg-white/5 backdrop-blur-sm"
            >
              {/* Number */}
              <div className="absolute top-4 right-4 font-display text-6xl text-white/5 group-hover:text-primary/10 transition-colors">
                {reason.number}
              </div>

              <div className="relative">
                {/* Icon */}
                <div className="w-14 h-14 bg-primary flex items-center justify-center mb-6">
                  <reason.icon className="w-7 h-7 text-white" />
                </div>

                {/* Content */}
                <h3 className="font-display text-xl text-white mb-3 tracking-wide">
                  {reason.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-primary text-white px-10 py-4 font-display text-sm tracking-wider hover:bg-red-700 transition-all duration-200"
          >
            Get your free estimate
          </a>
        </div>
      </div>
    </section>
  );
}
