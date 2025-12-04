import React, { createContext, useState, useContext } from 'react';

const LanguageContext = createContext();

const translations = {
  es: {
    home: 'Inicio',
    mathematics: 'Matemáticas',
    language: 'Lenguaje',
    sciences: 'Ciencias',
    chemistry: 'Química',
    physics: 'Física',
    biology: 'Biología',
    essays: 'Ensayos PAES',
    chat: 'Chat IA',
    selectQuestions: 'Selecciona número de preguntas',
    start: 'Comenzar',
    next: 'Siguiente',
    previous: 'Anterior',
    finish: 'Finalizar',
    yourScore: 'Tu Puntuación',
    correct: 'Correctas',
    incorrect: 'Incorrectas',
    time: 'Tiempo',
    question: 'Pregunta',
    darkMode: 'Modo Oscuro',
    lightMode: 'Modo Claro',
    askQuestion: 'Haz una pregunta...',
    send: 'Enviar',
  },
  en: {
    home: 'Home',
    mathematics: 'Mathematics',
    language: 'Language',
    sciences: 'Sciences',
    chemistry: 'Chemistry',
    physics: 'Physics',
    biology: 'Biology',
    essays: 'PAES Essays',
    chat: 'AI Chat',
    selectQuestions: 'Select number of questions',
    start: 'Start',
    next: 'Next',
    previous: 'Previous',
    finish: 'Finish',
    yourScore: 'Your Score',
    correct: 'Correct',
    incorrect: 'Incorrect',
    time: 'Time',
    question: 'Question',
    darkMode: 'Dark Mode',
    lightMode: 'Light Mode',
    askQuestion: 'Ask a question...',
    send: 'Send',
  },
};

export const LanguageProvider = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState('es');

  const toggleLanguage = () => {
    setCurrentLanguage((prevLang) => (prevLang === 'es' ? 'en' : 'es'));
  };

  const t = translations[currentLanguage];

  return (
    <LanguageContext.Provider value={{ currentLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
