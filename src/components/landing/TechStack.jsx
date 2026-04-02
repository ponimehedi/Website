import { motion } from 'framer-motion';
import { Layout, Server, Database, Container } from 'lucide-react';

const stacks = [
  {
    category: 'Frontend',
    icon: Layout,
    technologies: ['React', 'Next.js', 'Vue.js', 'Tailwind CSS', 'Framer Motion']
  },
  {
    category: 'Backend',
    icon: Server,
    technologies: ['Node.js', 'Go', 'Python / FastAPI', 'Java / Spring', 'GraphQL']
  },
  {
    category: 'Database',
    icon: Database,
    technologies: ['PostgreSQL', 'MongoDB', 'Redis', 'DynamoDB', 'ElasticSearch']
  },
  {
    category: 'Infrastructure',
    icon: Container,
    technologies: ['Docker', 'Kubernetes', 'AWS', 'Terraform', 'CI/CD']
  }
];

export default function TechStack() {
  return (
    <section className="py-24 bg-surface/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Our Technology Arsenal</h2>
          <p className="text-xl text-gray-400">We utilize modern, battle-tested tools to build scalable financial systems.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stacks.map((stack, idx) => {
            const Icon = stack.icon;
            return (
              <motion.div
                key={stack.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-surface p-6 rounded-2xl border border-border flex flex-col items-center text-center"
              >
                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mb-6">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{stack.category}</h3>
                <ul className="space-y-3 w-full">
                  {stack.technologies.map((tech) => (
                    <li key={tech} className="bg-background/50 border border-border/50 py-2 px-4 rounded-lg text-gray-300 font- medium">
                      {tech}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
