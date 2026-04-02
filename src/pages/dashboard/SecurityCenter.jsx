import { useState } from 'react';
import { ShieldCheck, UserPlus, Key, AlertTriangle, Monitor, LogOut } from 'lucide-react';

export default function SecurityCenter() {
  const [users] = useState([
    { id: 1, name: 'Admin User', role: 'Super Admin', mfa: true, lastLogin: '10 mins ago', status: 'Active' },
    { id: 2, name: 'Content Manager', role: 'Editor', mfa: true, lastLogin: '5 hours ago', status: 'Active' },
    { id: 3, name: 'API Intern', role: 'Viewer', mfa: false, lastLogin: '2 days ago', status: 'Locked' },
    { id: 4, name: 'System Service', role: 'API Role', mfa: false, lastLogin: '-', status: 'Active' },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Security & Access Control</h2>
          <p className="text-gray-400 text-sm mt-1">Manage roles, permissions, and security policies.</p>
        </div>
        <button className="flex items-center px-4 py-2.5 bg-primary text-white rounded-lg hover:bg-primary-hover shadow-lg shadow-primary/20 transition-all">
          <UserPlus className="w-4 h-4 mr-2" /> Invite User
        </button>
      </div>

      {/* Security Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface border border-border rounded-xl p-6 flex flex-col">
          <div className="flex items-center justify-between mb-4">
             <h3 className="text-gray-400 font-medium">MFA Adoption</h3>
             <ShieldCheck className="w-5 h-5 text-green-400" />
          </div>
          <div className="text-3xl font-bold text-white">85%</div>
          <div className="mt-2 bg-background rounded-full h-2 w-full overflow-hidden">
             <div className="bg-green-400 h-full w-[85%]"></div>
          </div>
        </div>
        
        <div className="bg-surface border border-border rounded-xl p-6 flex flex-col">
          <div className="flex items-center justify-between mb-4">
             <h3 className="text-gray-400 font-medium">Active Sessions</h3>
             <Monitor className="w-5 h-5 text-primary" />
          </div>
          <div className="text-3xl font-bold text-white">12</div>
          <button className="mt-auto text-sm text-red-400 hover:text-red-300 transition-colors flex items-center font-semibold pt-2">
            <LogOut className="w-4 h-4 mr-1" /> Terminate All Other Sessions
          </button>
        </div>

        <div className="bg-surface border border-red-500/20 bg-red-500/5 rounded-xl p-6 flex flex-col">
          <div className="flex items-center justify-between mb-4">
             <h3 className="text-red-400 font-medium">Security Alerts</h3>
             <AlertTriangle className="w-5 h-5 text-red-500" />
          </div>
          <div className="text-3xl font-bold text-white">2</div>
          <p className="text-sm text-gray-400 mt-2">Failed login attempts on API Intern account.</p>
        </div>
      </div>

      {/* RBAC Users Table */}
      <div className="bg-surface border border-border rounded-xl overflow-hidden mt-8">
        <div className="p-6 border-b border-border flex justify-between items-center">
          <h3 className="text-lg font-bold text-white">Users & Roles</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-background/50 text-gray-400 border-b border-border">
              <tr>
                <th className="px-6 py-4 font-semibold">User</th>
                <th className="px-6 py-4 font-semibold">Role</th>
                <th className="px-6 py-4 font-semibold">MFA Status</th>
                <th className="px-6 py-4 font-semibold">Last Login</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                        {user.name.charAt(0)}
                      </div>
                      <div className="font-medium text-white">{user.name}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-md text-xs font-semibold ${
                      user.role === 'Super Admin' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 
                      user.role === 'Editor' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' : 
                      'bg-gray-500/10 text-gray-400 border border-gray-500/20'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                     {user.mfa ? (
                       <span className="flex items-center text-green-400 text-xs font-semibold"><ShieldCheck className="w-3 h-3 mr-1"/> Enabled</span>
                     ) : (
                       <span className="flex items-center text-yellow-400 text-xs font-semibold"><AlertTriangle className="w-3 h-3 mr-1"/> Disabled</span>
                     )}
                  </td>
                  <td className="px-6 py-4 text-gray-400">
                    {user.lastLogin}
                  </td>
                  <td className="px-6 py-4 text-right space-x-3">
                     <button className="text-gray-400 hover:text-white transition-colors text-xs font-medium uppercase tracking-wider">
                       Edit Role
                     </button>
                     <button className="text-gray-400 hover:text-white transition-colors text-xs font-medium uppercase tracking-wider">
                       Reset Password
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
