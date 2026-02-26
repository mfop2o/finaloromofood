//cutributeButton.tsx
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ContributeButton() {
  const navigate = useNavigate();
  const { state } = useAuth();

  const handleClick = () => {
    if (state.isAuthenticated) {
      navigate('/contribute');
    } else {
      // Pass where we want to go after login
      navigate('/login', { state: { from: '/contribute' } });
    }
  };

  return (
    <button onClick={handleClick} className="btn btn-primary">
      Contribute
    </button>
  );
}