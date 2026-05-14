import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [showEmail, setShowEmail] = useState(false);
  const [copied, setCopied] = useState(false);
  const emailAddress = "alexanderalkonin@gmail.com";

  // Функция 1: Эффект
  const triggerCopied = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 500);
  };

  // Функция 2: Резерв
  const fallbackCopy = (text) => {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      triggerCopied();
    } catch (err) {
      console.error('Error:', err);
    }
    document.body.removeChild(textArea);
  };

  // Функция 3: Главный обработчик
  const handleMailClick = () => {
    if (!showEmail) {
      setShowEmail(true);
    } else {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(emailAddress)
          .then(() => triggerCopied())
          .catch(() => fallbackCopy(emailAddress));
      } else {
        fallbackCopy(emailAddress);
      }
    }
  };

  return (
    <section className="contact" id="contact">
      <a href="https://www.instagram.com/allkonin" className="instagram" target="_blank" rel="noopener noreferrer">
        INSTAGRAM
      </a>    

      <button 
        type="button" 
        className={`mail ${copied ? 'copied' : ''}`}
        onClick={handleMailClick}
      >
        <span>
          {copied ? "Copied" : (showEmail ? emailAddress : "MAIL")}
        </span>            
      </button>

      <a href="https://artcenter.by/user/legion313" className="purchase" target="_blank" rel="noopener noreferrer">
        PURCHASE ART
      </a>    
    </section>
  );
};

export default Contact;