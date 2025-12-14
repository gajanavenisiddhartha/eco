import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Recycle, Users, Leaf, Building2 } from 'lucide-react';

const Impact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const metrics = [
    {
      icon: Recycle,
      value: 500,
      suffix: "+",
      label: "Tons of Waste Recycled",
      description: "Diverted from landfills annually"
    },
    {
      icon: Building2,
      value: 50,
      suffix: "+",
      label: "Partner Locations",
      description: "Hotels, restaurants & institutions"
    },
    {
      icon: Users,
      value: 200,
      suffix: "+",
      label: "Local Jobs Created",
      description: "Supporting community livelihoods"
    },
    {
      icon: Leaf,
      value: 1000,
      suffix: "+",
      label: "Products Sold",
      description: "Eco-friendly items in circulation"
    }
  ];

  return (
    <section id="impact" className="section-padding relative overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 gradient-primary" />
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container-max mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-foreground/20 text-primary-foreground text-sm font-medium mb-4">
            Our Impact
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
            Making a Real Difference
          </h2>
          <p className="text-lg text-primary-foreground/80">
            Every piece of waste we collect and transform contributes to a cleaner environment and stronger community.
          </p>
        </motion.div>

        {/* Metrics Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="glass-panel p-8 rounded-2xl text-center group hover:scale-[1.02] transition-transform duration-300"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary-foreground/20 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <metric.icon className="w-8 h-8 text-primary-foreground" />
              </div>
              <CountUpNumber
                value={metric.value}
                suffix={metric.suffix}
                isInView={isInView}
              />
              <h4 className="text-lg font-semibold text-primary-foreground mb-2">{metric.label}</h4>
              <p className="text-sm text-primary-foreground/70">{metric.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-primary-foreground/80 mb-6">
            Join us in creating a sustainable future for our community
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary-foreground text-primary font-semibold hover:bg-primary-foreground/90 transition-colors duration-300 shadow-large"
          >
            Become a Partner Today
          </a>
        </motion.div>
      </div>
    </section>
  );
};

// Animated counter component
const CountUpNumber = ({ value, suffix, isInView }: { value: number; suffix: string; isInView: boolean }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 2000;
    const increment = value / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <p className="text-4xl md:text-5xl font-bold text-primary-foreground mb-2">
      {count}{suffix}
    </p>
  );
};

export default Impact;
