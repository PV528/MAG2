import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import StressInput from './components/StressInput';
import BreathingExercises from './components/BreathingExercises';
import Visualization from './components/Visualization';
import Settings from './components/Settings';
import './App.css';
import dummyData from './dummyData.json';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stressEntries, setStressEntries] = useState(dummyData.stressEntries);
  
    const addStressEntry = (newEntry) => {
      setStressEntries([...stressEntries, newEntry]);
      console.log("simulirano shranjevanje v dummyData.json", [...stressEntries, newEntry]) // simulacija
  };


  const renderTab = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard stressEntries={stressEntries}/>;
      case 'input':
        return <StressInput onFormSubmit={handleFormSubmit} />;
      case 'exercises':
        return <BreathingExercises />;
      case 'visualization':
        return <Visualization />;
      case 'settings':
          return <Settings />;
      default:
        return <Dashboard stressEntries={stressEntries}/>;
    }
  };
    const handleFormSubmit = (newEntry) => {
        addStressEntry(newEntry);
      setActiveTab('dashboard');
    };

  return (
    <div className="app">
      <nav>
        <button onClick={() => setActiveTab('dashboard')}>Dashboard</button>
        <button onClick={() => setActiveTab('input')}>Vnos stresa</button>
        <button onClick={() => setActiveTab('exercises')}>Vaje</button>
        <button onClick={() => setActiveTab('visualization')}>Vizualizacija</button>
        <button onClick={() => setActiveTab('settings')}>Nastavitve</button>
      </nav>
      <div className="content">
        {renderTab()}
      </div>
    </div>
  );
}

export default App;