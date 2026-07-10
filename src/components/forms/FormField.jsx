export const FormField = ({ label, htmlFor, helperText, error, children }) => (
  <label className="block" htmlFor={htmlFor}>
    <span className="mb-2 block text-sm font-medium text-slate-800">{label}</span>
    {children}
    {helperText && !error ? <span className="mt-1 block text-xs leading-5 text-slate-500">{helperText}</span> : null}
    {error ? <span className="mt-1 block text-sm text-red-600">{error}</span> : null}
  </label>
);
