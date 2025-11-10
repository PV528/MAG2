import React from 'react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from 'recharts';
import dummyData from '../dummyData.json';

function Visualization() {
    // Extract stress entries
    const stressData = dummyData.stressEntries.map((entry, index) => ({
        ...entry,
        date: entry.date,
        level: entry.level,
        description: entry.description,
    }));
     // Extract biometric data
        const biometricData = dummyData.biometricData.map(entry => ({
            ...entry,
                date: entry.date,
                heartRate: entry.heartRate,
                 hrv: entry.hrv,
                spo2: entry.spo2,
                steps: entry.steps
        }));

  return (
    <div className="visualization">
      <h2>Vizualizacija Podatkov</h2>
        <h3>Raven stresa skozi čas</h3>
          <ResponsiveContainer width="95%" height={300}>
              <LineChart data={stressData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis  domain={[0, 10]}/>
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="level" stroke="#8884d8" name="Raven stresa" />
              </LineChart>
        </ResponsiveContainer>
        <h3>Biometrični podatki</h3>
        <h4>Srčni utrip</h4>
        <ResponsiveContainer width="95%" height={200}>
            <LineChart data={biometricData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="heartRate" stroke="#e74c3c" name="Srčni utrip" />
            </LineChart>
          </ResponsiveContainer>
        <h4>Variabilnost srčnega utripa</h4>
        <ResponsiveContainer width="95%" height={200}>
            <LineChart data={biometricData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="hrv" stroke="#3498db" name="Variabilnost srčnega utripa" />
            </LineChart>
          </ResponsiveContainer>
       <h4>Nasičenost krvi s kisikom</h4>
         <ResponsiveContainer width="95%" height={200}>
            <LineChart data={biometricData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
                <Line type="monotone" dataKey="spo2" stroke="#f1c40f" name="Nasičenost krvi s kisikom" />
            </LineChart>
       </ResponsiveContainer>
       <h4>Število korakov</h4>
        <ResponsiveContainer width="95%" height={200}>
            <LineChart data={biometricData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="steps" stroke="#2ecc71" name="Število korakov" />
            </LineChart>
        </ResponsiveContainer>
    </div>
  );
}

export default Visualization;