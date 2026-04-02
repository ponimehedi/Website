import { useState } from 'react';
import { Search, Mail, Filter, Phone, MoreVertical } from 'lucide-react';

export default function LeadsCRM() {
  const [leads] = useState([
    { id: 1, name: 'Alex Johnson', company: 'TechNova', email: 'alex@technova.io', status: 'New', date: 'Just now' },
    { id: 2, name: 'Samantha Lee', company: 'Global Traders', email: 'slee@gtraders.com', status: 'Contacted', date: '2 hours ago' },
    { id: 3, name: 'Marcus Chen', company: 'Alpha Payments', email: 'marcus@alpha.app', status: 'In Progress', date: 'Yesterday' },
    { id: 4, name: 'Priya Patel', company: 'Finserve Group', email: 'p.patel@finserve.net', status: 'Closed - Won', date: '3 days ago' },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input 
            type="text"
            placeholder="Search leads by name or company..."
            className="w-full bg-background border border-border rounded-lg pl-10 pr-4 py-2.5 text-sm outline-none focus:border-primary/50 text-white"
          />
        </div>
        <button className="px-4 py-2.5 border border-border bg-surface text-gray-300 rounded-lg hover:bg-background transition-colors flex items-center">
          <Filter className="w-4 h-4 mr-2" /> Filter Leads
        </button>
      </div>

      <div className="bg-surface border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-background/50 text-gray-400 border-b border-border">
              <tr>
                <th className="px-6 py-4 font-semibold">Contact Name</th>
                <th className="px-6 py-4 font-semibold">Company</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold">Received</th>
                <th className="px-6 py-4 font-semibold text-right">Outreach</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {leads.map((lead) => (
                <tr key={lead.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-white">{lead.name}</div>
                    <div className="text-xs text-gray-500">{lead.email}</div>
                  </td>
                  <td className="px-6 py-4 text-gray-300">{lead.company}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                      lead.status === 'New' ? 'bg-blue-500/10 text-blue-400' : 
                      lead.status === 'Contacted' ? 'bg-yellow-500/10 text-yellow-400' : 
                      lead.status === 'In Progress' ? 'bg-purple-500/10 text-purple-400' : 
                      'bg-green-500/10 text-green-400'
                    }`}>
                      {lead.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-400">{lead.date}</td>
                  <td className="px-6 py-4 flex items-center justify-end space-x-2">
                    <button className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors">
                      <Mail className="w-4 h-4" />
                    </button>
                    <button className="w-8 h-8 rounded-full bg-green-500/10 flex items-center justify-center text-green-500 hover:bg-green-500 hover:text-white transition-colors">
                      <Phone className="w-4 h-4" />
                    </button>
                    <button className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-white transition-colors">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
