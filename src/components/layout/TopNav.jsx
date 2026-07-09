import { Button } from 'primereact/button';
import { useAuth } from '../../contexts/AuthContext';

export const TopNav = ({ onMenuClick }) => {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur lg:px-8">
      <div className="flex items-center justify-between gap-3">
        <Button
          icon="pi pi-bars"
          text
          rounded
          aria-label="Open navigation"
          className="lg:hidden"
          onClick={onMenuClick}
        />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-slate-950">{user?.name ?? user?.email}</p>
          <p className="text-xs text-slate-500">{user?.role}</p>
        </div>
      </div>
    </header>
  );
};
