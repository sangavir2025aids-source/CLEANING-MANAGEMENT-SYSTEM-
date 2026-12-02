import { Link, useLocation } from "react-router";
import { useEffect, useState } from "react";
import API from "../components/formschema/api";

function StaffDashboard() {
const location = useLocation();
const user = location.state;

const [tasks, setTasks] = useState([]);
const [message, setMessage] = useState("Loading tasks...");

useEffect(() => {
if (!user) return;
  const getTasks = async () => {
  try {
    const response = await API.get("/api/tasks");
    if (response.data.success === true) {
    const myTasks = response.data.tasks.filter((task) => {
    const cleaner = task.assignedCleaner;
return (
  cleaner?.email?.toLowerCase() === user.email?.toLowerCase() ||
  cleaner?._id === user.id || cleaner?._id === user._id || cleaner === user.id );
  });
  setTasks(myTasks);
  setMessage(myTasks.length === 0 ? "No tasks assigned to you yet." : "");
  } else {
    setMessage(response.data.message || "Could not load tasks.");
    }
 } catch (error) {
    console.error(error.response?.data || error.message);
    setMessage("Could not connect to the backend.");
      }
    };
    getTasks();
  }, [user?.email, user?.id, user?._id]);

const updateCleanerStatus = async (taskId, cleanerStatus) => {
  try {
    const response = await API.patch( `/api/tasks/${taskId}/cleaner-status`,{ cleanerStatus });
    if (response.data.success === true) {setTasks((currentTasks) =>
    currentTasks.map((task) =>
    task._id === taskId? { ...task, cleanerStatus: response.data.task.cleanerStatus } : task)
  );
  setMessage(response.data.message);
      }
    }catch (error) {
    console.error(error.response?.data || error.message);
    setMessage(error.response?.data?.message || "Could not update task.");
    }
  };
  if (!user) {
  return (
  <main className="flex min-h-screen items-center justify-center bg-slate-100 p-6">
  <section className="rounded-xl bg-white p-8 text-center shadow">
  <p className="mb-4 text-slate-700">Please sign in to view your staff dashboard.</p>
  <Link to="/staff-login"
  className="rounded-lg bg-teal-700 px-5 py-3 font-semibold text-white"
  >Go to Staff Login</Link>
  </section>
    </main>
  );
  }
return (
  <main className="min-h-screen bg-slate-100 p-6 md:p-10">
  <section className="mx-auto max-w-3xl rounded-xl bg-white p-8 shadow">
  <p className="text-sm font-semibold uppercase text-teal-700">
  {user.role} Dashboard</p>
  <h1 className="mt-2 text-3xl font-bold text-slate-800">Welcome, {user.name}</h1>
  <p className="mt-3 text-slate-600">Email: {user.email}</p>
  <p className="mt-1 text-slate-600">Assigned floor: {user.floor}</p>
  <h2 className="mt-8 text-xl font-semibold text-slate-800">
  Your Cleaning Tasks</h2>
  {message && <p className="mt-4 text-slate-600">{message}</p>}
  <div className="mt-4 space-y-4">
  {tasks.map((task) => (
  <article key={task._id} className="rounded-lg border p-5">
  <h3 className="font-semibold text-slate-800">{task.restroom}</h3>
  <p className="mt-2 text-slate-600">Floor: {task.floor}</p>
  <p className="mt-1 text-slate-600">Instructions: {task.instructions}</p>
  <p className="mt-1 text-slate-600">Cleaning status: {task.cleanerStatus}</p>
  <p className="mt-1 text-slate-600">Supervisor status: {task.supervisorStatus}</p>
  {user.role === "Cleaner" && (
  <div className="mt-4 flex flex-wrap gap-3">
  <button onClick={() =>updateCleanerStatus(task._id, "Completed")}
 className="rounded-lg bg-emerald-700 px-4 py-2 font-semibold text-white">Completed</button>
  <button onClick={() => updateCleanerStatus(task._id, "Not Completed") }
  className="rounded-lg bg-rose-700 px-4 py-2 font-semibold text-white">Not Completed</button>
  </div>
  )}
  </article>
  ))}
    </div>
  </section>
</main>
  );
}

export default StaffDashboard;