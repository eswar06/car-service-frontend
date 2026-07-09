import { NavLink } from 'react-router-dom';
import { Sidebar as PrimeSidebar } from 'primereact/sidebar';
import { Button } from 'primereact/button';
import { navItems } from './navigation';
import { useAuth } from '../../contexts/AuthContext';

export const MobileDrawer = ({ visible, onHide }) => {
  const { user, logout } = useAuth();
  const links = navItems.filter((item) => user && item.roles.includes(user.role));

  const handleLogout = () => {
    onHide();
    logout();
  };

  return (
    <PrimeSidebar visible={visible} onHide={onHide} className="w-80 max-w-[85vw]" blockScroll>
      <div className="flex h-full flex-col">
        <div className="mb-6 flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded bg-blue-600 text-white">
            <i className="pi pi-car" aria-hidden="true" />
          </span>
          <div>
            <p className="font-semibold text-slate-950">Car Service</p>
            <p className="text-xs text-slate-500">Management</p>
          </div>
        </div>

        <nav className="flex flex-1 flex-col gap-1">
          {links.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onHide}
              end={item.path === '/customer' || item.path === '/mechanic'}
              className={({ isActive }) =>
                [
                  'flex min-h-11 items-center gap-3 rounded px-3 text-sm font-medium',
                  isActive ? 'bg-blue-50 text-blue-700' : 'text-slate-700',
                ].join(' ')
              }
            >
              <i className={item.icon} aria-hidden="true" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <Button label="Logout" icon="pi pi-sign-out" severity="secondary" outlined onClick={handleLogout} />
      </div>
    </PrimeSidebar>
  );
};
