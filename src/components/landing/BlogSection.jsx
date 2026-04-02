import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import blog1Img from '../../assets/images/blog1.png';
import case1Img from '../../assets/images/case1.png';
import case2Img from '../../assets/images/case2.png';

const posts = [
  {
    title: 'The Future of Serverless in Fintech',
    category: 'Architecture',
    date: 'Apr 12, 2026',
    readingTime: '5 min read',
    image: case2Img
  },
  {
    title: 'How We Solved High-Frequency Trading Latency Volatility',
    category: 'Engineering',
    date: 'Mar 28, 2026',
    readingTime: '8 min read',
    image: case1Img
  },
  {
    title: 'Implementing Zero-Trust Security Models in Banking Apps',
    category: 'Security',
    date: 'Feb 15, 2026',
    readingTime: '6 min read',
    image: blog1Img
  }
];

export default function BlogSection() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Thought Leadership</h2>
            <p className="text-gray-400">Insights from our engineering team.</p>
          </div>
          <a href="#" className="hidden md:flex items-center text-primary hover:text-primary-hover font-semibold">
            View All Articles <ArrowRight className="w-4 h-4 ml-2" />
          </a>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="group cursor-pointer"
            >
              <div className="w-full h-48 bg-surface border border-border rounded-xl mb-4 group-hover:border-primary/50 transition-colors flex items-center justify-center overflow-hidden">
                 <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="flex items-center space-x-3 text-xs font-semibold uppercase tracking-wider text-gray-500 mb-3">
                <span className="text-primary">{post.category}</span>
                <span>&bull;</span>
                <span>{post.readingTime}</span>
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors leading-tight mb-2">
                {post.title}
              </h3>
              <p className="text-sm text-gray-400">{post.date}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
