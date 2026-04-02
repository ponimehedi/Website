import { useState } from 'react';
import { Plus, Edit3, CheckCircle2 } from 'lucide-react';

export default function ServicesManager() {
  const [services] = useState([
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

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-white">Manage Provided Services</h2>
        <button className="flex items-center px-4 py-2.5 bg-primary text-white rounded-lg hover:bg-primary-hover shadow-lg shadow-primary/20 transition-all">
          <Plus className="w-4 h-4 mr-2" /> Add Service
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {services.map((svc) => (
          <div key={svc.id} className="bg-surface border border-border p-6 rounded-xl relative group hover:border-primary/50 transition-colors">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-bold text-white">{svc.title}</h3>
              {svc.status === 'Active' ? (
                <CheckCircle2 className="w-5 h-5 text-green-400" />
              ) : (
                <span className="text-xs font-semibold px-2 py-1 bg-yellow-500/10 text-yellow-400 rounded-full">Draft</span>
              )}
            </div>
            <p className="text-sm text-gray-400 mb-6 line-clamp-3">
              {svc.description}
            </p>
            <div className="pt-4 border-t border-border flex justify-end space-x-3">
               <button className="text-sm text-gray-400 hover:text-white transition-colors flex items-center">
                 <Edit3 className="w-4 h-4 mr-1" /> Edit
               </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
