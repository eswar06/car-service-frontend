import { Button } from 'primereact/button';

export const ErrorState = ({
  title = 'Unable to load data',
  message = 'Please try again.',
  onRetry,
}) => (
  <div className="rounded border border-red-200 bg-red-50 p-5 text-red-900">
    <div className="flex items-start gap-3">
      <i className="pi pi-exclamation-triangle mt-1" aria-hidden="true" />
      <div className="min-w-0 flex-1">
        <h3 className="font-semibold">{title}</h3>
        <p className="mt-1 text-sm">{message}</p>
        {onRetry ? (
          <Button
            className="mt-4"
            severity="danger"
            outlined
            label="Retry"
            icon="pi pi-refresh"
            onClick={onRetry}
          />
        ) : null}
      </div>
    </div>
  </div>
);
