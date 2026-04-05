import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { 
  Home, Users, Briefcase, Layout, ShieldAlert, LogOut, Menu, X, 
  BarChart, Kanban, Activity 
} from 'lucide-react';
import logoImg from '../assets/images/logo.png';

export default function DashboardLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  
  const navItems = [
    { name: 'Overview', path: '/dashboard', icon: Home },
    { name: 'Financials', path: '/dashboard/financials', icon: BarChart },
    { name: 'Projects', path: '/dashboard/projects', icon: Kanban },
    { name: 'Case Studies', path: '/dashboard/case-studies', icon: Briefcase },
    { name: 'Team Management', path: '/dashboard/team', icon: Users },
    { name: 'Leads & CRM', path: '/dashboard/leads', icon: Users },
    { name: 'Services', path: '/dashboard/services', icon: Layout },
    { name: 'System Health', path: '/dashboard/health', icon: Activity },
    { name: 'Security Center', path: '/dashboard/security', icon: ShieldAlert },
  ];

  return (
    <div className="min-h-screen flex bg-background text-gray-100 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-surface border-r border-border flex flex-col">
        <div className="h-20 flex items-center justify-center px-6 border-b border-border">
          <img src={logoImg} alt="FinTech Point Logo" className="h-8 w-auto object-contain mr-2" />
          <span className="text-xl font-bold tracking-tight text-white">CMS</span>
        </div>
        
        <nav className="flex-1 py-6 px-4 space-y-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path || (item.path !== '/dashboard' && location.pathname.startsWith(item.path));
            const Icon = item.icon;
            
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive 
                    ? 'bg-primary/10 text-primary border border-primary/20' 
                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.name}</span>
              </Link>
            )
          })}
        </nav>
        
        <div className="p-4 border-t border-border">
          <Link to="/" className="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-400 hover:bg-white/5 hover:text-white transition-colors">
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Exit Dashboard</span>
          </Link>
        </div>
      </aside>
      
      {/* Main Canvas */}
      <main className="flex-1 flex flex-col">
        {/* Topbar */}
        <header className="h-20 border-b border-border bg-surface/50 backdrop-blur-md flex items-center px-8 justify-between">
          <h2 className="text-xl font-semibold capitalize text-white">
            {location.pathname === '/dashboard' ? 'Overview' : location.pathname.split('/').pop().replace('-', ' ')}
          </h2>
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-primary font-bold">
              A
            </div>
            <div className="hidden md:block">
              <p className="text-sm font-medium text-white">Admin User</p>
              <p className="text-xs text-gray-400">Super Admin</p>
            </div>
          </div>
        </header>
        
        {/* Content */}
        <div className="flex-1 p-8 overflow-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
