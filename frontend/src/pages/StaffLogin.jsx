import { useState } from 'react'
import { useNavigate } from 'react-router'
import API from '../components/formschema/api'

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

  async function formsubmit(event) {
    event.preventDefault()
    try {
      const response = await API.post('/api/users/login', {
        email: formdata.email.trim(),
        password: formdata.password,
      })
      if (response.data.success) {
        const user = response.data.data
        if (user.role !== 'Cleaner') {
          alert('Please use a Cleaner account.')
          return
        }
        alert(`Welcome, ${user.name}!`)
        navigate('/staff-dashboard', {
          state: user,
        })
      } else {
        alert(response.data.message || 'Login failed')
      }
    } catch (error) {
      alert(
        error.response?.data?.message ||
        'Could not connect to the backend. Check that the backend server is running.'
      )
    }
  }
  return (
  <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-teal-100 to-emerald-200 px-4 font-sans">
  <section className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
  <div className="mb-7 text-center">
  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-teal-100 text-2xl"></div>
  <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">
  CLEANING MANAGEMENT SYSTEM</p>
  <h1 className="mt-3 text-3xl font-bold text-slate-800">
  Staff Login</h1>
  <p className="mt-2 text-sm text-slate-500">
  Sign in to view your assigned work</p></div>
  <form onSubmit={formsubmit} className="space-y-5">
  <div><label
  htmlFor="email"
  className="mb-2 block text-sm font-medium text-slate-700"
  >Email address</label>
  <input  id="email" type="email" name="email" placeholder="Enter your email" value={formdata.email} onChange={handlechange} required className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"/></div>
  <div><label htmlFor="password"
  className="mb-2 block text-sm font-medium text-slate-700"
  >Password</label>
  <input id="password" type="password" name="password" placeholder="Enter your password" value={formdata.password} onChange={handlechange} required
  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100" /></div>

          <button
            type="submit"
            className="w-full rounded-lg bg-teal-700 px-4 py-3 font-semibold text-white transition hover:bg-teal-800"
          >
            Sign In
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-slate-500">
          Sign in with the email and password you registered.
        </p>
      </section>
    </main>
  )
}

export default StaffLogin