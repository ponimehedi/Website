import { useState } from 'react';
import { Search, Mail, Filter, Phone, MoreVertical, Plus, X, User } from 'lucide-react';

export default function LeadsCRM() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newLead, setNewLead] = useState({ name: '', company: '', email: '', status: 'New' });
  const [leads, setLeads] = useState([
    { id: 1, name: 'Alex Johnson', company: 'TechNova', email: 'alex@technova.io', status: 'New', date: 'Just now' },
    { id: 2, name: 'Samantha Lee', company: 'Global Traders', email: 'slee@gtraders.com', status: 'Contacted', date: '2 hours ago' },
    { id: 3, name: 'Marcus Chen', company: 'Alpha Payments', email: 'marcus@alpha.app', status: 'In Progress', date: 'Yesterday' },
    { id: 4, name: 'Priya Patel', company: 'Finserve Group', email: 'p.patel@finserve.net', status: 'Closed - Won', date: '3 days ago' },
  ]);

  const handleAddLead = (e) => {
    e.preventDefault();
    if (!newLead.name || !newLead.email) return;
    
    const id = leads.length + 1;
    setLeads([{ ...newLead, id, date: 'Just now' }, ...leads]);
    setNewLead({ name: '', company: '', email: '', status: 'New' });
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 relative">
      {/* Modal Overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/90 backdrop-blur-md">
          <div className="bg-surface border border-border w-full max-w-md rounded-3xl shadow-2xl p-10 transform scale-100 transition-all">
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center space-x-3">
                 <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
                    <User className="w-5 h-5" />
                 </div>
                 <h3 className="text-2xl font-bold text-white tracking-tight">Manual Lead Entry</h3>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-gray-500 hover:text-white rounded-full">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <form onSubmit={handleAddLead} className="space-y-6">
              <div>
                <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-3">Lead Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Robert Fox"
                  className="w-full bg-background border border-border rounded-xl px-5 py-4 text-white outline-none focus:border-primary/50 transition-all font-medium"
                  value={newLead.name}
                  onChange={(e) => setNewLead({...newLead, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-3">Company</label>
                <input 
                  type="text" 
                  placeholder="e.g. FinTech Solutions"
                  className="w-full bg-background border border-border rounded-xl px-5 py-4 text-white outline-none focus:border-primary/50 transition-all font-medium"
                  value={newLead.company}
                  onChange={(e) => setNewLead({...newLead, company: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-3">Email Address</label>
                <input 
                  type="email" 
                  required
                  placeholder="name@company.com"
                  className="w-full bg-background border border-border rounded-xl px-5 py-4 text-white outline-none focus:border-primary/50 transition-all font-medium"
                  value={newLead.email}
                  onChange={(e) => setNewLead({...newLead, email: e.target.value})}
                />
              </div>

              <div className="pt-8">
                <button type="submit" className="w-full py-5 bg-primary text-white rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-2xl shadow-primary/30 hover:bg-primary-hover transition-all">
                  Onboard Lead
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="relative w-full md:w-96 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-primary transition-colors" />
          <input 
            type="text"
            placeholder="Search leads..."
            className="w-full bg-surface border border-border rounded-xl pl-12 pr-4 py-3 text-sm outline-none focus:border-primary/40 text-white transition-all shadow-sm"
          />
        </div>
        <div className="flex items-center space-x-3 w-full md:w-auto">
          <button className="flex items-center justify-center px-6 py-3 border border-border bg-surface text-gray-400 font-bold text-xs uppercase tracking-widest rounded-xl hover:text-white hover:border-white/20 transition-all flex-1 md:flex-none">
            <Filter className="w-4 h-4 mr-2" /> Filter
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center justify-center px-6 py-3 bg-primary text-white rounded-xl hover:bg-primary-hover shadow-lg shadow-primary/20 transition-all font-bold text-xs uppercase tracking-widest flex-1 md:flex-none"
          >
            <Plus className="w-4 h-4 mr-2" /> Add Lead
          </button>
        </div>
      </div>

      <div className="bg-surface border border-border rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-background/60 backdrop-blur-md text-gray-500 border-b border-border">
              <tr>
                <th className="px-8 py-5 font-bold uppercase tracking-widest text-[10px]">Contact Name</th>
                <th className="px-8 py-5 font-bold uppercase tracking-widest text-[10px]">Company</th>
                <th className="px-8 py-5 font-bold uppercase tracking-widest text-[10px]">Status</th>
                <th className="px-8 py-5 font-bold uppercase tracking-widest text-[10px]">Received</th>
                <th className="px-8 py-5 font-bold uppercase tracking-widest text-[10px] text-right">Outreach</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {leads.map((lead) => (
                <tr key={lead.id} className="hover:bg-white/[0.01] transition-colors group">
                  <td className="px-8 py-5">
                    <div className="font-bold text-white group-hover:text-primary transition-colors">{lead.name}</div>
                    <div className="text-[10px] text-gray-500 font-medium uppercase tracking-widest mt-0.5">{lead.email}</div>
                  </td>
                  <td className="px-8 py-5 text-gray-300 font-medium">{lead.company}</td>
                  <td className="px-8 py-5">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                      lead.status === 'New' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' : 
                      lead.status === 'Contacted' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' : 
                      lead.status === 'In Progress' ? 'bg-purple-500/10 text-purple-400 border-purple-500/20' : 
                      'bg-green-500/10 text-green-400 border-green-500/20'
                    }`}>
                      {lead.status}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-gray-500 text-xs font-semibold">{lead.date}</td>
                  <td className="px-8 py-5">
                    <div className="flex items-center justify-end space-x-2">
                       <button className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all shadow-sm">
                         <Mail className="w-4 h-4" />
                       </button>
                       <button className="w-9 h-9 rounded-xl bg-green-500/10 flex items-center justify-center text-green-500 hover:bg-green-500 hover:text-white transition-all shadow-sm">
                         <Phone className="w-4 h-4" />
                       </button>
                       <button className="w-9 h-9 flex items-center justify-center text-gray-700 hover:text-white transition-all">
                         <MoreVertical className="w-4 h-4" />
                       </button>
                    </div>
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
