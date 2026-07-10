import { useCallback, useState } from 'react';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { InputTextarea } from 'primereact/inputtextarea';
import { EmptyState } from '../../components/common/EmptyState';
import { ErrorState } from '../../components/common/ErrorState';
import { LoadingState } from '../../components/common/LoadingState';
import { FormField } from '../../components/forms/FormField';
import { useToast } from '../../contexts/ToastContext';
import { getApiErrorMessage } from '../../hooks/useApiError';
import { useAsyncData } from '../../hooks/useAsyncData';
import { mechanicService } from '../../services/mechanicService';
import { formatDate } from '../../utils/formatters';

export const MechanicNotesDialog = ({ serviceRequestId, onHide }) => {
  const { showToast } = useToast();
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const loadNotes = useCallback(() => {
    return mechanicService.getRepairNotes(serviceRequestId);
  }, [serviceRequestId]);
  const notes = useAsyncData(loadNotes, { enabled: Boolean(serviceRequestId) });

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!note.trim()) {
      setError('Repair note is required.');
      return;
    }

    setSaving(true);

    try {
      await mechanicService.createRepairNote({
        serviceRequestId,
        note,
      });
      setNote('');
      setError('');
      await notes.refetch();
      showToast({ severity: 'success', summary: 'Note added', detail: 'Repair note was saved.' });
    } catch (err) {
      showToast({ severity: 'error', summary: 'Could not add note', detail: getApiErrorMessage(err) });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog
      header="Repair Notes"
      visible={Boolean(serviceRequestId)}
      onHide={onHide}
      modal
      className="w-full sm:w-[42rem]"
      draggable={false}
    >
      <form className="mb-5 grid gap-3 rounded border border-slate-200 bg-slate-50 p-3" onSubmit={handleSubmit}>
        <FormField
          label="Add Repair Note"
          htmlFor="note"
          helperText="This note will be visible to the customer as a progress update."
          error={error}
        >
          <InputTextarea
            id="note"
            value={note}
            onChange={(event) => {
              setNote(event.target.value);
              setError('');
            }}
            className="w-full"
            placeholder="You can add the repair notes here for the customer to see the progress."
            rows={3}
            autoResize
          />
        </FormField>
        <Button className="w-full justify-center py-3 sm:w-auto" type="submit" label="Add Note" icon="pi pi-plus" loading={saving} />
      </form>

      {notes.loading ? <LoadingState label="Loading notes" /> : null}
      {notes.error ? <ErrorState message={getApiErrorMessage(notes.error)} onRetry={notes.refetch} /> : null}
      {!notes.loading && !notes.error && !notes.data.length ? (
        <div>
          <h3 className="mb-3 text-base font-semibold text-slate-950">Previous Notes</h3>
          <EmptyState title="No notes yet" message="Add a repair note to document progress for this service request." />
        </div>
      ) : null}
      {!notes.loading && !notes.error && notes.data.length ? (
        <section>
          <h3 className="mb-3 text-base font-semibold text-slate-950">Previous Notes</h3>
          <div className="space-y-3">
            {notes.data.map((repairNote) => (
              <article key={repairNote.id} className="rounded border border-slate-200 p-3">
                <p className="text-sm text-slate-800">{repairNote.note}</p>
                {repairNote.createdAt ? <p className="mt-2 text-xs text-slate-500">{formatDate(repairNote.createdAt)}</p> : null}
              </article>
            ))}
          </div>
        </section>
      ) : null}
    </Dialog>
  );
};
