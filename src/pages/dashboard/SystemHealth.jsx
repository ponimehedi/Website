import { Activity, ShieldCheck, Zap, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, Tooltip } from 'recharts';

const latencyData = [
  { time: '12:00', latency: 45 },
  { time: '12:05', latency: 52 },
  { time: '12:10', latency: 48 },
  { time: '12:15', latency: 61 },
  { time: '12:20', latency: 55 },
  { time: '12:25', latency: 43 },
  { time: '12:30', latency: 47 },
];

const services = [
  { name: 'Payment Gateway', status: 'Online', uptime: '99.99%', latency: '42ms' },
  { name: 'Core Ledger API', status: 'Online', uptime: '100%', latency: '15ms' },
  { name: 'Auth Service', status: 'Online', uptime: '99.95%', latency: '28ms' },
  { name: 'KYC Verification', status: 'Degraded', uptime: '98.40%', latency: '450ms' },
  { name: 'Notification Engine', status: 'Online', uptime: '99.98%', latency: '110ms' },
];

export default function SystemHealth() {
  return (
    <div className="space-y-8 pb-12">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white uppercase tracking-tight">System Health</h2>
          <p className="text-gray-400 text-sm mt-1">Real-time monitoring of your fintech infrastructure performance.</p>
        </div>
        <div className="flex items-center px-4 py-2 bg-green-500/10 border border-green-500/20 text-green-400 rounded-lg text-xs font-bold uppercase tracking-widest">
           <div className="w-2 h-2 rounded-full bg-green-400 mr-2 animate-pulse" />
           All Systems Operational
        </div>
      </div>

      {/* Main Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Global Uptime', value: '99.97%', icon: ShieldCheck, color: 'text-green-400' },
          { label: 'Avg Latency', value: '34ms', icon: Zap, color: 'text-yellow-400' },
          { label: 'Error Rate', value: '0.02%', icon: AlertTriangle, color: 'text-blue-400' },
          { label: 'Active Nodes', value: '24/24', icon: Activity, color: 'text-purple-400' },
        ].map((stat, i) => (
          <div key={i} className="bg-surface border border-border rounded-2xl p-6 flex flex-col items-center text-center group">
             <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-gray-400 mb-4 group-hover:text-primary transition-colors">
                <stat.icon className="w-6 h-6" />
             </div>
             <p className="text-[10px] uppercase font-black tracking-widest text-gray-500 mb-1">{stat.label}</p>
             <h4 className={`text-2xl font-bold ${stat.color}`}>{stat.value}</h4>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Latency Graph */}
        <div className="lg:col-span-2 bg-surface border border-border rounded-2xl p-8">
           <div className="flex justify-between items-center mb-8">
             <h3 className="text-lg font-bold text-white">Global Latency (ms)</h3>
             <div className="text-xs text-gray-500 font-bold uppercase">Live Updates</div>
           </div>
           <div className="h-[300px] w-full">
             <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={latencyData}>
                 <defs>
                    <linearGradient id="colorLatency" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                 </defs>
                 <Tooltip 
                   contentStyle={{ backgroundColor: '#1e222d', border: '1px solid #2d3748', borderRadius: '12px' }}
                 />
                 <Area type="step" dataKey="latency" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorLatency)" />
               </AreaChart>
             </ResponsiveContainer>
           </div>
        </div>

        {/* Service Status */}
        <div className="bg-surface border border-border rounded-2xl p-8">
          <h3 className="text-lg font-bold text-white mb-6">Service Status</h3>
          <div className="space-y-6">
            {services.map((service, i) => (
              <div key={i} className="flex flex-col space-y-2 p-3 bg-white/[0.02] border border-border/50 rounded-xl">
                 <div className="flex justify-between items-center">
                    <span className="text-sm font-bold text-white">{service.name}</span>
                    <span className={`text-[10px] font-black uppercase tracking-widest ${
                      service.status === 'Online' ? 'text-green-400' : 'text-yellow-400'
                    }`}>{service.status}</span>
                 </div>
                 <div className="flex items-center justify-between text-[10px] text-gray-500 font-bold">
                    <span className="flex items-center"><CheckCircle className="w-3 h-3 mr-1" /> Uptime: {service.uptime}</span>
                    <span className="flex items-center"><Clock className="w-3 h-3 mr-1" /> {service.latency}</span>
                 </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
