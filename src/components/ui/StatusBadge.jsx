import { Tag } from 'primereact/tag';
import { statusLabel } from '../../utils/formatters';

const severityMap = {
  PENDING: 'warning',
  IN_PROGRESS: 'info',
  COMPLETED: 'success',
};

export const StatusBadge = ({ status }) => (
  <Tag severity={severityMap[status]} value={statusLabel(status)} />
);
