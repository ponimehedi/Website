import { motion } from 'framer-motion';
import { Globe, Code, Mail, Shield, Zap, Target, BookOpen } from 'lucide-react';
import leader1 from '../../assets/team/leader1.png';

const leadership = [
  {
    name: 'Alexander Vaughn',
    role: 'Chief Executive Officer',
    bio: 'Former VP of Engineering at a leading global bank. Alexander brings 20 years of experience in scaling fintech infrastructures and building high-performance engineering cultures.',
    achievements: 'Ex-Goldman Sachs • 20+ yrs in Fintech • Forbes 30 under 30 alumni',
    image: leader1,
    socials: { linkedin: '#', github: '#', email: '#' },
    skills: ['Strategy', 'Leadership', 'Venture Capital']
  },
  {
    name: 'Sarah Chen',
    role: 'Chief Technology Officer',
    bio: 'A pioneer in decentralized finance and cloud-native architectures. Sarah oversees our technical roadmap and ensures our systems remain at the bleeding edge of innovation.',
    achievements: 'Ex-Google Cloud • Open Source Contributor • Ph.D. in CS',
    image: 'https://i.pravatar.cc/400?img=32', // Placeholder
    socials: { linkedin: '#', github: '#', email: '#' },
    skills: ['Blockchain', 'Cloud Native', 'Cybersecurity']
  }
];

const team = [
  {
    name: 'Marcus Thorne',
    role: 'Senior Product Manager',
    bio: 'Bridging the gap between complex technical requirements and user-centric product experiences.',
    skills: ['Agile', 'Product Strategy', 'Fintech Compliance'],
    image: 'https://i.pravatar.cc/300?img=12', // Placeholder
    socials: { linkedin: '#', github: '#', email: '#' }
  },
  {
    name: 'Elena Rodriguez',
    role: 'Lead Backend Engineer',
    bio: 'Specialist in high-throughput transaction engines and distributed database systems.',
    skills: ['Go', 'Kubernetes', 'PostgreSQL'],
    image: 'https://i.pravatar.cc/300?img=47', // Placeholder
    socials: { linkedin: '#', github: '#', email: '#' }
  },
  {
    name: 'David Kim',
    role: 'Senior UI/UX Designer',
    bio: 'Crafting the interface of future finance with a focus on data visualization and accessibility.',
    skills: ['Figma', 'React', 'Design Systems'],
    image: 'https://i.pravatar.cc/300?img=33', // Placeholder
    socials: { linkedin: '#', github: '#', email: '#' }
  },
  {
    name: 'Julianne Smyth',
    role: 'Security Operations Lead',
    bio: 'Ensuring our infrastructure meets the highest global standards for data protection and threat mitigation.',
    skills: ['SOC 2', 'Penetration Testing', 'IAM'],
    image: 'https://i.pravatar.cc/300?img=44', // Placeholder
    socials: { linkedin: '#', github: '#', email: '#' }
  }
];

const values = [
  { icon: Zap, title: 'Innovation', desc: 'Always pushing the boundaries of what is possible in finance.' },
  { icon: Shield, title: 'Security-First', desc: 'Safety and trust are embedded in every line of code we write.' },
  { icon: Target, title: 'Client-Centric', desc: 'Your business challenges drive our technical solutions.' },
  { icon: BookOpen, title: 'Continuous Learning', desc: 'We invest in our people to stay ahead of the technology curve.' }
];

export default function TeamSection() {
  return (
    <section id="team" className="py-24 bg-background relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">Meet the Experts Behind FinTech Point</h2>
          <p className="text-gray-400 text-lg">
            A diverse collective of engineers, designers, and strategists dedicated to redefining technological excellence in finance.
          </p>
        </div>

        {/* Leadership Section */}
        <div className="mb-24">
          <div className="flex items-center space-x-4 mb-8">
            <div className="h-px flex-1 bg-border" />
            <h3 className="text-sm font-bold uppercase tracking-widest text-primary">Executive Leadership</h3>
            <div className="h-px flex-1 bg-border" />
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {leadership.map((leader, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-surface/50 backdrop-blur-xl border border-border rounded-3xl p-8 flex flex-col md:flex-row gap-8 hover:border-primary/40 transition-colors group"
              >
                <div className="w-full md:w-64 h-80 rounded-2xl overflow-hidden flex-shrink-0 border border-border shadow-2xl">
                  <img src={leader.image} alt={leader.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="flex flex-col justify-center">
                  <div className="mb-4">
                    <h4 className="text-2xl font-bold text-white">{leader.name}</h4>
                    <p className="text-primary font-semibold">{leader.role}</p>
                  </div>
                  <p className="text-gray-400 mb-4 leading-relaxed italic border-l-2 border-primary/30 pl-4">
                    "{leader.bio}"
                  </p>
                  <p className="text-sm font-medium text-white mb-6 uppercase tracking-tight">
                    {leader.achievements}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {leader.skills.map(skill => (
                      <span key={skill} className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full border border-primary/20">
                        {skill}
                      </span>
                    ))}
                  </div>
                  <div className="flex space-x-4">
                    <a href={leader.socials.linkedin} className="text-gray-500 hover:text-white transition-colors"><Globe className="w-5 h-5" /></a>
                    <a href={leader.socials.github} className="text-gray-500 hover:text-white transition-colors"><Code className="w-5 h-5" /></a>
                    <a href={leader.socials.email} className="text-gray-500 hover:text-white transition-colors"><Mail className="w-5 h-5" /></a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-24 font-sans">
          {team.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-surface/30 border border-border rounded-2xl p-6 hover:bg-surface/50 hover:border-primary/30 transition-all group"
            >
              <div className="relative w-full aspect-square rounded-xl overflow-hidden mb-6 border border-border shadow-lg">
                <img src={member.image} alt={member.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-6 space-x-4">
                  <a href={member.socials.linkedin} className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-primary transition-colors"><Globe className="w-4 h-4" /></a>
                  <a href={member.socials.github} className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-primary transition-colors"><Code className="w-4 h-4" /></a>
                </div>
              </div>
              <h4 className="text-lg font-bold text-white mb-1">{member.name}</h4>
              <p className="text-sm text-primary font-medium mb-3">{member.role}</p>
              <p className="text-sm text-gray-400 mb-4 line-clamp-2">{member.bio}</p>
              <div className="flex flex-wrap gap-2">
                {member.skills.slice(0, 3).map(skill => (
                   <span key={skill} className="text-[10px] font-bold uppercase tracking-tighter text-gray-500 py-1 px-2 bg-background/50 rounded border border-border">
                     {skill}
                   </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Culture Values Wrap */}
        <div className="bg-surface/20 border border-border rounded-3xl p-12 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[80px] rounded-full -mr-20 -mt-20 pointer-events-none" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
            {values.map((value, i) => {
              const Icon = value.icon;
              return (
                <div key={i} className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="w-8 h-8" />
                  </div>
                  <h5 className="text-xl font-bold text-white mb-2">{value.title}</h5>
                  <p className="text-sm text-gray-400 leading-relaxed">{value.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
