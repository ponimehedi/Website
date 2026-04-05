import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { DollarSign, CreditCard, PieChart, TrendingUp, Download, MoreHorizontal } from 'lucide-react';

const revenueData = [
  { month: 'Jan', revenue: 45000 },
  { month: 'Feb', revenue: 52000 },
  { month: 'Mar', revenue: 48000 },
  { month: 'Apr', revenue: 61000 },
  { month: 'May', revenue: 55000 },
  { month: 'Jun', revenue: 67000 },
];

const invoices = [
  { id: 'INV-001', client: 'Acme Corp', amount: '$12,500', date: '2026-03-25', status: 'Paid' },
  { id: 'INV-002', client: 'GlobalTech', amount: '$8,200', date: '2026-03-28', status: 'Pending' },
  { id: 'INV-003', client: 'Starlight Inc', amount: '$15,000', date: '2026-04-01', status: 'Overdue' },
  { id: 'INV-004', client: 'Moonshot AI', amount: '$5,500', date: '2026-04-02', status: 'Paid' },
];

export default function Financials() {
  return (
    <div className="space-y-8 pb-12">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white uppercase tracking-tight">Financial Overview</h2>
          <p className="text-gray-400 text-sm mt-1">Real-time revenue and invoice tracking for your fintech business.</p>
        </div>
        <button className="flex items-center px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-hover transition-all text-sm font-bold shadow-lg shadow-primary/20">
          <Download className="w-4 h-4 mr-2" /> Export Report
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: 'Total Revenue', value: '$243,500', change: '+12.5%', icon: DollarSign, color: 'text-green-400' },
          { title: 'Pending Invoices', value: '$26,700', change: '4 items', icon: CreditCard, color: 'text-yellow-400' },
          { title: 'Net Profit', value: '$189,200', change: '+8.2%', icon: TrendingUp, color: 'text-blue-400' },
        ].map((stat, i) => (
          <div key={i} className="bg-surface border border-border rounded-2xl p-6 flex items-center space-x-6 relative overflow-hidden group">
             <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 blur-3xl rounded-full -mr-10 -mt-10 group-hover:bg-primary/10 transition-colors" />
             <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-gray-300">
               <stat.icon className="w-7 h-7" />
             </div>
             <div>
               <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-1">{stat.title}</p>
               <h4 className="text-2xl font-bold text-white mb-1">{stat.value}</h4>
               <p className={`text-xs font-medium ${stat.color}`}>{stat.change} <span className="text-gray-500">vs last month</span></p>
             </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-surface border border-border rounded-2xl p-8">
           <div className="flex justify-between items-center mb-8">
             <h3 className="text-lg font-bold text-white">Revenue Growth</h3>
             <div className="flex space-x-2">
                <button className="px-3 py-1 bg-background border border-border text-xs text-white rounded-md">6M</button>
                <button className="px-3 py-1 text-xs text-gray-500 rounded-md hover:text-white">1Y</button>
             </div>
           </div>
           <div className="h-[300px] w-full">
             <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1A56DB" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#1A56DB" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="month" stroke="#4a5568" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="#4a5568" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e222d', border: '1px solid #2d3748', borderRadius: '12px' }}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#1A56DB" strokeWidth={4} fillOpacity={1} fill="url(#colorRevenue)" />
                </AreaChart>
             </ResponsiveContainer>
           </div>
        </div>

        {/* Invoice Summary List */}
        <div className="bg-surface border border-border rounded-2xl p-8 overflow-hidden">
          <h3 className="text-lg font-bold text-white mb-6">Recent Invoices</h3>
          <div className="space-y-6">
            {invoices.map((inv, i) => (
              <div key={i} className="flex items-center justify-between group">
                <div className="flex items-center space-x-4">
                   <div className={`w-2 h-10 rounded-full ${
                     inv.status === 'Paid' ? 'bg-green-500/50' : inv.status === 'Pending' ? 'bg-yellow-500/50' : 'bg-red-500/50'
                   }`} />
                   <div>
                     <p className="text-sm font-bold text-white">{inv.client}</p>
                     <p className="text-xs text-gray-500">{inv.id} • {inv.date}</p>
                   </div>
                </div>
                <div className="text-right">
                   <p className="text-sm font-bold text-white">{inv.amount}</p>
                   <span className={`text-[10px] uppercase font-black px-2 py-0.5 rounded ${
                     inv.status === 'Paid' ? 'text-green-400' : inv.status === 'Pending' ? 'text-yellow-400' : 'text-red-400'
                   }`}>{inv.status}</span>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-10 py-3 bg-white/5 border border-border text-white text-xs font-bold rounded-xl hover:bg-white/10 transition-colors uppercase tracking-widest">View All Invoices</button>
        </div>
      </div>
    </div>
  );
}
