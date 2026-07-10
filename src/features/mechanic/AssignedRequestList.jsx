import { useState } from 'react';
import { Button } from 'primereact/button';
import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import { EmptyState } from '../../components/common/EmptyState';
import { CardGrid } from '../../components/ui/CardGrid';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { formatDate } from '../../utils/formatters';
import { MechanicNotesDialog } from './MechanicNotesDialog';
import { StatusUpdateControl } from './StatusUpdateControl';

export const AssignedRequestList = ({ requests, onChanged }) => {
  const [selectedRequestId, setSelectedRequestId] = useState(null);

  if (!requests.length) {
    return <EmptyState title="No assigned requests" message="Assigned service requests will appear here." />;
  }

  const notesButton = (request) => (
    <Button
      label="Notes"
      icon="pi pi-comments"
      size="small"
      outlined
      onClick={() => setSelectedRequestId(request.id)}
    />
  );

  const customerName = (request) => request.customer?.name ?? '-';
  const make = (request) => request.vehicle?.make ?? '-';
  const model = (request) => request.vehicle?.model ?? '-';

  return (
    <>
      <div className="hidden lg:block">
        <DataTable value={requests} dataKey="id" stripedRows tableStyle={{ minWidth: '70rem' }}>
          <Column header="Customer Name" body={customerName} />
          <Column header="Make" body={make} />
          <Column header="Model" body={model} />
          <Column field="description" header="Description" body={(row) => row.description ?? '-'} />
          <Column field="status" header="Status" body={(row) => <StatusBadge status={row.status} />} />
          <Column field="createdAt" header="Created Date" body={(row) => formatDate(row.createdAt)} />
          <Column header="Update Status" body={(row) => <StatusUpdateControl request={row} onChanged={onChanged} />} />
          <Column header="Notes" body={notesButton} />
        </DataTable>
      </div>
      <div className="lg:hidden">
        <CardGrid>
          {requests.map((request) => (
            <article key={request.id} className="rounded border border-slate-200 bg-white p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate font-semibold text-slate-950">{customerName(request)}</p>
                  <p className="mt-1 text-sm text-slate-600">
                    {make(request)} {model(request)}
                  </p>
                </div>
                <StatusBadge status={request.status} />
              </div>
              <p className="mt-3 text-sm text-slate-700">{request.description ?? '-'}</p>
              <dl className="mt-4 grid gap-2 text-sm">
                <div className="flex justify-between gap-3">
                  <dt className="text-slate-500">Make</dt>
                  <dd className="text-right text-slate-800">{make(request)}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-slate-500">Model</dt>
                  <dd className="text-right text-slate-800">{model(request)}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-slate-500">Created</dt>
                  <dd className="text-right text-slate-800">{formatDate(request.createdAt)}</dd>
                </div>
              </dl>
              <div className="mt-4 grid gap-3">
                <StatusUpdateControl request={request} onChanged={onChanged} />
                <Button
                  className="w-full"
                  label="View Notes"
                  icon="pi pi-comments"
                  outlined
                  onClick={() => setSelectedRequestId(request.id)}
                />
              </div>
            </article>
          ))}
        </CardGrid>
      </div>
      <MechanicNotesDialog serviceRequestId={selectedRequestId} onHide={() => setSelectedRequestId(null)} />
    </>
  );
};
