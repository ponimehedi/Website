import { useState } from 'react';
import { MoreVertical, Plus, Calendar, User, CheckCircle2, Clock, X, Layout } from 'lucide-react';

const initialColumns = {
  'Onboarding': [
    { id: 1, name: 'Digital Bank Platform', client: 'NeoBank', priority: 'High', date: 'Oct 12', members: 3 },
    { id: 2, name: 'AI Fraud Detection', client: 'Safeguard', priority: 'Medium', date: 'Oct 15', members: 2 },
  ],
  'In Progress': [
    { id: 3, name: 'Payment Gateway Sync', client: 'GlobalPay', priority: 'High', date: 'Sep 28', members: 4 },
    { id: 4, name: 'Cloud Migration', client: 'OldBank Inc', priority: 'Medium', date: 'Oct 05', members: 5 },
  ],
  'Review': [
    { id: 5, name: 'Mobile App Redesign', client: 'FinTrack', priority: 'Low', date: 'Sep 20', members: 2 },
  ],
  'Completed': [
    { id: 6, name: 'Crypto Wallet API', client: 'BitSwap', priority: 'High', date: 'Aug 15', members: 4 },
  ]
};

export default function Projects() {
  const [columns, setColumns] = useState(initialColumns);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeColumn, setActiveColumn] = useState('Onboarding');
  const [newProject, setNewProject] = useState({ name: '', client: '', priority: 'Medium', members: 1 });

  const handleAddProject = (e) => {
    e.preventDefault();
    if (!newProject.name || !newProject.client) return;

    const project = {
      ...newProject,
      id: Math.random(),
      date: 'Just now',
      members: parseInt(newProject.members)
    };

    setColumns({
      ...columns,
      [activeColumn]: [...columns[activeColumn], project]
    });

    setNewProject({ name: '', client: '', priority: 'Medium', members: 1 });
    setIsModalOpen(false);
  };

  const openModal = (colName = 'Onboarding') => {
    setActiveColumn(colName);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-8 pb-12 relative">
      {/* Modal Overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/90 backdrop-blur-md">
          <div className="bg-surface border border-border w-full max-w-md rounded-3xl shadow-2xl p-10 transform scale-100 transition-all">
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center space-x-3">
                 <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
                    <Layout className="w-5 h-5" />
                 </div>
                 <h3 className="text-2xl font-bold text-white tracking-tight">New Project</h3>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)} 
                className="p-2 text-gray-500 hover:text-white hover:bg-white/5 rounded-full transition-all"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <form onSubmit={handleAddProject} className="space-y-6">
              <div>
                <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-3">Project Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Core Banking Upgrade"
                  className="w-full bg-background border border-border rounded-xl px-5 py-4 text-white outline-none focus:border-primary/50 transition-all font-medium"
                  value={newProject.name}
                  onChange={(e) => setNewProject({...newProject, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-3">Client Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. MegaCorp Intl"
                  className="w-full bg-background border border-border rounded-xl px-5 py-4 text-white outline-none focus:border-primary/50 transition-all font-medium"
                  value={newProject.client}
                  onChange={(e) => setNewProject({...newProject, client: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-3">Priority</label>
                  <select 
                    className="w-full bg-background border border-border rounded-xl px-5 py-4 text-white outline-none focus:border-primary/50 transition-all appearance-none cursor-pointer font-bold"
                    value={newProject.priority}
                    onChange={(e) => setNewProject({...newProject, priority: e.target.value})}
                  >
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-3">Team Size</label>
                  <input 
                    type="number" 
                    min="1"
                    max="10"
                    className="w-full bg-background border border-border rounded-xl px-5 py-4 text-white outline-none focus:border-primary/50 transition-all font-medium"
                    value={newProject.members}
                    onChange={(e) => setNewProject({...newProject, members: e.target.value})}
                  />
                </div>
              </div>

              <div className="pt-8">
                <button type="submit" className="w-full py-5 bg-primary text-white rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] shadow-2xl shadow-primary/30 hover:bg-primary-hover transition-all">
                  Initialize Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white uppercase tracking-tight">Project Board</h2>
          <p className="text-gray-400 text-sm mt-1">Track active client engagements and delivery milestones.</p>
        </div>
        <button 
          onClick={() => openModal('Onboarding')}
          className="flex items-center px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-hover transition-all text-sm font-bold shadow-lg shadow-primary/20 uppercase tracking-widest"
        >
          <Plus className="w-4 h-4 mr-2" /> New Project
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 min-h-[600px]">
        {Object.entries(columns).map(([columnName, projects]) => (
          <div key={columnName} className="flex flex-col space-y-4">
            <div className="flex items-center justify-between px-2">
               <div className="flex items-center space-x-2">
                 <h3 className="text-xs font-black uppercase tracking-widest text-gray-400">{columnName}</h3>
                 <span className="px-2 py-0.5 rounded-full bg-white/5 border border-border text-[10px] text-gray-500 font-bold">{projects.length}</span>
               </div>
               <button className="text-gray-600 hover:text-white transition-colors"><MoreVertical className="w-4 h-4" /></button>
            </div>

            <div className="flex-1 bg-white/[0.02] border border-dashed border-border/50 rounded-2xl p-4 flex flex-col space-y-4">
               {projects.map((project) => (
                 <div key={project.id} className="bg-surface border border-border rounded-xl p-5 hover:border-primary/40 transition-colors shadow-sm group">
                    <div className="flex justify-between items-start mb-3">
                       <span className={`text-[10px] uppercase font-black px-2 py-0.5 rounded ${
                         project.priority === 'High' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 
                         project.priority === 'Medium' ? 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20' : 
                         'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                       }`}>{project.priority}</span>
                       <button className="text-gray-700 group-hover:text-white transition-colors"><MoreVertical className="w-3 h-3" /></button>
                    </div>
                    <h4 className="text-sm font-bold text-white mb-1">{project.name}</h4>
                    <p className="text-xs text-gray-400 mb-6">{project.client}</p>
                    
                    <div className="flex items-center justify-between pt-4 border-t border-border/50">
                       <div className="flex -space-x-2">
                          {[...Array(project.members)].map((_, i) => (
                            <div key={i} className="w-6 h-6 rounded-full bg-primary/20 border-2 border-surface flex items-center justify-center text-[8px] font-bold text-primary shadow-sm border-white/5">
                               U
                            </div>
                          ))}
                       </div>
                       <div className="flex items-center text-gray-500 text-[10px] font-bold uppercase tracking-tighter">
                          <Calendar className="w-3 h-3 mr-1" />
                          {project.date}
                       </div>
                    </div>
                 </div>
               ))}
               
               <button 
                onClick={() => openModal(columnName)}
                className="w-full py-3 border border-dashed border-border/30 rounded-xl text-gray-600 hover:text-primary hover:border-primary/40 transition-all text-[10px] font-black uppercase tracking-widest flex items-center justify-center group"
              >
                 <Plus className="w-3 h-3 mr-2 group-hover:scale-125 transition-transform" /> Add Card
               </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
