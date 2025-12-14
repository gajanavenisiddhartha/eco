import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Target, Eye, Heart } from 'lucide-react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description: "To transform waste into valuable products while educating communities about sustainable living and creating local employment opportunities."
    },
    {
      icon: Eye,
      title: "Our Vision",
      description: "A zero-waste future where every piece of discarded material finds new purpose, contributing to a circular economy that benefits both people and planet."
    },
    {
      icon: Heart,
      title: "Our Values",
      description: "Sustainability, innovation, community empowerment, and environmental responsibility guide every decision we make in our waste-to-value journey."
    }
  ];

  return (
    <section id="about" className="section-padding bg-muted/30" ref={ref}>
      <div className="container-max mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            About GreenCycle
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Reimagining Waste as a Resource
          </h2>
          <p className="text-lg text-muted-foreground">
            We're a student-led initiative from Aurora University, dedicated to collecting plastic, food, paper, and mixed waste from local businesses and institutions, then transforming it into high-quality eco-friendly products.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="glass-card p-2 rounded-3xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=600&h=450&fit=crop"
                alt="Community workshop on waste segregation"
                className="w-full h-auto rounded-2xl object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -z-10 -bottom-6 -right-6 w-full h-full bg-primary/10 rounded-3xl" />
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-6">
              From Collection to Creation
            </h3>
            <p className="text-muted-foreground mb-6">
              GreenCycle operates a comprehensive waste management cycle. We partner with hotels, restaurants, schools, and colleges to collect segregated waste, then process it at our facility to create valuable products.
            </p>
            <p className="text-muted-foreground mb-8">
              Our product line includes eco-friendly planters, durable pavers, recycled stationery, decorative art pieces, organic compost, and biogas feedstock. Each product represents our commitment to giving waste a second life.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { value: "4", label: "Waste Types" },
                { value: "6+", label: "Product Lines" },
                { value: "100%", label: "Eco-Friendly" }
              ].map((stat, index) => (
                <div key={index} className="text-center p-4 rounded-xl bg-card border border-border">
                  <p className="text-2xl md:text-3xl font-bold text-primary">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Values */}
        <div className="grid md:grid-cols-3 gap-6">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              className="glass-card p-8 rounded-2xl text-center hover:shadow-large transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-6">
                <value.icon className="w-8 h-8 text-primary-foreground" />
              </div>
              <h4 className="font-display text-xl font-bold text-foreground mb-4">{value.title}</h4>
              <p className="text-muted-foreground">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
