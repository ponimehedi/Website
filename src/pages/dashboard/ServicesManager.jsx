import { useState } from 'react';
import { Plus, Edit3, CheckCircle2, X, Layout } from 'lucide-react';

export default function ServicesManager() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newService, setNewService] = useState({ title: '', status: 'Active', description: '' });
  const [services, setServices] = useState([
    {
      id: 1,
      title: 'Software Development',
      status: 'Active',
      description: 'Custom web & mobile solutions engineered for high performance, scale, and uncompromising security.',
    },
    {
      id: 2,
      title: 'Cloud & Infrastructure',
      status: 'Active',
      description: 'DevOps pipelines, AWS/Azure migration, and auto-scaling architectures to future-proof your business.',
    },
    {
      id: 3,
      title: 'Data & AI',
      status: 'Draft',
      description: 'Machine learning, predictive analytics, and automated workflows to uncover actionable insights.',
    }
  ]);

  const handleAddService = (e) => {
    e.preventDefault();
    if (!newService.title || !newService.description) return;
    const id = services.length + 1;
    setServices([...services, { ...newService, id }]);
    setNewService({ title: '', status: 'Active', description: '' });
    setIsModalOpen(false);
  };

  const deleteService = (id) => {
    setServices(services.filter(s => s.id !== id));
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
                    <Layout className="w-5 h-5" />
                 </div>
                 <h3 className="text-2xl font-bold text-white tracking-tight">New Service</h3>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)} 
                className="p-2 text-gray-500 hover:text-white hover:bg-white/5 rounded-full transition-all"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <form onSubmit={handleAddService} className="space-y-6">
              <div>
                <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-3">Service Title</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Blockchain Integration"
                  className="w-full bg-background border border-border rounded-xl px-5 py-4 text-white outline-none focus:border-primary/50 transition-all font-medium"
                  value={newService.title}
                  onChange={(e) => setNewService({...newService, title: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-3">Description</label>
                <textarea 
                  required
                  rows={3}
                  placeholder="Briefly describe the business value..."
                  className="w-full bg-background border border-border rounded-xl px-5 py-4 text-white outline-none focus:border-primary/50 transition-all font-medium resize-none"
                  value={newService.description}
                  onChange={(e) => setNewService({...newService, description: e.target.value})}
                />
              </div>
              <div>
                 <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-3">Initial Status</label>
                 <select 
                  className="w-full bg-background border border-border rounded-xl px-5 py-4 text-white outline-none focus:border-primary/50 transition-all appearance-none cursor-pointer font-bold"
                  value={newService.status}
                  onChange={(e) => setNewService({...newService, status: e.target.value})}
                >
                  <option>Active</option>
                  <option>Draft</option>
                 </select>
              </div>

              <div className="pt-8">
                <button type="submit" className="w-full py-5 bg-primary text-white rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] shadow-2xl shadow-primary/30 hover:bg-primary-hover transition-all">
                  Publish Service
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white uppercase tracking-tight">Provided Services</h2>
          <p className="text-gray-400 text-sm mt-1">Configure the core expertise areas shown on the portfolio.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center px-6 py-3 bg-primary text-white rounded-xl hover:bg-primary-hover shadow-lg shadow-primary/20 transition-all font-bold text-xs uppercase tracking-widest"
        >
          <Plus className="w-4 h-4 mr-2" /> Add Service
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((svc) => (
          <div key={svc.id} className="bg-surface border border-border p-8 rounded-2xl relative group hover:border-primary/40 transition-colors shadow-sm">
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-lg font-bold text-white group-hover:text-primary transition-colors">{svc.title}</h3>
              {svc.status === 'Active' ? (
                <CheckCircle2 className="w-6 h-6 text-green-400" />
              ) : (
                <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 bg-yellow-500/10 text-yellow-500 rounded-full border border-yellow-500/20">Draft</span>
              )}
            </div>
            <p className="text-sm text-gray-400 mb-8 leading-relaxed line-clamp-3">
              {svc.description}
            </p>
            <div className="pt-6 border-t border-border/50 flex justify-end space-x-4 opacity-40 group-hover:opacity-100 transition-opacity">
               <button className="text-xs font-bold text-gray-500 hover:text-white transition-colors flex items-center uppercase tracking-widest">
                 <Edit3 className="w-3 h-3 mr-2" /> Edit
               </button>
               <button 
                onClick={() => deleteService(svc.id)}
                className="text-xs font-bold text-gray-500 hover:text-red-400 transition-colors flex items-center uppercase tracking-widest"
              >
                 Delete
               </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
