import { useState } from 'react'
import { useNavigate } from 'react-router'

function StaffLogin() {
  const navigate = useNavigate()  
  const [formdata, setFormdata] = useState({
    email: '',
    password: '',
    
  })
  function handlechange(event) {
    setFormdata({
      ...formdata,
      [event.target.name]: event.target.value,
    })
  }

  function formsubmit(event) {
  event.preventDefault()

  const users = JSON.parse(localStorage.getItem('staffUsers') || '[]')
  const matchedUser = users.find(
    (user) =>
      user.email.toLowerCase() === formdata.email.trim().toLowerCase() &&
      user.password === formdata.password
  )
  if (!matchedUser) {
    alert('Invalid email or password. Ask the Admin to check your account.')
    return
  }
  alert(`Welcome, ${matchedUser.name}!`)
  navigate('/staff-dashboard', {
    state: {
      name: matchedUser.name,
      email: matchedUser.email,
      role: matchedUser.role,
      floor: matchedUser.floor,
    },
  })
}
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-teal-100 to-emerald-200 px-4 font-sans">
    <section className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
    <div className="mb-7 text-center">
    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-teal-100 text-2xl"></div>
    <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">
    Cleaning Management System</p>
    <h1 className="mt-3 text-3xl font-bold text-slate-800">
    Staff Login</h1>
    <p className="mt-2 text-sm text-slate-500">
    Sign in to view your assigned work</p> </div>

    <form onSubmit={formsubmit} className="space-y-5">
    <label htmlFor="email"
    className="mb-2 block text-sm font-medium text-slate-700" >Email address</label>
    <input id="email" type="email" name="email" placeholder="Enter your email" value={formdata.email} onChange={handlechange} required
    className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100" />  
    <label htmlFor="password"
    className="mb-2 block text-sm font-medium text-slate-700"> Password</label>
    <input id="password" type="password" name="password" placeholder="Enter your password" value={formdata.password} onChange={handlechange} required
    className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100" />
    <button type="submit"
    className="w-full rounded-lg bg-teal-700 px-4 py-3 font-semibold text-white transition hover:bg-teal-800" > Sign In</button>
    </form>
    <p className="mt-6 text-center text-xs text-slate-500">
    Staff accounts are provided by the Admin.</p>
      </section>
    </main>
  )
}

export default StaffLogin