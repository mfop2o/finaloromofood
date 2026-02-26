// App.tsx or Header.tsx (or any common parent component)
import React, { useState } from 'react';
import ContributorModal from '../components/ContributorModal';
import Login from './Login';

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showContributor, setShowContributor] = useState(false);

  const handleContributeClick = () => {
    if (isLoggedIn) {
      setShowContributor(true);
    } else {
      setShowLogin(true);
    }
  };

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setShowLogin(false);
    setShowContributor(true);
  };

  return (
    <div>
      <button 
        onClick={handleContributeClick}
        className="bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700 transition-colors"
      >
        Contribute
      </button>

      <Login 
        isOpen={showLogin} 
        onClose={() => setShowLogin(false)} 
        onLoginSuccess={handleLoginSuccess as () => void} 
      />

      <ContributorModal 
        isOpen={showContributor} 
        onClose={() => setShowContributor(false)} 
      />
    </div>
  );
};

export default App;
