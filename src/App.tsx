import LoginPage from './features/auth/LoginPage';
import TaskDashboard from './features/tasks/TaskDashboard';
import { useAppSelector } from './store';

const App = () => {
  const isAuthenticated = useAppSelector(state => state.auth.isAuthenticated);

  return (
    <div className="min-h-screen bg-gray-100">
  {isAuthenticated ? <TaskDashboard /> : <LoginPage />}
    </div>
  );
};

export default App;
