import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { FormField } from '../../components/forms/FormField';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import { getApiErrorMessage } from '../../hooks/useApiError';

export const LoginPage = () => {
  const { login, isAuthenticated, user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [values, setValues] = useState({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  if (isAuthenticated && user) {
    return <Navigate to={user.role === 'CUSTOMER' ? '/customer' : '/mechanic'} replace />;
  }

  const updateValue = (field, value) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: '' }));
  };

  const validate = () => {
    const nextErrors = {};

    if (!values.email) {
      nextErrors.email = 'Email is required.';
    }

    if (!values.password) {
      nextErrors.password = 'Password is required.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const onSubmit = async (event) => {
    event.preventDefault();

    if (!validate()) {
      return;
    }

    setServerError(null);
    setSubmitting(true);

    try {
      const loggedInUser = await login(values);
      showToast({ severity: 'success', summary: 'Welcome back', detail: 'Login successful.' });
      const fallbackPath = loggedInUser.role === 'CUSTOMER' ? '/customer' : '/mechanic';
      const from = location.state?.from?.pathname;
      navigate(from ?? fallbackPath, { replace: true });
    } catch (error) {
      const message = getApiErrorMessage(error);
      setServerError(message);
      showToast({ severity: 'error', summary: 'Login failed', detail: message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="grid min-h-screen bg-slate-50 px-4 py-8 lg:grid-cols-[minmax(0,1fr)_minmax(420px,520px)] lg:px-0 lg:py-0">
      <section className="hidden bg-slate-950 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded bg-blue-500">
            <i className="pi pi-car" aria-hidden="true" />
          </span>
          <span className="text-xl font-semibold">Car Service Management</span>
        </div>
        <div className="max-w-xl">
          <h1 className="text-4xl font-semibold leading-tight">Service workflows for customers and mechanics.</h1>
          <p className="mt-4 text-slate-300">
            Sign in to manage vehicles, service requests, assigned work, and repair notes.
          </p>
        </div>
      </section>

      <section className="mx-auto flex w-full max-w-md items-center lg:max-w-none lg:bg-white lg:px-14">
        <form className="w-full rounded border border-slate-200 bg-white p-5 shadow-sm lg:border-0 lg:p-0 lg:shadow-none" onSubmit={onSubmit}>
          <div className="mb-6">
            <p className="text-sm font-medium text-blue-700">Car Service Management</p>
            <h1 className="mt-2 text-2xl font-semibold text-slate-950">Sign in</h1>
            <p className="mt-1 text-sm text-slate-600">Use your customer or mechanic account.</p>
          </div>

          <div className="space-y-4 mb-6">
            <FormField label="Email" htmlFor="email" helperText="Enter the email address provided for your account." error={errors.email}>
              <InputText
                id="email"
                className="w-full"
                type="email"
                placeholder="Enter your email"
                value={values.email}
                onChange={(event) => updateValue('email', event.target.value)}
                autoComplete="email"
              />
            </FormField>

            <FormField label="Password" htmlFor="password" helperText="Use the password assigned to your customer or mechanic login." error={errors.password}>
              <Password
                id="password"
                value={values.password}
                onChange={(event) => updateValue('password', event.target.value)}
                feedback={false}
                toggleMask
                placeholder="Enter your password"
                className="login-password block w-full"
                inputClassName="w-full py-3"
                style={{ width: '100%' }}
                inputStyle={{ width: '100%' }}
                panelClassName="hidden"
                autoComplete="current-password"
              />
            </FormField>
          </div>

          {serverError ? <p className="mt-4 rounded bg-red-50 p-3 text-sm text-red-700">{serverError}</p> : null}

          <Button className="login-submit-button mt-12 w-full justify-center py-3" type="submit" label="Sign in" icon="pi pi-sign-in" loading={submitting} />
        </form>
      </section>
    </main>
  );
};
