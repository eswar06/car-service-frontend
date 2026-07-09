import { Button } from 'primereact/button';

export const EmptyState = ({ title, message, actionLabel, onAction }) => (
  <div className="rounded border border-dashed border-slate-300 bg-white p-6 text-center">
    <i className="pi pi-inbox text-3xl text-slate-400" aria-hidden="true" />
    <h3 className="mt-3 text-base font-semibold text-slate-900">{title}</h3>
    <p className="mx-auto mt-1 max-w-md text-sm text-slate-600">{message}</p>
    {actionLabel && onAction ? (
      <Button className="mt-4" label={actionLabel} icon="pi pi-plus" onClick={onAction} />
    ) : null}
  </div>
);
