import { motion } from 'framer-motion';
import { Smartphone, Cloud, Brain, Replace } from 'lucide-react';

const services = [
  {
    title: 'Software Development',
    description: 'Custom web & mobile solutions engineered for high performance, scale, and uncompromising security.',
    icon: Smartphone,
    color: 'from-blue-500 to-cyan-400'
  },
  {
    title: 'Cloud & Infrastructure',
    description: 'DevOps pipelines, AWS/Azure migration, and auto-scaling architectures to future-proof your business.',
    icon: Cloud,
    color: 'from-purple-500 to-indigo-400'
  },
  {
    title: 'Data & AI',
    description: 'Machine learning, predictive analytics, and automated workflows to uncover actionable insights.',
    icon: Brain,
    color: 'from-emerald-500 to-teal-400'
  },
  {
    title: 'Legacy Modernization',
    description: 'Seamlessly transition from monolithic systems to microservices without operational downtime.',
    icon: Replace,
    color: 'from-orange-500 to-amber-400'
  }
];

export default function CoreServices() {
  return (
    <section id="services" className="py-24 bg-surface/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Solutions that drive value</h2>
          <p className="text-xl text-gray-400">Our technical capabilities are focused entirely on solving complex business problems and delivering measurable ROI.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-surface border border-border p-8 rounded-2xl hover:border-primary/50 transition-colors group"
              >
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 bg-gradient-to-br ${service.color} bg-opacity-10`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
