import { motion } from 'framer-motion';
import { ArrowUpRight, BarChart3, Clock, ShieldCheck } from 'lucide-react';
import dataBg from '../../assets/images/data-bg.png';
import case1Img from '../../assets/images/case1.png';
import case2Img from '../../assets/images/case2.png';

const cases = [
  {
    client: 'GlobalPay Inc.',
    industry: 'Payment Processing',
    situation: 'Legacy monolithic architecture causing high latency during peak transaction hours.',
    task: 'Migrate to a highly available microservices infrastructure with zero downtime.',
    action: 'Implemented Go-based microservices orchestrated by Kubernetes on AWS, utilizing automated CI/CD pipelines.',
    result: 'Reduced API response latency by 40% and improved system uptime to 99.999%.',
    image: case2Img,
    metrics: [
      { label: 'Latency', value: '-40%', icon: Clock },
      { label: 'Uptime', value: '99.999%', icon: ShieldCheck },
    ]
  },
  {
    client: 'NextGen Wealth',
    industry: 'Wealth Management',
    situation: 'Manual onboarding process was leading to a 35% user drop-off rate.',
    task: 'Develop an automated, AI-driven KYC and onboarding pipeline.',
    action: 'Built a React frontend paired with a Python/FastAPI backend integrating computer vision for ID verification.',
    result: 'Decreased onboarding time from 3 days to 4 minutes, increasing conversion by 28%.',
    image: case1Img,
    metrics: [
      { label: 'Time Saved', value: '99%', icon: Clock },
      { label: 'Conversion', value: '+28%', icon: BarChart3 },
    ]
  }
];

export default function CaseStudies() {
  return (
    <section id="case-studies" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-10 bg-cover bg-center" style={{ backgroundImage: `url(${dataBg})` }} />
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Proven Impact.</h2>
            <p className="text-xl text-gray-400">Real-world challenges solved through technical excellence and strategy.</p>
          </div>
          <button className="mt-6 md:mt-0 px-6 py-3 border border-border text-white rounded-lg hover:bg-surface transition-colors flex items-center">
            View All Projects <ArrowUpRight className="w-4 h-4 ml-2" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {cases.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              className="group relative bg-surface border border-border rounded-2xl p-8 hover:border-primary/50 transition-colors"
            >
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h3 className="text-2xl font-bold text-white">{project.client}</h3>
                  <span className="text-sm text-primary font-medium tracking-wider uppercase">{project.industry}</span>
                </div>
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <ArrowUpRight className="w-6 h-6" />
                </div>
              </div>

              <div className="mb-8 w-full h-48 sm:h-64 rounded-xl overflow-hidden border border-border">
                <img src={project.image} alt={project.client} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>

              <div className="space-y-4 mb-8">
                <div>
                  <span className="text-sm font-semibold text-gray-400 uppercase">Situation</span>
                  <p className="text-gray-300 mt-1">{project.situation}</p>
                </div>
                <div>
                  <span className="text-sm font-semibold text-gray-400 uppercase">Task</span>
                  <p className="text-gray-300 mt-1">{project.task}</p>
                </div>
                <div>
                  <span className="text-sm font-semibold text-gray-400 uppercase">Action</span>
                  <p className="text-gray-300 mt-1 pl-4 border-l-2 border-primary/50">{project.action}</p>
                </div>
                <div>
                  <span className="text-sm font-semibold text-gray-400 uppercase">Result</span>
                  <p className="text-white font-medium mt-1">{project.result}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-6 border-t border-border/50">
                {project.metrics.map((metric, i) => {
                  const Icon = metric.icon;
                  return (
                    <div key={i} className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center text-green-400">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold tracking-tight text-white">{metric.value}</p>
                        <p className="text-xs text-gray-400 uppercase font-semibold">{metric.label}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
