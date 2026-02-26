//loginPage.tsx
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { dispatch } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Smart redirect: If coming from contribute → go there, else → go home
  const redirectTo = location.state?.from || '/';

  const handleLogin = () => {
    dispatch({ type: 'LOGIN' });
    navigate(redirectTo);
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-xl mb-4">Login</h1>
      <button onClick={handleLogin} className="btn btn-success">
        Login
      </button>
    </div>
  );
}