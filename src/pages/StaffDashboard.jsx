import { Link, useLocation } from 'react-router'
function StaffDashboard() {
const location = useLocation()
const user = location.state
if (!user) {
return (
<main className="flex min-h-screen items-center justify-center bg-slate-100 p-6">
<section className="rounded-xl bg-white p-8 text-center shadow">
<p className="mb-4 text-slate-700">
Please sign in to view your staff dashboard.</p>
<Link to="/staff-login"
className="rounded-lg bg-teal-700 px-5 py-3 font-semibold text-white"
> Go to Staff Login</Link>
</section>
</main>
    )
  }
return (
<main className="min-h-screen bg-slate-100 p-6 md:p-10">
<section className="mx-auto max-w-3xl rounded-xl bg-white p-8 shadow">
<p className="text-sm font-semibold uppercase text-teal-700">
{user.role} Dashboard</p>
<h1 className="mt-2 text-3xl font-bold text-slate-800">
Welcome, {user.name}</h1>
<p className="mt-3 text-slate-600">Email: {user.email}</p>
<p className="mt-1 text-slate-600">Assigned floor: {user.floor}</p>
<p className="mt-6 rounded-lg bg-teal-50 p-4 text-teal-900">
Your {user.role.toLowerCase()} work will appear here.</p>
</section>
</main>
  )
}

export default StaffDashboard