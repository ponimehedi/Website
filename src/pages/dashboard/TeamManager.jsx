import { useState } from 'react';
import { Plus, Search, Edit2, Trash2, Star, CheckCircle, XCircle, MoreVertical, X } from 'lucide-react';

export default function TeamManager() {
  const [role] = useState('Super Admin'); // Mock RBAC role
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newMember, setNewMember] = useState({ name: '', role: '', status: 'Published', featured: false });
  const [members, setMembers] = useState([
    { id: 1, name: 'Alexander Vaughn', role: 'CEO', featured: true, status: 'Published', lastModified: '2 days ago' },
    { id: 2, name: 'Sarah Chen', role: 'CTO', featured: true, status: 'Published', lastModified: '5 days ago' },
    { id: 3, name: 'Marcus Thorne', role: 'Senior Product Manager', featured: false, status: 'Draft', lastModified: '1 hour ago' },
    { id: 4, name: 'Elena Rodriguez', role: 'Lead Backend Engineer', featured: false, status: 'Published', lastModified: '1 week ago' },
  ]);

  const toggleFeatured = (id) => {
    setMembers(members.map(m => m.id === id ? { ...m, featured: !m.featured } : m));
  };

  const deleteMember = (id) => {
    if (role !== 'Super Admin') {
      alert('Access Denied: Only Super Admins can delete members.');
      return;
    }
    setMembers(members.filter(m => m.id !== id));
  };

  const handleAddMember = (e) => {
    e.preventDefault();
    if (!newMember.name || !newMember.role) return;
    
    const id = members.length + 1;
    setMembers([...members, { ...newMember, id, lastModified: 'Just now' }]);
    setNewMember({ name: '', role: '', status: 'Published', featured: false });
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 relative">
      {/* Modal Overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
          <div className="bg-surface border border-border w-full max-w-md rounded-2xl shadow-2xl p-8 transform transition-all scale-100 opacity-100">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-white">Add New Member</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-500 hover:text-white transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>
            <form onSubmit={handleAddMember} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Full Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. John Doe"
                  className="w-full bg-background border border-border rounded-xl px-4 py-3 text-white outline-none focus:border-primary transition-colors"
                  value={newMember.name}
                  onChange={(e) => setNewMember({...newMember, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Role/Title</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Lead Developer"
                  className="w-full bg-background border border-border rounded-xl px-4 py-3 text-white outline-none focus:border-primary transition-colors"
                  value={newMember.role}
                  onChange={(e) => setNewMember({...newMember, role: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div>
                   <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Status</label>
                   <select 
                    className="w-full bg-background border border-border rounded-xl px-4 py-3 text-white outline-none focus:border-primary transition-colors"
                    value={newMember.status}
                    onChange={(e) => setNewMember({...newMember, status: e.target.value})}
                  >
                    <option>Published</option>
                    <option>Draft</option>
                   </select>
                </div>
                <div className="flex items-end pb-3 pl-2">
                   <label className="flex items-center space-x-3 cursor-pointer group">
                      <div className={`w-5 h-5 rounded border border-border flex items-center justify-center transition-colors ${newMember.featured ? 'bg-primary border-primary' : 'bg-background'}`}>
                         {newMember.featured && <CheckCircle className="w-3 h-3 text-white" />}
                      </div>
                      <input 
                        type="checkbox" 
                        className="hidden"
                        checked={newMember.featured}
                        onChange={(e) => setNewMember({...newMember, featured: e.target.checked})}
                      />
                      <span className="text-sm text-gray-400 group-hover:text-white transition-colors">Featured Leader</span>
                   </label>
                </div>
              </div>
              <div className="pt-6">
                <button type="submit" className="w-full py-4 bg-primary text-white rounded-xl font-bold shadow-lg shadow-primary/20 hover:bg-primary-hover transition-all uppercase tracking-widest text-xs">
                  Create Member Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white uppercase tracking-tight">Team Management</h2>
          <p className="text-gray-400 text-sm mt-1">Manage your team profiles and leadership highlights.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center px-6 py-3 bg-primary text-white rounded-xl hover:bg-primary-hover shadow-lg shadow-primary/20 transition-all font-bold text-xs uppercase tracking-widest"
        >
          <Plus className="w-4 h-4 mr-2" /> Add Team Member
        </button>
      </div>

      {/* Control Bar */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-gray-500" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-border rounded-lg bg-surface text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary sm:text-sm"
            placeholder="Search by name or role..."
          />
        </div>
        <div className="flex gap-2">
          <select className="bg-surface border border-border text-gray-300 text-sm rounded-lg focus:ring-primary focus:border-primary block p-2.5 outline-none">
            <option>All Status</option>
            <option>Published</option>
            <option>Draft</option>
          </select>
          <button className="px-4 py-2 bg-surface border border-border text-gray-400 rounded-lg hover:text-white hover:border-white/20 transition-all text-sm font-medium uppercase tracking-tighter">
            Reorder List
          </button>
        </div>
      </div>

      {/* Members Table */}
      <div className="bg-surface border border-border rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-background/80 backdrop-blur-md text-gray-500 border-b border-border">
              <tr>
                <th className="px-8 py-5 font-bold uppercase tracking-widest text-[10px]">Member</th>
                <th className="px-8 py-5 font-bold uppercase tracking-widest text-[10px]">Role</th>
                <th className="px-8 py-5 font-bold uppercase tracking-widest text-[10px] text-center">Featured</th>
                <th className="px-8 py-5 font-bold uppercase tracking-widest text-[10px]">Status</th>
                <th className="px-8 py-5 font-bold uppercase tracking-widest text-[10px]">Last Modified</th>
                <th className="px-8 py-5 font-bold uppercase tracking-widest text-[10px] text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {members.map((member) => (
                <tr key={member.id} className="hover:bg-white/[0.01] transition-colors group">
                  <td className="px-8 py-5">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-black text-xs">
                        {member.name.charAt(0)}
                      </div>
                      <div className="font-bold text-white group-hover:text-primary transition-colors">{member.name}</div>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-gray-400 font-medium">{member.role}</td>
                  <td className="px-8 py-5 text-center">
                    <button 
                      onClick={() => toggleFeatured(member.id)}
                      className={`transition-all transform hover:scale-110 ${member.featured ? 'text-yellow-400' : 'text-gray-700 hover:text-gray-500'}`}
                    >
                      <Star className={`w-5 h-5 ${member.featured ? 'fill-current' : ''}`} />
                    </button>
                  </td>
                  <td className="px-8 py-5">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                      member.status === 'Published' ? 'bg-green-500/10 text-green-400 border-green-500/20' : 'bg-gray-500/10 text-gray-400 border-gray-500/20'
                    }`}>
                      <div className={`w-1.5 h-1.5 rounded-full mr-2 ${member.status === 'Published' ? 'bg-green-400' : 'bg-gray-400'}`} />
                      {member.status}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-gray-500 text-xs font-medium">{member.lastModified}</td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex justify-end items-center space-x-2 opacity-40 group-hover:opacity-100 transition-opacity">
                       <button className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-all"><Edit2 className="w-4 h-4" /></button>
                       <button 
                        onClick={() => deleteMember(member.id)}
                        className={`p-2 rounded-lg transition-all ${role === 'Super Admin' ? 'text-red-400 hover:text-red-300 hover:bg-red-500/10' : 'text-gray-800 cursor-not-allowed'}`}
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

      {/* RBAC Message */}
      <div className="p-4 bg-primary/5 border border-primary/20 rounded-2xl flex items-center space-x-4">
        <div className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse shadow-[0_0_10px_rgba(26,86,219,0.5)]" />
        <p className="text-sm text-gray-400 font-medium">
          Logged in as <span className="text-white font-black uppercase tracking-widest">{role}</span>. Elevated privileges active.
        </p>
      </div>
    </div>
  );
}
