import { ErrorState } from '../../components/common/ErrorState';
import { LoadingState } from '../../components/common/LoadingState';
import { PageHeader } from '../../components/common/PageHeader';
import { useAsyncData } from '../../hooks/useAsyncData';
import { mechanicService } from '../../services/mechanicService';
import { AssignedRequestList } from './AssignedRequestList';

export const MechanicDashboard = () => {
  const assignedRequests = useAsyncData(mechanicService.getAssignedRequests);

  return (
    <div>
      <PageHeader title="Mechanic Dashboard" description="Review assigned service requests, update progress, and document repair notes." />
      {assignedRequests.loading ? <LoadingState label="Loading assigned requests" /> : null}
      {assignedRequests.error ? <ErrorState onRetry={assignedRequests.refetch} /> : null}
      {!assignedRequests.loading && !assignedRequests.error ? (
        <AssignedRequestList requests={assignedRequests.data} onChanged={assignedRequests.refetch} />
      ) : null}
    </div>
  );
};
