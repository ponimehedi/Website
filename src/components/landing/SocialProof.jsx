import { motion } from 'framer-motion';
import { Shield, Award, CheckCircle } from 'lucide-react';

export default function SocialProof() {
  return (
    <section className="py-24 overflow-hidden relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Trusted by Industry Leaders</h2>
          <p className="text-gray-400">Partnering with top financial institutions worldwide.</p>
        </div>
        
        {/* Logos Mockup */}
        <div className="flex flex-wrap justify-center items-center gap-12 sm:gap-24 opacity-50 mb-24">
          {['Acme Corp', 'GlobalBank', 'PayFlow', 'CryptoNext', 'InvestPro'].map((logo, i) => (
            <div key={i} className="text-2xl font-bold text-gray-500 tracking-widest uppercase">
              {logo}
            </div>
          ))}
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-surface p-8 rounded-2xl border border-border relative"
          >
            <div className="absolute -top-6 -left-6 text-6xl text-primary/20">"</div>
            <p className="text-xl italic text-gray-300 mb-8 relative z-10">
              "FinTech Point radically transformed our core banking architecture. They didn't just deliver software; they delivered a scalable foundation for our next decade of growth."
            </p>
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 bg-primary/20 rounded-full"></div>
              <div>
                <h4 className="text-white font-bold">Sarah Jenkins</h4>
                <p className="text-sm text-gray-400">CTO, GlobalBank</p>
              </div>
            </div>
          </motion.div>
          
          <div className="grid sm:grid-cols-2 gap-6">
            {[ 
              { name: 'SOC 2 Type II', icon: Shield },
              { name: 'ISO 27001', icon: CheckCircle },
              { name: 'AWS Advanced', icon: Award },
              { name: 'PCI DSS Level 1', icon: Shield }
            ].map((cert, i) => {
              const Icon = cert.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center space-x-4 p-4 bg-background border border-border rounded-xl"
                >
                  <Icon className="w-8 h-8 text-primary" />
                  <span className="font-semibold text-gray-200">{cert.name}</span>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
