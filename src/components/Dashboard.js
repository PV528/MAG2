import React from 'react';

function Dashboard({ stressEntries }) {
    if (!stressEntries || stressEntries.length === 0) {
        return <p>Ni še nobenih vnosov stresa.</p>;
    }
    return (
        <div>
            <h2>Nadzorna plošča</h2>
            <table>
                <thead>
                <tr>
                    <th>Datum</th>
                    <th>Raven</th>
                    <th>Opis</th>
                    <th>Kategorija</th>
                    <th>Razpoloženje</th>
                    <th>Čas dneva</th>
                    <th>Lokacija</th>
                    <th>Sprožilci</th>
                </tr>
                </thead>
                <tbody>
                {stressEntries.map((entry, index) => (
                    <tr key={index}>
                        <td>{entry.date}</td>
                        <td>{entry.level}</td>
                        <td>{entry.description}</td>
                        <td>{entry.category}</td>
                        <td>{entry.mood}</td>
                        <td>{entry.timeOfDay}</td>
                        <td>{entry.location}</td>
                         <td>{entry.triggers}</td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}

export default Dashboard;