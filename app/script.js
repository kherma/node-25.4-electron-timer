import React, { useMemo, useState, useRef, useEffect } from 'react';
import { render } from 'react-dom';

const formatTime = (seconds) => {
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

const Description = () => (
  <div>
    <p>
      According to optometrists in order to save your eyes, you should follow
      the 20/20/20. It means you should to rest your eyes every 20 minutes for
      20 seconds by looking more than 20 feet away.
    </p>
    <p>
      This app will help you track your time and inform you when it's time to
      rest.
    </p>
  </div>
);

// const WORK_TIME = 20 * 60;
const WORK_TIME = 5;
const REST_TIME = 5;

const App = () => {
  const [status, setStatus] = useState('off');
  const [time, setTime] = useState(0);
  const timerRef = useRef(null);

  const formattedTime = useMemo(() => formatTime(time), [time]);

  useEffect(() => {
    if (status === 'off') return;

    timerRef.current = setInterval(() => {
      setTime((t) => {
        if (t <= 1) {
          playBell();
          if (status === 'work') {
            setStatus('rest');
            return REST_TIME;
          } else {
            setStatus('work');
            return WORK_TIME;
          }
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [status]);

  const startTimer = () => {
    setStatus('work');
    setTime(WORK_TIME);
  };

  const stopTimer = () => {
    setStatus('off');
    setTime(0);
  };

  const closeApp = () => {
    window.close();
  };

  const playBell = () => {
    const audio = new Audio('./sounds/bell.wav');
    audio.play();
  };

  return (
    <div>
      <h1>Protect your eyes</h1>

      {status === 'off' && <Description />}

      {status === 'work' && <img src='./images/work.png' />}
      {status === 'rest' && <img src='./images/rest.png' />}

      {status !== 'off' && <div className='timer'>{formattedTime}</div>}

      {status === 'off' && (
        <button className='btn' onClick={startTimer}>
          Start
        </button>
      )}
      {status !== 'off' && (
        <button className='btn' onClick={stopTimer}>
          Stop
        </button>
      )}
      <button className='btn btn-close' onClick={closeApp}>
        X
      </button>
    </div>
  );
};

render(<App />, document.querySelector('#app'));
