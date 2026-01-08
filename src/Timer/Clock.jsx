import React, { useState, useEffect } from 'react';
import './Clock.css';

export default function Clock() {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const targetDate = new Date('2026-03-12T00:00:00');

    const timer = setInterval(() => {
      const now = new Date();
      const diff = targetDate - now;

      if (diff <= 0) {
        setTime({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTime({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="container">
      <div className="card">
        <h1 className="heading">TIMER</h1>
        <p className="description">Our grand event is setting sail on the 12th, 13th, 14th of March, 2026. Mark your calendars and join us for an adventure you won't want to miss!</p>
        <div className="grid">
          <div className="box purple">
            <div className="number">{String(time.days).padStart(2, '0')}</div>
            <div className="label">Days</div>
          </div>
          <div className="box blue">
            <div className="number">{String(time.hours).padStart(2, '0')}</div>
            <div className="label">Hours</div>
          </div>
          <div className="box green">
            <div className="number">{String(time.minutes).padStart(2, '0')}</div>
            <div className="label">Minutes</div>
          </div>
          <div className="box orange">
            <div className="number">{String(time.seconds).padStart(2, '0')}</div>
            <div className="label">Seconds</div>
          </div>
        </div>
      </div>
    </div>
  );
}
