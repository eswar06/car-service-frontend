import { useState } from 'react';
import { Dropdown } from 'primereact/dropdown';
import { useToast } from '../../contexts/ToastContext';
import { getApiErrorMessage } from '../../hooks/useApiError';
import { mechanicService } from '../../services/mechanicService';

const statusOptions = [
  { label: 'In Progress', value: 'IN_PROGRESS' },
  { label: 'Completed', value: 'COMPLETED' },
];

export const StatusUpdateControl = ({ request, onChanged }) => {
  const { showToast } = useToast();
  const [saving, setSaving] = useState(false);

  const updateStatus = async (status) => {
    setSaving(true);

    try {
      await mechanicService.updateStatus(request.id, { status });
      await onChanged?.();
      showToast({ severity: 'success', summary: 'Status updated', detail: 'Service request status changed.' });
    } catch (error) {
      showToast({ severity: 'error', summary: 'Could not update status', detail: getApiErrorMessage(error) });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dropdown
      value={request.status === 'PENDING' ? null : request.status}
      options={statusOptions}
      onChange={(event) => updateStatus(event.value)}
      placeholder="Update status"
      className="w-full min-w-48"
      loading={saving}
    />
  );
};
