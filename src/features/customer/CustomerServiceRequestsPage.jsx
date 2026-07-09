import { ErrorState } from '../../components/common/ErrorState';
import { LoadingState } from '../../components/common/LoadingState';
import { PageHeader } from '../../components/common/PageHeader';
import { useAsyncData } from '../../hooks/useAsyncData';
import { customerService } from '../../services/customerService';
import { ServiceRequestForm } from './ServiceRequestForm';
import { ServiceRequestList } from './ServiceRequestList';

export const CustomerServiceRequestsPage = () => {
  const vehicles = useAsyncData(customerService.getVehicles);
  const requests = useAsyncData(customerService.getServiceRequests);

  return (
    <div>
      <PageHeader title="Service Requests" description="Create service requests and review repair notes." />
      <div className="grid gap-5">
        {vehicles.loading ? <LoadingState label="Loading vehicles" /> : null}
        {vehicles.error ? <ErrorState onRetry={vehicles.refetch} /> : null}
        {!vehicles.loading && !vehicles.error ? <ServiceRequestForm vehicles={vehicles.data} onSaved={requests.refetch} /> : null}
        {requests.loading ? <LoadingState label="Loading service requests" /> : null}
        {requests.error ? <ErrorState onRetry={requests.refetch} /> : null}
        {!requests.loading && !requests.error ? <ServiceRequestList requests={requests.data} /> : null}
      </div>
    </div>
  );
};
