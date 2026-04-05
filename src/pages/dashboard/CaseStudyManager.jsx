import { useState } from 'react';
import { Search, Plus, Filter, MoreHorizontal, Edit2, Trash2, X, CheckCircle, Globe, FileText } from 'lucide-react';

export default function CaseStudyManager() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newStudy, setNewStudy] = useState({ title: '', status: 'Draft', category: 'Digital Banking' });
  const [studies, setStudies] = useState([
    { id: 1, title: 'GlobalPay Inc.', status: 'Published', views: '1,240', date: 'Apr 10, 2026', category: 'Payments' },
    { id: 2, title: 'NextGen Wealth', status: 'Draft', views: '-', date: 'Apr 12, 2026', category: 'Wealth Management' },
    { id: 3, title: 'SecureBank KYC Pipeline', status: 'Published', views: '342', date: 'Mar 28, 2026', category: 'Security' },
    { id: 4, title: 'Nexus Trading Platform', status: 'Archived', views: '8,421', date: 'Jan 15, 2026', category: 'Trading' },
  ]);

  const handleAddStudy = (e) => {
    e.preventDefault();
    if (!newStudy.title) return;
    
    const id = studies.length + 1;
    setStudies([{ ...newStudy, id, views: '0', date: 'Just now' }, ...studies]);
    setNewStudy({ title: '', status: 'Draft', category: 'Digital Banking' });
    setIsModalOpen(false);
  };

  const deleteStudy = (id) => {
    setStudies(studies.filter(s => s.id !== id));
  };

  return (
    <div className="space-y-6 relative">
      {/* Modal Overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/90 backdrop-blur-md">
          <div className="bg-surface border border-border w-full max-w-lg rounded-3xl shadow-2xl p-10 transform scale-100 transition-all">
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center space-x-3">
                 <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
                    <FileText className="w-5 h-5 transition-transform" />
                 </div>
                 <h3 className="text-2xl font-bold text-white tracking-tight">New Case Study</h3>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-gray-500 hover:text-white hover:bg-white/5 rounded-full transition-all">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <form onSubmit={handleAddStudy} className="space-y-6">
              <div>
                <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-3">Project Title</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Revolutionizing Open Banking"
                  className="w-full bg-background border border-border rounded-xl px-5 py-4 text-white outline-none focus:border-primary/50 transition-all font-medium"
                  value={newStudy.title}
                  onChange={(e) => setNewStudy({...newStudy, title: e.target.value})}
                />
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div>
                   <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-3">Category</label>
                   <select 
                    className="w-full bg-background border border-border rounded-xl px-5 py-4 text-white outline-none focus:border-primary/50 transition-all appearance-none cursor-pointer"
                    value={newStudy.category}
                    onChange={(e) => setNewStudy({...newStudy, category: e.target.value})}
                  >
                    <option>Digital Banking</option>
                    <option>Payments</option>
                    <option>AI/ML Solutions</option>
                    <option>Security & KYC</option>
                   </select>
                </div>
                <div>
                   <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-3">Initial Status</label>
                   <select 
                    className="w-full bg-background border border-border rounded-xl px-5 py-4 text-white outline-none focus:border-primary/50 transition-all appearance-none cursor-pointer"
                    value={newStudy.status}
                    onChange={(e) => setNewStudy({...newStudy, status: e.target.value})}
                  >
                    <option>Draft</option>
                    <option>Published</option>
                    <option>Archived</option>
                   </select>
                </div>
              </div>

              <div className="pt-8">
                <button type="submit" className="w-full py-5 bg-primary text-white rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] shadow-2xl shadow-primary/30 hover:bg-primary-hover hover:scale-[1.02] active:scale-95 transition-all">
                  Create Case Study
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Top Header & Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="relative w-full md:w-96 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-primary transition-colors" />
          <input 
            type="text"
            placeholder="Search case studies..."
            className="w-full bg-surface border border-border rounded-xl pl-12 pr-4 py-3 text-sm outline-none focus:border-primary/40 text-white transition-all shadow-sm"
          />
        </div>
        <div className="flex items-center space-x-3 w-full sm:w-auto">
          <button className="flex items-center justify-center px-6 py-3 border border-border bg-surface text-gray-400 font-bold text-xs uppercase tracking-widest rounded-xl hover:text-white hover:border-white/20 transition-all flex-1 sm:flex-none">
            <Filter className="w-4 h-4 mr-2" /> Filter
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center justify-center px-6 py-3 bg-primary text-white rounded-xl hover:bg-primary-hover shadow-lg shadow-primary/20 transition-all font-bold text-xs uppercase tracking-widest flex-1 sm:flex-none"
          >
            <Plus className="w-4 h-4 mr-2" /> New Case Study
          </button>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-surface border border-border rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-background/60 backdrop-blur-md text-gray-500 border-b border-border">
              <tr>
                <th className="px-8 py-5 font-bold uppercase tracking-widest text-[10px]">Project Title</th>
                <th className="px-8 py-5 font-bold uppercase tracking-widest text-[10px]">Category</th>
                <th className="px-8 py-5 font-bold uppercase tracking-widest text-[10px] text-center">Status</th>
                <th className="px-8 py-5 font-bold uppercase tracking-widest text-[10px] text-center">Views</th>
                <th className="px-8 py-5 font-bold uppercase tracking-widest text-[10px]">Modified</th>
                <th className="px-8 py-5 font-bold uppercase tracking-widest text-[10px] text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {studies.map((item) => (
                <tr key={item.id} className="hover:bg-white/[0.01] transition-colors group">
                  <td className="px-8 py-5 font-bold text-white group-hover:text-primary transition-colors">{item.title}</td>
                  <td className="px-8 py-5">
                    <span className="text-gray-400 font-medium text-xs border-l-2 border-primary/30 pl-3">{item.category}</span>
                  </td>
                  <td className="px-8 py-5 text-center">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                      item.status === 'Published' ? 'bg-green-500/10 text-green-400 border-green-500/20' : 
                      item.status === 'Draft' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' : 
                      'bg-gray-500/10 text-gray-400 border-gray-500/20'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-center text-gray-300 font-mono text-xs">{item.views}</td>
                  <td className="px-8 py-5 text-gray-500 text-xs font-semibold">{item.date}</td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex justify-end items-center space-x-2 opacity-30 group-hover:opacity-100 transition-opacity">
                       <button className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-all"><Edit2 className="w-4 h-4" /></button>
                       <button 
                        onClick={() => deleteStudy(item.id)}
                        className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all"
                       >
                         <Trash2 className="w-4 h-4" />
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
