import React, { useState, useEffect } from 'react';
import './BreathingExercises.css';

function BreathingExercises() {
  const [exercise, setExercise] = useState('4-7-8');
  const [inhale, setInhale] = useState(0);
    const [hold, setHold] = useState(0);
    const [exhale, setExhale] = useState(0);
    const [instruction, setInstruction] = useState("");

    useEffect(() => {
        if (exercise === '4-7-8') {
            setInhale(4);
            setHold(7);
            setExhale(8);
            setInstruction("Globoko vdihni skozi nos za 4 sekunde, zadrži zrak 7 sekund, in počasi izdihni skozi usta za 8 sekund.")
        } else if (exercise === 'box') {
            setInhale(4);
            setHold(4);
            setExhale(4);
            setInstruction("Globoko vdihni skozi nos za 4 sekunde, zadrži zrak 4 sekunde, izdihni skozi usta 4 sekunde, zadrži zrak 4 sekunde in ponovi cikel.")
        }
    }, [exercise]);
    const handleExerciseChange = (e) => {
        setExercise(e.target.value);
    };
    const [progress, setProgress] = useState(0);
    const [currentPhase, setCurrentPhase] = useState('ready');
    const [timer, setTimer] = useState(null);

    useEffect(() => {
        if (currentPhase === 'inhale' || currentPhase === 'hold' || currentPhase === 'exhale') {
            const phaseDuration = (currentPhase === 'inhale') ? inhale : (currentPhase === 'hold' ? hold : exhale);
            setTimer(
              setTimeout(() => {
                    if (currentPhase === 'inhale') {
                        setCurrentPhase('hold');
                        setProgress(0);
                    } else if (currentPhase === 'hold') {
                        setCurrentPhase('exhale');
                        setProgress(0);
                    } else if (currentPhase === 'exhale' && exercise === '4-7-8') {
                        setCurrentPhase('ready');
                        setProgress(0);
                        clearInterval(timer);
                    } else if(currentPhase === 'exhale' && exercise === 'box') {
                        setCurrentPhase('hold2')
                        setProgress(0)
                    } else if(currentPhase === 'hold2' ) {
                        setCurrentPhase('inhale')
                        setProgress(0)
                    }


              }, phaseDuration * 1000)
            );

              const interval = setInterval(() => {
                setProgress((prevProgress) => {
                    let newProgress = prevProgress + 1;
                      if(newProgress > phaseDuration) {
                        clearInterval(interval)
                        return phaseDuration;
                      }
                      return newProgress;
                    });
                }, 1000); // Update every second

           return () => clearInterval(interval);
        }
    }, [currentPhase, inhale, hold, exhale, timer, exercise]);


      const startExercise = () => {
           setCurrentPhase('inhale');
           setProgress(0);
       };
    const handleCancel = () => {
      setCurrentPhase('ready');
      setProgress(0);
        clearInterval(timer);

    };



  return (
    <div className="breathing-exercises">
        <h2>Vaje za dihanje</h2>
        <div className="exercises-select">
        <label>Izberi vajo:
        <select
            value={exercise}
            onChange={handleExerciseChange}
            >
            <option value="4-7-8">4-7-8 dihanje</option>
            <option value="box">Škatlasto dihanje</option>
        </select>
        </label>
        </div>
        <p>{instruction}</p>

        <div className="breathing-container">
            <div className={`breathing-circle ${currentPhase}`}>
                <div className="progress-bar" style={{width: `${(progress / (currentPhase === 'inhale' ? inhale : (currentPhase === 'hold' ? hold : exhale) )) * 100}%`}}>

                </div>
                <p className="phase-text">
                 {currentPhase === 'inhale' ? `Vdihni (${inhale})` :
                         currentPhase === 'hold' ? `Zadrži (${hold})` :
                             currentPhase === 'exhale' ? `Izdihni (${exhale})` :
                                 currentPhase === 'hold2' ? `Zadrži (${hold})` : 'Pripravljen'}
                 </p>
            </div>
            {currentPhase === 'ready' ?
                <button className="start-button" onClick={startExercise}>Začni vajo</button> :
                <button className="start-button" onClick={handleCancel}>Prekini vajo</button>
            }
      </div>
    </div>
  );
}

export default BreathingExercises;