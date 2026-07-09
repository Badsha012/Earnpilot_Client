import { Navigate, Route, Routes } from 'react-router-dom';
import MainLayout from './components/MainLayout.jsx';
import DashboardLayout from './components/DashboardLayout.jsx';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import WorkerHome from './pages/dashboard/WorkerHome.jsx';
import BuyerHome from './pages/dashboard/BuyerHome.jsx';
import AdminHome from './pages/dashboard/AdminHome.jsx';
import Tasks from './pages/dashboard/Tasks.jsx';
import TaskDetails from './pages/dashboard/TaskDetails.jsx';
import AddTask from './pages/dashboard/AddTask.jsx';
import MyTasks from './pages/dashboard/MyTasks.jsx';
import MySubmissions from './pages/dashboard/MySubmissions.jsx';
import Withdrawals from './pages/dashboard/Withdrawals.jsx';
import PurchaseCoin from './pages/dashboard/PurchaseCoin.jsx';
import PaymentHistory from './pages/dashboard/PaymentHistory.jsx';
import ManageUsers from './pages/dashboard/ManageUsers.jsx';
import ManageTasks from './pages/dashboard/ManageTasks.jsx';
import { useAuth } from './state/AuthContext.jsx';

function PrivateRoute({ children, roles }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="loader">Loading your workspace...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/dashboard" replace />;
  return children;
}

function DashboardHome() {
  const { user } = useAuth();
  if (user?.role === 'Buyer') return <BuyerHome />;
  if (user?.role === 'Admin') return <AdminHome />;
  return <WorkerHome />;
}

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>
      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <DashboardLayout />
          </PrivateRoute>
        }
      >
        <Route index element={<DashboardHome />} />
        <Route path="worker-home" element={<PrivateRoute roles={['Worker']}><WorkerHome /></PrivateRoute>} />
        <Route path="buyer-home" element={<PrivateRoute roles={['Buyer']}><BuyerHome /></PrivateRoute>} />
        <Route path="admin-home" element={<PrivateRoute roles={['Admin']}><AdminHome /></PrivateRoute>} />
        <Route path="tasks" element={<PrivateRoute roles={['Worker']}><Tasks /></PrivateRoute>} />
        <Route path="tasks/:id" element={<PrivateRoute roles={['Worker']}><TaskDetails /></PrivateRoute>} />
        <Route path="add-task" element={<PrivateRoute roles={['Buyer']}><AddTask /></PrivateRoute>} />
        <Route path="my-tasks" element={<PrivateRoute roles={['Buyer']}><MyTasks /></PrivateRoute>} />
        <Route path="my-submissions" element={<PrivateRoute roles={['Worker']}><MySubmissions /></PrivateRoute>} />
        <Route path="withdrawals" element={<PrivateRoute roles={['Worker', 'Admin']}><Withdrawals /></PrivateRoute>} />
        <Route path="purchase-coin" element={<PrivateRoute roles={['Buyer']}><PurchaseCoin /></PrivateRoute>} />
        <Route path="payment-history" element={<PrivateRoute roles={['Buyer']}><PaymentHistory /></PrivateRoute>} />
        <Route path="manage-users" element={<PrivateRoute roles={['Admin']}><ManageUsers /></PrivateRoute>} />
        <Route path="manage-tasks" element={<PrivateRoute roles={['Admin']}><ManageTasks /></PrivateRoute>} />
      </Route>
    </Routes>
  );
}
