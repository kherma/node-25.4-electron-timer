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

const App = () => {
  const [status, setStatus] = useState('off');
  const [time, setTime] = useState(0);
  const [timer, setTimer] = useState(null);
  const statusRef = useRef(status);

  const formattedTime = useMemo(() => formatTime(time), [time]);

  useEffect(() => {
    statusRef.current = status;
  }, [status]);

  const startTimer = () => {
    setTime(1200);
    setStatus('work');

    const interval = setInterval(() => {
      setTime((prevTime) => {
        const newTime = prevTime - 1;

        if (newTime === 0) {
          playBell();
          if (statusRef.current === 'work') {
            setStatus('rest');
            return 20;
          } else if (statusRef.current === 'rest') {
            setStatus('work');
            return 1200;
          }
        }

        return newTime;
      });
    }, 1000);

    setTimer(interval);
  };

  const stopTimer = () => {
    clearInterval(timer);
    setTime(0);
    setStatus('off');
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
