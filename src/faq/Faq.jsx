import React, { useState } from 'react';
import './Faq.css';

const faqs = [
  { id: 1, question: 'What is the team size and composition?', answer: 'Each team must consist of 4 members, including at least one female participant. Participants cannot be part of more than one team.' },
  { id: 2, question: 'What is the participation fee?', answer: 'The participation fee is 300 Rupees.' },
  { id: 3, question: 'Who can participate?', answer: 'Anyone with a passion for learning and innovation can participate in Prayatna 3.0.' },
  { id: 4, question: 'Is the onsite round mandatory and what facilities will be provided?', answer: 'Yes, participation in the onsite round is mandatory for shortlisted teams. Internet connectivity, power supply, workspace, food arrangements, accommodation and mentorship support will be provided.' }
];

function FAQItem({ faq }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="faq-item" id="faq" onClick={() => setIsOpen(!isOpen)}>
      <div className="faq-question">
        <span>{faq.question}</span>
        <span className="icon">{isOpen ? '−' : '+'}</span>
      </div>
      {isOpen && <div className="faq-answer">{faq.answer}</div>}
    </div>
  );
}

function Faq() {
  return (
    <div className="app">
      <h1>FREQUENTLY ASKED QUESTIONS</h1>
      <div className="faq-list">
        {faqs.map(faq => <FAQItem key={faq.id} faq={faq} />)}
      </div>
    </div>
  );
}

export default Faq;
