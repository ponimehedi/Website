import { motion } from 'framer-motion';
import { Search, Code2, Rocket, Headset } from 'lucide-react';

const steps = [
  {
    title: 'Discovery',
    desc: 'Deep dive into requirements, system architecture, and risk analysis.',
    icon: Search
  },
  {
    title: 'Development',
    desc: 'Agile execution with strict code reviews and security-first principles.',
    icon: Code2
  },
  {
    title: 'Deployment',
    desc: 'Automated CI/CD pipelines ensuring zero-downtime releases.',
    icon: Rocket
  },
  {
    title: 'Support',
    desc: '24/7 monitoring, scaling, and continuous optimization.',
    icon: Headset
  }
];

export default function Workflow() {
  return (
    <section id="process" className="py-24 bg-surface/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Our Proven Process</h2>
          <p className="text-gray-400">From ideation to scale, a structured approach to engineering excellence.</p>
        </div>
        
        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-border -translate-y-1/2 z-0" />
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.2 }}
                  className="flex flex-col items-center text-center"
                >
                  <div className="w-20 h-20 bg-background border-2 border-primary rounded-full flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(26,86,219,0.2)]">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{idx + 1}. {step.title}</h3>
                  <p className="text-sm text-gray-400">{step.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
