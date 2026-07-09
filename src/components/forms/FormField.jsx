export const FormField = ({ label, htmlFor, error, children }) => (
  <label className="block" htmlFor={htmlFor}>
    <span className="mb-2 block text-sm font-medium text-slate-800">{label}</span>
    {children}
    {error ? <span className="mt-1 block text-sm text-red-600">{error}</span> : null}
  </label>
);
