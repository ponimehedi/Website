import { useState } from 'react';
import { Plus, Search, Edit2, Trash2, Star, CheckCircle, XCircle, MoreVertical } from 'lucide-react';

export default function TeamManager() {
  const [role] = useState('Super Admin'); // Mock RBAC role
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

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Team Management</h2>
          <p className="text-gray-400 text-sm mt-1">Manage your team profiles and leadership highlights.</p>
        </div>
        <button className="flex items-center px-4 py-2.5 bg-primary text-white rounded-lg hover:bg-primary-hover shadow-lg shadow-primary/20 transition-all">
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
          <select className="bg-surface border border-border text-gray-300 text-sm rounded-lg focus:ring-primary focus:border-primary block p-2.5">
            <option>All Status</option>
            <option>Published</option>
            <option>Draft</option>
          </select>
          <button className="px-4 py-2 bg-surface border border-border text-gray-300 rounded-lg hover:text-white transition-colors text-sm font-medium">
            Reorder List
          </button>
        </div>
      </div>

      {/* Members Table */}
      <div className="bg-surface border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-background/50 text-gray-400 border-b border-border">
              <tr>
                <th className="px-6 py-4 font-semibold uppercase tracking-wider text-[11px]">Member</th>
                <th className="px-6 py-4 font-semibold uppercase tracking-wider text-[11px]">Role</th>
                <th className="px-6 py-4 font-semibold uppercase tracking-wider text-[11px]">Featured</th>
                <th className="px-6 py-4 font-semibold uppercase tracking-wider text-[11px]">Status</th>
                <th className="px-6 py-4 font-semibold uppercase tracking-wider text-[11px]">Last Modified</th>
                <th className="px-6 py-4 font-semibold uppercase tracking-wider text-[11px] text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {members.map((member) => (
                <tr key={member.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                        {member.name.charAt(0)}
                      </div>
                      <div className="font-medium text-white">{member.name}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-300">{member.role}</td>
                  <td className="px-6 py-4">
                    <button 
                      onClick={() => toggleFeatured(member.id)}
                      className={`transition-colors ${member.featured ? 'text-yellow-400 font-bold' : 'text-gray-600 hover:text-gray-400'}`}
                    >
                      <Star className={`w-5 h-5 ${member.featured ? 'fill-current' : ''}`} />
                    </button>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      member.status === 'Published' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-gray-500/10 text-gray-400 border border-gray-500/20'
                    }`}>
                      {member.status === 'Published' ? <CheckCircle className="w-3 h-3 mr-1" /> : <XCircle className="w-3 h-3 mr-1" />}
                      {member.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-400 text-xs">{member.lastModified}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end items-center space-x-2">
                       <button className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-all"><Edit2 className="w-4 h-4" /></button>
                       <button 
                        onClick={() => deleteMember(member.id)}
                        className={`p-2 rounded-lg transition-all ${role === 'Super Admin' ? 'text-red-400 hover:text-red-300 hover:bg-red-500/10' : 'text-gray-700 cursor-not-allowed'}`}
                       >
                         <Trash2 className="w-4 h-4" />
                       </button>
                       <button className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-all"><MoreVertical className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* RBAC Message */}
      <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg flex items-center space-x-3">
        <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
        <p className="text-sm text-gray-400">
          Logged in as <span className="text-white font-bold">{role}</span>. You have permissions to modify all team data.
        </p>
      </div>
    </div>
  );
}
