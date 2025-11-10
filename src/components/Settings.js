import React, { useState } from 'react';
import './Settings.css';

function Settings() {
  const [reminderTime, setReminderTime] = useState('12:00');
  const [theme, setTheme] = useState('light');

  const handleTimeChange = (e) => {
    setReminderTime(e.target.value);
  };
  const handleThemeChange = (e) => {
    setTheme(e.target.value);
    // You can implement theme logic here
    document.body.classList.toggle('dark-theme', e.target.value === 'dark');
  };

  return (
    <div className="settings">
      <h2>Nastavitve</h2>
      <div className="setting-item">
        <label>
          Čas opomnika:
          <input
            type="time"
            value={reminderTime}
            onChange={handleTimeChange}
          />
        </label>
      </div>
      <div className="setting-item">
        <label>
           Tema:
           <select value={theme} onChange={handleThemeChange}>
               <option value="light">Svetla</option>
               <option value="dark">Temna</option>
           </select>
       </label>
      </div>
    </div>
  );
}

export default Settings;