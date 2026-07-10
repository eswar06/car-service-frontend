import { useState } from 'react';
import { Button } from 'primereact/button';
import { InputNumber } from 'primereact/inputnumber';
import { InputText } from 'primereact/inputtext';
import { FormField } from '../../components/forms/FormField';
import { useToast } from '../../contexts/ToastContext';
import { getApiErrorMessage } from '../../hooks/useApiError';
import { customerService } from '../../services/customerService';

const initialValues = {
  registrationNumber: '',
  make: '',
  model: '',
  year: new Date().getFullYear(),
};

export const VehicleForm = ({ onSaved }) => {
  const { showToast } = useToast();
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const updateValue = (field, value) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: '' }));
  };

  const validate = () => {
    const nextErrors = {};

    if (!values.registrationNumber) nextErrors.registrationNumber = 'Registration number is required.';
    if (!values.make) nextErrors.make = 'Make is required.';
    if (!values.model) nextErrors.model = 'Model is required.';
    if (!values.year) nextErrors.year = 'Year is required.';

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
      await customerService.createVehicle(values);
      setValues(initialValues);
      await onSaved?.();
      showToast({ severity: 'success', summary: 'Vehicle registered', detail: 'Vehicle was added.' });
    } catch (error) {
      showToast({ severity: 'error', summary: 'Could not register vehicle', detail: getApiErrorMessage(error) });
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="grid gap-4 rounded border border-slate-200 bg-white p-4 lg:grid-cols-4" onSubmit={handleSubmit}>
      <FormField
        label="Registration Number"
        htmlFor="registrationNumber"
        helperText="Use the number printed on the vehicle plate."
        error={errors.registrationNumber}
      >
        <InputText
          id="registrationNumber"
          value={values.registrationNumber}
          onChange={(event) => updateValue('registrationNumber', event.target.value)}
          placeholder="AP39AB1234"
          className="w-full"
        />
      </FormField>
      <FormField label="Make" htmlFor="make" helperText="Brand or manufacturer name." error={errors.make}>
        <InputText
          id="make"
          value={values.make}
          onChange={(event) => updateValue('make', event.target.value)}
          placeholder="Toyota"
          className="w-full"
        />
      </FormField>
      <FormField label="Model" htmlFor="model" helperText="Vehicle model name." error={errors.model}>
        <InputText
          id="model"
          value={values.model}
          onChange={(event) => updateValue('model', event.target.value)}
          placeholder="Camry"
          className="w-full"
        />
      </FormField>
      <FormField label="Year" htmlFor="year" helperText="Manufacturing year of the vehicle." error={errors.year}>
        <InputNumber
          id="year"
          value={values.year}
          onValueChange={(event) => updateValue('year', event.value)}
          useGrouping={false}
          placeholder="2022"
          className="w-full"
          inputClassName="w-full"
        />
      </FormField>
      <Button className="w-full justify-center py-3 lg:col-span-4" type="submit" label="Register Vehicle" icon="pi pi-plus" loading={saving} />
    </form>
  );
};
