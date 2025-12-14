import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, Users, Calendar, MapPin } from 'lucide-react';

const Workshops = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const programs = [
    {
      title: "School Eco-Warriors Program",
      description: "Age-appropriate workshops for students K-12 focusing on waste segregation, recycling, and environmental conservation.",
      duration: "2-3 hours",
      audience: "Students (All ages)",
      icon: GraduationCap
    },
    {
      title: "College Sustainability Labs",
      description: "In-depth sessions on waste management technology, circular economy principles, and hands-on product creation.",
      duration: "Half-day",
      audience: "College Students",
      icon: Users
    },
    {
      title: "Corporate Green Initiatives",
      description: "Customized workshops for businesses on implementing sustainable waste practices and reducing environmental footprint.",
      duration: "Full-day",
      audience: "Businesses",
      icon: Calendar
    }
  ];

  const upcomingWorkshops = [
    {
      title: "Waste Segregation 101",
      date: "December 15, 2024",
      location: "Aurora University Campus",
      spots: 12
    },
    {
      title: "DIY Eco-Products Workshop",
      date: "December 22, 2024",
      location: "Community Center",
      spots: 8
    },
    {
      title: "Composting at Home",
      date: "January 5, 2025",
      location: "Online Workshop",
      spots: 25
    }
  ];

  return (
    <section id="workshops" className="section-padding bg-muted/30" ref={ref}>
      <div className="container-max mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Education & Workshops
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Learn & Lead Sustainability
          </h2>
          <p className="text-lg text-muted-foreground">
            We believe education is the foundation of change. Our workshops empower individuals and organizations to become sustainability champions.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Programs */}
          <div>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-display text-2xl font-bold text-foreground mb-8"
            >
              Our Programs
            </motion.h3>

            <div className="space-y-6">
              {programs.map((program, index) => (
                <motion.div
                  key={program.title}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  className="glass-card p-6 rounded-2xl hover:shadow-large transition-all duration-300"
                >
                  <div className="flex gap-4">
                    <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center flex-shrink-0">
                      <program.icon className="w-7 h-7 text-primary-foreground" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-display text-lg font-bold text-foreground mb-2">
                        {program.title}
                      </h4>
                      <p className="text-muted-foreground text-sm mb-3">
                        {program.description}
                      </p>
                      <div className="flex gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {program.duration}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          {program.audience}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Upcoming Workshops */}
          <div>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-display text-2xl font-bold text-foreground mb-8"
            >
              Upcoming Workshops
            </motion.h3>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="glass-card rounded-2xl overflow-hidden"
            >
              {/* Image */}
              <div className="aspect-video overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600&h=300&fit=crop"
                  alt="Students in eco workshop"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Workshop List */}
              <div className="divide-y divide-border">
                {upcomingWorkshops.map((workshop, index) => (
                  <div
                    key={workshop.title}
                    className="p-6 hover:bg-muted/50 transition-colors"
                  >
                    <h4 className="font-semibold text-foreground mb-2">{workshop.title}</h4>
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {workshop.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {workshop.location}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-primary font-medium">
                        {workshop.spots} spots available
                      </span>
                      <button className="text-sm font-medium text-primary hover:underline">
                        Register →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-6 text-center"
            >
              <a href="#contact" className="btn-primary inline-flex items-center gap-2">
                Book a Workshop
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Workshops;
