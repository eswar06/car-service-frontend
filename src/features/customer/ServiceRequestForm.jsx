import { useState } from 'react';
import { Button } from 'primereact/button';
import { Dropdown } from 'primereact/dropdown';
import { InputTextarea } from 'primereact/inputtextarea';
import { FormField } from '../../components/forms/FormField';
import { useToast } from '../../contexts/ToastContext';
import { getApiErrorMessage } from '../../hooks/useApiError';
import { customerService } from '../../services/customerService';

export const ServiceRequestForm = ({ vehicles, onSaved }) => {
  const { showToast } = useToast();
  const [values, setValues] = useState({ vehicleId: '', description: '' });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const updateValue = (field, value) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: '' }));
  };

  const validate = () => {
    const nextErrors = {};

    if (!values.vehicleId) nextErrors.vehicleId = 'Vehicle is required.';
    if (!values.description) nextErrors.description = 'Description is required.';

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validate()) {
      return;
    }

    setSaving(true);

    try {
      await customerService.createServiceRequest(values);
      setValues({ vehicleId: '', description: '' });
      await onSaved?.();
      showToast({ severity: 'success', summary: 'Request created', detail: 'Service request was submitted.' });
    } catch (error) {
      showToast({ severity: 'error', summary: 'Could not create request', detail: getApiErrorMessage(error) });
    } finally {
      setSaving(false);
    }
  };

  const vehicleOptions = vehicles.map((vehicle) => ({
    label: `${vehicle.registrationNumber} - ${vehicle.make} ${vehicle.model}`,
    value: vehicle.id,
  }));

  return (
    <form className="grid gap-4 rounded border border-slate-200 bg-white p-4" onSubmit={handleSubmit}>
      <FormField label="Vehicle" htmlFor="vehicleId" helperText="Choose the vehicle that needs service." error={errors.vehicleId}>
        <Dropdown
          id="vehicleId"
          value={values.vehicleId}
          options={vehicleOptions}
          onChange={(event) => updateValue('vehicleId', event.value)}
          placeholder={vehicles.length ? 'Select a registered vehicle' : 'Register a vehicle first'}
          className="w-full"
          disabled={!vehicles.length}
        />
      </FormField>
      <FormField
        label="Description"
        htmlFor="description"
        helperText="Briefly describe the issue or service needed so the mechanic has context."
        error={errors.description}
      >
        <InputTextarea
          id="description"
          value={values.description}
          onChange={(event) => updateValue('description', event.target.value)}
          placeholder="Example: Oil change and brake inspection"
          className="w-full"
          rows={4}
          autoResize
        />
      </FormField>
      <Button className="w-full justify-center py-3" type="submit" label="Raise Service Request" icon="pi pi-send" loading={saving} disabled={!vehicles.length} />
    </form>
  );
};
