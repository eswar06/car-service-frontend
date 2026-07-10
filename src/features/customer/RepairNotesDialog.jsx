import { useCallback } from 'react';
import { Dialog } from 'primereact/dialog';
import { EmptyState } from '../../components/common/EmptyState';
import { ErrorState } from '../../components/common/ErrorState';
import { LoadingState } from '../../components/common/LoadingState';
import { getApiErrorMessage } from '../../hooks/useApiError';
import { useAsyncData } from '../../hooks/useAsyncData';
import { customerService } from '../../services/customerService';
import { formatDate } from '../../utils/formatters';

export const RepairNotesDialog = ({ serviceRequestId, onHide }) => {
  const loadNotes = useCallback(() => {
    return customerService.getRepairNotes(serviceRequestId);
  }, [serviceRequestId]);
  const notes = useAsyncData(loadNotes, { enabled: Boolean(serviceRequestId) });

  return (
    <Dialog
      header="Repair Notes"
      visible={Boolean(serviceRequestId)}
      onHide={onHide}
      modal
      className="w-full sm:w-[38rem]"
      draggable={false}
    >
      {notes.loading ? <LoadingState label="Loading notes" /> : null}
      {notes.error ? <ErrorState message={getApiErrorMessage(notes.error)} onRetry={notes.refetch} /> : null}
      {!notes.loading && !notes.error && !notes.data.length ? (
        <div>
          <h3 className="mb-3 text-base font-semibold text-slate-950">Previous Notes</h3>
          <EmptyState title="No notes yet" message="Repair notes will appear here when the mechanic adds updates for this request." />
        </div>
      ) : null}
      {!notes.loading && !notes.error && notes.data.length ? (
        <section>
          <h3 className="mb-3 text-base font-semibold text-slate-950">Previous Notes</h3>
          <div className="space-y-3">
            {notes.data.map((note) => (
              <article key={note.id} className="rounded border border-slate-200 p-3">
                <p className="text-sm text-slate-800">{note.note}</p>
                {note.createdAt ? <p className="mt-2 text-xs text-slate-500">{formatDate(note.createdAt)}</p> : null}
              </article>
            ))}
          </div>
        </section>
      ) : null}
    </Dialog>
  );
};
