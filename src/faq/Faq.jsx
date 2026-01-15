import React, { useState } from 'react';
import './Faq.css';

const faqs = [
  { id: 1, question: 'What is Praytna 3.0?', answer: 'Praytna 3.0 is an exciting event bringing together innovation, creativity, and collaboration.' },
  { id: 2, question: 'What is the participation fee?', answer: 'The participation fee is 300 Rupees.' },
  { id: 3, question: 'Who can participate?', answer: 'Anyone with a passion for learning and innovation can participate in Praytna 3.0.' },
  { id: 4, question: 'Will it be fun?', answer: 'Absolutely! Praytna 3.0 is designed to be an engaging and enjoyable experience for all participants.' }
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
