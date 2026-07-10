import { useState } from 'react';
import { Button } from 'primereact/button';
import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import { EmptyState } from '../../components/common/EmptyState';
import { CardGrid } from '../../components/ui/CardGrid';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { formatDate } from '../../utils/formatters';
import { RepairNotesDialog } from './RepairNotesDialog';

export const ServiceRequestList = ({ requests }) => {
  const [selectedRequestId, setSelectedRequestId] = useState(null);

  if (!requests.length) {
    return <EmptyState title="No service requests" message="Raise a service request when your vehicle needs attention." />;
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

  const registrationNumber = (request) => request.vehicle?.registrationNumber ?? '-';
  const make = (request) => request.vehicle?.make ?? '-';
  const model = (request) => request.vehicle?.model ?? '-';

  return (
    <>
      <div className="hidden lg:block">
        <DataTable value={requests} dataKey="id" stripedRows tableStyle={{ minWidth: '60rem' }}>
          <Column header="Make" body={make} />
          <Column header="Model" body={model} />
          <Column header="Registration Number" body={registrationNumber} />
          <Column field="status" header="Status" body={(row) => <StatusBadge status={row.status} />} />
          <Column field="createdAt" header="Created Date" body={(row) => formatDate(row.createdAt)} />
          <Column header="Repair Notes" body={notesButton} />
        </DataTable>
      </div>
      <div className="lg:hidden">
        <CardGrid>
          {requests.map((request) => (
            <article key={request.id} className="rounded border border-slate-200 bg-white p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate font-semibold text-slate-950">
                    {make(request)} {model(request)}
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    Reg No: {registrationNumber(request)}
                  </p>
                </div>
                <StatusBadge status={request.status} />
              </div>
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
              <Button
                className="mt-4 w-full"
                label="View Notes"
                icon="pi pi-comments"
                outlined
                onClick={() => setSelectedRequestId(request.id)}
              />
            </article>
          ))}
        </CardGrid>
      </div>
      <RepairNotesDialog serviceRequestId={selectedRequestId} onHide={() => setSelectedRequestId(null)} />
    </>
  );
};
