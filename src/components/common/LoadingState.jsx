import { ProgressSpinner } from 'primereact/progressspinner';

export const LoadingState = ({ label = 'Loading' }) => (
  <div className="flex min-h-40 flex-col items-center justify-center gap-3 rounded border border-slate-200 bg-white p-6 text-slate-600">
    <ProgressSpinner style={{ width: '40px', height: '40px' }} />
    <span className="text-sm font-medium">{label}</span>
  </div>
);
