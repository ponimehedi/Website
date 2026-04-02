import { useState } from 'react';
import { Search, Plus, Filter, MoreHorizontal, Edit2, Trash2 } from 'lucide-react';

export default function CaseStudyManager() {
  const [studies] = useState([
    { id: 1, title: 'GlobalPay Inc.', status: 'Published', views: '1,240', date: 'Apr 10, 2026' },
    { id: 2, title: 'NextGen Wealth', status: 'Draft', views: '-', date: 'Apr 12, 2026' },
    { id: 3, title: 'SecureBank KYC Pipeline', status: 'Published', views: '342', date: 'Mar 28, 2026' },
    { id: 4, title: 'Nexus Trading Platform', status: 'Archived', views: '8,421', date: 'Jan 15, 2026' },
  ]);

  return (
    <div className="space-y-6">
      {/* Top Header & Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input 
            type="text"
            placeholder="Search case studies..."
            className="w-full bg-background border border-border rounded-lg pl-10 pr-4 py-2.5 text-sm outline-none focus:border-primary/50 text-white"
          />
        </div>
        <div className="flex items-center space-x-3 w-full sm:w-auto">
          <button className="flex items-center justify-center px-4 py-2.5 border border-border bg-surface text-gray-300 rounded-lg hover:bg-background transition-colors flex-1 sm:flex-none">
            <Filter className="w-4 h-4 mr-2" /> Filter
          </button>
          <button className="flex items-center justify-center px-4 py-2.5 bg-primary text-white rounded-lg hover:bg-primary-hover shadow-lg shadow-primary/20 transition-all flex-1 sm:flex-none">
            <Plus className="w-4 h-4 mr-2" /> New Case Study
          </button>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-surface border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-background/50 text-gray-400 border-b border-border">
              <tr>
                <th className="px-6 py-4 font-semibold">Project Title</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold">Views</th>
                <th className="px-6 py-4 font-semibold">Last Modified</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {studies.map((item) => (
                <tr key={item.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="px-6 py-4 font-medium text-white">{item.title}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                      item.status === 'Published' ? 'bg-green-500/10 text-green-400' : 
                      item.status === 'Draft' ? 'bg-yellow-500/10 text-yellow-400' : 
                      'bg-gray-500/10 text-gray-400'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-300">{item.views}</td>
                  <td className="px-6 py-4 text-gray-400">{item.date}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-1.5 text-gray-400 hover:text-white transition-colors mr-2"><Edit2 className="w-4 h-4" /></button>
                    <button className="p-1.5 text-gray-400 hover:text-red-400 transition-colors mr-2"><Trash2 className="w-4 h-4" /></button>
                    <button className="p-1.5 text-gray-400 hover:text-white transition-colors"><MoreHorizontal className="w-4 h-4" /></button>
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
