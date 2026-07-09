import { ErrorState } from '../../components/common/ErrorState';
import { LoadingState } from '../../components/common/LoadingState';
import { PageHeader } from '../../components/common/PageHeader';
import { useAsyncData } from '../../hooks/useAsyncData';
import { customerService } from '../../services/customerService';
import { VehicleForm } from './VehicleForm';
import { VehicleList } from './VehicleList';

export const VehiclesPage = () => {
  const vehicles = useAsyncData(customerService.getVehicles);

  return (
    <div>
      <PageHeader title="Vehicles" description="Register and view vehicles linked to your account." />
      <div className="grid gap-5">
        <VehicleForm onSaved={vehicles.refetch} />
        {vehicles.loading ? <LoadingState label="Loading vehicles" /> : null}
        {vehicles.error ? <ErrorState onRetry={vehicles.refetch} /> : null}
        {!vehicles.loading && !vehicles.error ? <VehicleList vehicles={vehicles.data} /> : null}
      </div>
    </div>
  );
};
