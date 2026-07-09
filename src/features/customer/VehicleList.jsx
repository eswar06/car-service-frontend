import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { EmptyState } from '../../components/common/EmptyState';
import { CardGrid } from '../../components/ui/CardGrid';

export const VehicleList = ({ vehicles }) => {
  if (!vehicles.length) {
    return <EmptyState title="No vehicles yet" message="Register a vehicle to start creating service requests." />;
  }

  return (
    <>
      <div className="hidden lg:block">
        <DataTable value={vehicles} dataKey="id" stripedRows tableStyle={{ minWidth: '48rem' }}>
          <Column field="registrationNumber" header="Registration Number" />
          <Column field="make" header="Make" />
          <Column field="model" header="Model" />
          <Column field="year" header="Year" />
        </DataTable>
      </div>
      <div className="lg:hidden">
        <CardGrid>
          {vehicles.map((vehicle) => (
            <article key={vehicle.id} className="rounded border border-slate-200 bg-white p-4">
              <p className="font-semibold text-slate-950">{vehicle.registrationNumber}</p>
              <p className="mt-1 text-sm text-slate-600">
                {vehicle.make} {vehicle.model}
              </p>
              <p className="mt-3 text-sm text-slate-500">{vehicle.year}</p>
            </article>
          ))}
        </CardGrid>
      </div>
    </>
  );
};
