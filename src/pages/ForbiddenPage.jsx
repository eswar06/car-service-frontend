import { Link } from 'react-router-dom';

export const ForbiddenPage = () => (
  <div className="rounded border border-slate-200 bg-white p-6">
    <p className="text-sm font-medium text-red-700">403 Forbidden</p>
    <h1 className="mt-2 text-2xl font-semibold text-slate-950">You cannot access this page.</h1>
    <Link className="mt-4 inline-flex min-h-11 items-center text-blue-700" to="/">
      Return home
    </Link>
  </div>
);
