import React, { useState } from 'react';

function StressInput({ onFormSubmit }) {
    const [level, setLevel] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('');
    const [mood, setMood] = useState('');
    const [timeOfDay, setTimeOfDay] = useState('');
    const [location, setLocation] = useState('');
    const [triggers, setTriggers] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        const newEntry = {
            date: new Date().toISOString().split('T')[0],
            level: parseInt(level),
            description: description,
            category: category,
            mood: mood,
            timeOfDay: timeOfDay,
            location: location,
            triggers: triggers,
        };
        onFormSubmit(newEntry);
        setLevel('');
        setDescription('');
        setCategory('');
        setMood('');
        setTimeOfDay('');
        setLocation('');
        setTriggers('');
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Vnos Stresa</h2>
            <label>
                Raven stresa (1-10):
                <input
                    type="number"
                    min="1"
                    max="10"
                    value={level}
                    onChange={(e) => setLevel(e.target.value)}
                    required
                />
            </label>
            <br />
            <label>
                Opis trenutnega počutja:
                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
            </label>
            <br />
            <label>
                Kategorija:
                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    <option value="">Izberi kategorijo</option>
                    <option value="delo">Delo</option>
                    <option value="odnosi">Odnosi</option>
                    <option value="finance">Finance</option>
                </select>
            </label>
            <br />
            <label>
                Razpoloženje:
                <select
                    value={mood}
                    onChange={(e) => setMood(e.target.value)}
                >
                    <option value="">Izberi razpoloženje</option>
                    <option value="vesel">Vesel</option>
                    <option value="žalosten">Žalosten</option>
                    <option value="anksiozen">Anksiozen</option>
                    <option value="jezen">Jezen</option>
                </select>
            </label>
            <br />
            <label>
                Čas dneva:
                <select
                    value={timeOfDay}
                    onChange={(e) => setTimeOfDay(e.target.value)}
                >
                    <option value="">Izberi čas dneva</option>
                    <option value="jutro">Jutro</option>
                    <option value="popoldan">Popoldan</option>
                    <option value="večer">Večer</option>
                    <option value="noč">Noč</option>
                </select>
            </label>
            <br />
            <label>
                Lokacija:
                <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                />
            </label>
            <br />
            <label>
                Sprožilci stresa:
                <textarea
                    value={triggers}
                    onChange={(e) => setTriggers(e.target.value)}
                />
            </label>
            <br />
            <button type="submit">Dodaj vnos</button>
        </form>
    );
}

export default StressInput;