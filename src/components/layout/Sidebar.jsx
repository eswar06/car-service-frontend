import { NavLink } from 'react-router-dom';
import { Button } from 'primereact/button';
import { navItems } from './navigation';
import { useAuth } from '../../contexts/AuthContext';

export const Sidebar = () => {
  const { user, logout } = useAuth();
  const links = navItems.filter((item) => user && item.roles.includes(user.role));

  return (
    <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-slate-200 bg-white px-4 py-5 lg:flex lg:flex-col">
      <div className="mb-8 flex items-center gap-3 px-2">
        <span className="grid h-11 w-11 place-items-center rounded bg-blue-600 text-white">
          <i className="pi pi-car" aria-hidden="true" />
        </span>
        <div>
          <p className="text-base font-semibold text-slate-950">Car Service</p>
          <p className="text-xs text-slate-500">Management</p>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-1">
        {links.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/customer' || item.path === '/mechanic'}
            className={({ isActive }) =>
              [
                'flex min-h-11 items-center gap-3 rounded px-3 text-sm font-medium transition',
                isActive
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-slate-650 hover:bg-slate-100 hover:text-slate-950',
              ].join(' ')
            }
          >
            <i className={item.icon} aria-hidden="true" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <Button label="Logout" icon="pi pi-sign-out" severity="secondary" outlined onClick={logout} />
    </aside>
  );
};
