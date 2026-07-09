import { ErrorState } from '../../components/common/ErrorState';
import { LoadingState } from '../../components/common/LoadingState';
import { PageHeader } from '../../components/common/PageHeader';
import { useAsyncData } from '../../hooks/useAsyncData';
import { customerService } from '../../services/customerService';
import { ServiceRequestForm } from './ServiceRequestForm';
import { ServiceRequestList } from './ServiceRequestList';
import { VehicleForm } from './VehicleForm';
import { VehicleList } from './VehicleList';

export const CustomerDashboard = () => {
  const vehicles = useAsyncData(customerService.getVehicles);
  const requests = useAsyncData(customerService.getServiceRequests);

  return (
    <div>
      <PageHeader title="Customer Dashboard" description="Manage vehicles, raise service requests, and review repair notes." />
      <div className="grid gap-5">
        <section>
          <h2 className="mb-3 text-lg font-semibold text-slate-950">Register Vehicle</h2>
          <VehicleForm onSaved={vehicles.refetch} />
        </section>
        <section>
          <h2 className="mb-3 text-lg font-semibold text-slate-950">My Vehicles</h2>
          {vehicles.loading ? <LoadingState label="Loading vehicles" /> : null}
          {vehicles.error ? <ErrorState onRetry={vehicles.refetch} /> : null}
          {!vehicles.loading && !vehicles.error ? <VehicleList vehicles={vehicles.data} /> : null}
        </section>
        <section>
          <h2 className="mb-3 text-lg font-semibold text-slate-950">Raise Service Request</h2>
          {!vehicles.loading && !vehicles.error ? <ServiceRequestForm vehicles={vehicles.data} onSaved={requests.refetch} /> : null}
        </section>
        <section>
          <h2 className="mb-3 text-lg font-semibold text-slate-950">My Service Requests</h2>
          {requests.loading ? <LoadingState label="Loading service requests" /> : null}
          {requests.error ? <ErrorState onRetry={requests.refetch} /> : null}
          {!requests.loading && !requests.error ? <ServiceRequestList requests={requests.data} /> : null}
        </section>
      </div>
    </div>
  );
};
