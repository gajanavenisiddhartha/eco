import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Trash2, Factory, ShoppingBag, GraduationCap, Truck, Recycle } from 'lucide-react';

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const services = [
    {
      icon: Truck,
      title: "Waste Collection",
      description: "Scheduled pickups from hotels, restaurants, schools, and colleges. We handle plastic, food, paper, and mixed waste.",
      color: "bg-primary"
    },
    {
      icon: Trash2,
      title: "Waste Segregation",
      description: "Professional sorting and categorization of collected waste to maximize recycling efficiency and value extraction.",
      color: "bg-saffron"
    },
    {
      icon: Factory,
      title: "Product Manufacturing",
      description: "Transform sorted waste into planters, pavers, stationery, decorative art, compost, and biogas feedstock.",
      color: "bg-primary"
    },
    {
      icon: ShoppingBag,
      title: "Eco-Product Sales",
      description: "Browse and purchase our range of sustainable products through our online storefront and local markets.",
      color: "bg-saffron"
    },
    {
      icon: GraduationCap,
      title: "Educational Workshops",
      description: "Awareness programs for schools, colleges, and businesses about waste management and sustainability.",
      color: "bg-primary"
    },
    {
      icon: Recycle,
      title: "B2B Partnerships",
      description: "Custom waste management solutions for businesses looking to reduce their environmental footprint.",
      color: "bg-saffron"
    }
  ];

  return (
    <section id="services" className="section-padding" ref={ref}>
      <div className="container-max mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Our Services
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Complete Waste-to-Value Solutions
          </h2>
          <p className="text-lg text-muted-foreground">
            From collection to creation, we offer end-to-end sustainable waste management services for businesses and institutions.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
              className="glass-card p-8 rounded-2xl group hover:shadow-large transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`w-14 h-14 rounded-xl ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="font-display text-xl font-bold text-foreground mb-3">{service.title}</h3>
              <p className="text-muted-foreground">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
