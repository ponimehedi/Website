import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell 
} from 'recharts';
import { ArrowUpRight, ArrowDownRight, Users, Eye, MousePointerClick, DollarSign } from 'lucide-react';

const data = [
  { name: 'Mon', views: 4000, leads: 240, active: 2400 },
  { name: 'Tue', views: 3000, leads: 139, active: 2210 },
  { name: 'Wed', views: 2000, leads: 980, active: 2290 },
  { name: 'Thu', views: 2780, leads: 390, active: 2000 },
  { name: 'Fri', views: 1890, leads: 480, active: 2181 },
  { name: 'Sat', views: 2390, leads: 380, active: 2500 },
  { name: 'Sun', views: 3490, leads: 430, active: 2100 },
];

const barData = [
  { name: 'Banking', leads: 45 },
  { name: 'Payments', leads: 78 },
  { name: 'AI/ML', leads: 52 },
  { name: 'Cloud', leads: 38 },
  { name: 'Crypto', leads: 24 },
];

const pieData = [
  { name: 'Direct', value: 400 },
  { name: 'Referral', value: 300 },
  { name: 'Social', value: 300 },
  { name: 'Organic', value: 200 },
];

const COLORS = ['#1A56DB', '#7E3AF2', '#D61F69', '#FF5A1F'];

const stats = [
  { title: 'Total Portfolio Views', value: '45,231', change: '+20.1%', trend: 'up', icon: Eye },
  { title: 'New Leads Generated', value: '342', change: '+12.5%', trend: 'up', icon: Users },
  { title: 'Conversion Rate', value: '3.2%', change: '-2.4%', trend: 'down', icon: MousePointerClick },
  { title: 'Estimated Pipeline Value', value: '$1.2M', change: '+34.0%', trend: 'up', icon: DollarSign },
];

export default function Overview() {
  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          const isUp = stat.trend === 'up';
          return (
            <div key={i} className="bg-surface border border-border rounded-xl p-6 relative overflow-hidden">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-gray-400 text-sm font-medium mb-1">{stat.title}</p>
                  <h3 className="text-3xl font-bold text-white">{stat.value}</h3>
                </div>
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-gray-300" />
                </div>
              </div>
              <div className={`flex items-center text-sm font-medium ${isUp ? 'text-green-400' : 'text-red-400'}`}>
                {isUp ? <ArrowUpRight className="w-4 h-4 mr-1" /> : <ArrowDownRight className="w-4 h-4 mr-1" />}
                {stat.change} from last month
              </div>
            </div>
          )
        })}
      </div>

      {/* Main Charts Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-surface border border-border rounded-xl p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-white">Traffic & Conversions</h3>
            <select className="bg-background border border-border px-3 py-1 rounded text-sm text-gray-300 outline-none">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1A56DB" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#1A56DB" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                <XAxis dataKey="name" stroke="#718096" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#718096" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e222d', border: '1px solid #2d3748', borderRadius: '8px' }}
                  itemStyle={{ color: '#e2e8f0' }}
                />
                <Area type="monotone" dataKey="views" stroke="#1A56DB" strokeWidth={3} fillOpacity={1} fill="url(#colorViews)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-surface border border-border rounded-xl p-6">
          <h3 className="text-lg font-bold text-white mb-6">Recent Activity</h3>
          <div className="space-y-6">
            {[
              { text: 'New lead: Fintech Solutions', time: '2 mins ago', color: 'bg-blue-400' },
              { text: 'Case study: GlobalPay updated', time: '1 hour ago', color: 'bg-purple-400' },
              { text: 'Team member: Alexander invited', time: '3 hours ago', color: 'bg-green-400' },
              { text: 'Security: New SSH key added', time: '5 hours ago', color: 'bg-red-400' },
              { text: 'Conversion: Goal reached 85%', time: '1 day ago', color: 'bg-yellow-400' },
            ].map((activity, i) => (
              <div key={i} className="flex items-center space-x-4">
                <div className={`w-2 h-2 rounded-full ${activity.color}`}></div>
                <div>
                  <p className="text-sm text-gray-300 font-medium">{activity.text}</p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Secondary Charts Area */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-8">
        {/* Bar Chart */}
        <div className="bg-surface border border-border rounded-xl p-6">
          <h3 className="text-lg font-bold text-white mb-6">Leads by Category</h3>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="#718096" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#718096" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{fill: 'rgba(255,255,255,0.05)'}}
                  contentStyle={{ backgroundColor: '#1e222d', border: '1px solid #2d3748', borderRadius: '8px' }}
                />
                <Bar dataKey="leads" fill="#1A56DB" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart */}
        <div className="bg-surface border border-border rounded-xl p-6">
          <h3 className="text-lg font-bold text-white mb-6">Traffic Sources</h3>
          <div className="h-[250px] w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e222d', border: '1px solid #2d3748', borderRadius: '8px' }}
                />
                <circle cx="50%" cy="50%" r="50" fill="transparent" />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-col space-y-2 ml-4">
               {pieData.map((entry, index) => (
                 <div key={index} className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }} />
                    <span className="text-xs text-gray-400 font-medium">{entry.name}</span>
                 </div>
               ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
