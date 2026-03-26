import { useParams } from "react-router";
import Layout from "@/react-app/components/Layout";
import { CheckCircle, ShieldCheck, Settings } from "lucide-react";

const serviceDetails = {
  "engine-repair": {
    title: "Engine Repair & Diagnostics",
    description: "Our comprehensive engine service covers everything from complex diagnostics to full rebuilds. We use state-of-the-art equipment to identify issues and ensure your vehicle's heart is beating perfectly.",
    image: "https://www.jeffsautomotive.com/Files/Images/Blog/AdobeStock_386665787%20copy.jpg",
    features: ["Computerized Diagnostics", "Fuel Injection Service", "Timing Belt Replacement", "Engine Rebuilding", "Oil Leak Repair"],
    benefits: ["Improved Fuel Efficiency", "Extended Engine Life", "Enhanced Performance", "Reduced Emissions"]
  },
  "body-work": {
    title: "Expert Body Work & Collision Repair",
    description: "Whether it's a minor dent or major collision damage, our expert craftsmen use precision tools and quality paint to restore your vehicle to its factory-original beauty.",
    image: "https://media.istockphoto.com/id/181592089/photo/car-body-work.jpg?s=612x612&w=0&k=20&c=YRxI_ni2sE_09nAjmDDdtFdVra5WNjgFRlz4JLjJAfQ=",
    features: ["Precision Frame Straightening", "Dent and Scratch Removal", "Expert Paint Matching", "Glass Replacement", "Structural Repairs"],
    benefits: ["Restored Safety Standards", "Maintained Resale Value", "Pristine Aesthetics", "Corrosion Prevention"]
  },
  "transmission-service": {
    title: "Transmission Service & Rebuilds",
    description: "Shift with confidence. We provide full transmission maintenance, repair, and complete rebuilds for both automatic and manual gearboxes.",
    image: "/transmission.jpg",
    features: ["Fluid Flush & Replacement", "Filter Cleaning", "Gearbox Rebuilding", "Clutch Adjustment", "Differential Service"],
    benefits: ["Smoother Gear Shifting", "Prevention of Overheating", "Reduced Transmission Noise", "Better Power Delivery"]
  },
  "electrical-systems": {
    title: "Modern Electrical System Diagnostics",
    description: "Today's vehicles are high-tech machines. Our specialists use the latest diagnostic software to troubleshoot and repair complex electrical and computer systems.",
    image: "https://taoauto.com/wp-content/uploads/2025/04/electrical-system-disgnostics-300x251.png",
    features: ["Battery Testing & Replacement", "Alternator Repair", "Wiring Troubleshooting", "Dashboard Warning Lights", "Infotainment Systems"],
    benefits: ["Reliable Starting", "Proper Sensor Function", "Optimized Computer Performance", "Enhanced Safety Features"]
  },
  "routine-maintenance": {
    title: "Comprehensive Routine Maintenance",
    description: "Keep your car running longer. From oil changes and fluid flushes to brake checks and tire rotations, we ensure your vehicle stays safe and reliable.",
    image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=800&q=80",
    features: ["Oil & Filter Changes", "Brake Inspections", "Tire Rotation & Balance", "Fluid Level Checks", "Belt & Hose Inspections"],
    benefits: ["Lower Repair Costs", "Maximum Reliability", "Better Resale Value", "Improved Safety"]
  },
  "performance-upgrades": {
    title: "Precision Performance Upgrades",
    description: "Unlock your vehicle's full potential. We offer custom tuning, exhaust upgrades, suspension modifications, and more for the ultimate driving experience.",
    image: "https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&w=800&q=80",
    features: ["Engine ECU Tuning", "Custom Exhaust Systems", "Suspension Lowering/Leveling", "Cold Air Intakes", "Performance Braking"],
    benefits: ["Increased Horsepower", "Sharper Handling", "Better Throttle Response", "Personalized Driving Feel"]
  }
};

export default function ServiceDetailPage() {
  const { id } = useParams();
  const service = serviceDetails[id as keyof typeof serviceDetails];

  if (!service) {
    return (
      <Layout>
        <div className="py-24 text-center">
          <h1 className="text-2xl font-display">Service not found</h1>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-24 bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-0.5 bg-primary" />
                <span className="font-display text-primary text-sm tracking-[0.3em] uppercase">
                  Our Specialization
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-display text-foreground mb-6 leading-tight">
                {service.title}
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                {service.description}
              </p>
              <div className="flex flex-wrap gap-4">

                <div className="flex items-center gap-4 text-sm text-foreground font-medium">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-secondary flex items-center justify-center text-[10px]">
                        ★
                      </div>
                    ))}
                  </div>
                  <span>Trusted by 5000+ Owners</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-[500px] object-cover shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 w-full h-full bg-secondary -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Details Grid */}
      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16">
            {/* Features */}
            <div>
              <h2 className="text-2xl font-display mb-8 flex items-center gap-3">
                <Settings className="w-6 h-6 text-primary" />
                What's Included
              </h2>
              <div className="grid gap-4">
                {service.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3 bg-white p-4 border-l-4 border-primary">
                    <CheckCircle className="w-5 h-5 text-primary" />
                    <span className="text-foreground font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Benefits */}
            <div>
              <h2 className="text-2xl font-display mb-8 flex items-center gap-3">
                <ShieldCheck className="w-6 h-6 text-primary" />
                Key Benefits
              </h2>
              <div className="space-y-6">
                {service.benefits.map((benefit) => (
                  <div key={benefit} className="flex gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                      <CheckCircle className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg mb-1">{benefit}</h3>
                      <p className="text-sm text-muted-foreground">
                        Ensuring your vehicle receives the highest standard of care and attention.
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

    </Layout>
  );
}

