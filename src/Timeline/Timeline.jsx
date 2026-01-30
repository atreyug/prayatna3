import React from 'react'
import './Timeline.css'

const Timeline = () => {
  const timelineEvents = [
    {
      date: "January 12, 2026",
      time: "10:00 AM",
      title: "Registration Opens",
      description: "Team registration and problem statement release"
    },
    {
      date: "February 10, 2026",
      time: "6:00 PM",
      title: "Registration Closes",
      description: "Last chance to register your team"
    },
    {
      date: "February 10, 2026",
      time: "9:00 AM",
      title: "Last day to submit PPT",
      description: "Follow the template provided and submit before the time"
    },
    {
      date: "February 25, 2026",
      time: "12:00 PM",
      title: "1st Round Result Declaration",
      description: "Checkout the results via Mail or Unstop Page"
    },
    {
      date: "March 16, 2026",
      time: "6:00 PM",
      title: "Hackathon Begins",
      description: "Opening Ceremony and then Coding begins"
    }
  ]

  return (
    <div className="timeline-container" id="timeline">
      <div className="timeline-header">
        <h2>Prayatna 3.0 Timeline</h2>
        <p>Your journey to innovation starts here</p>
      </div>
      
      <div className="timeline">
        {timelineEvents.map((event, index) => (
          <div key={index} className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}>
            <div className="timeline-content">
              <div className="timeline-date">
                <span className="date">{event.date}</span><br></br><br></br>
              </div>
              <div className="timeline-info">
                <h3>{event.title}</h3>
                <p>{event.description}</p>
              </div>
            </div>
            <div className="timeline-dot"></div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Timeline