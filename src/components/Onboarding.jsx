import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { v4 as uuidv4 } from 'uuid';
import QuestionStep from './QuestionStep';
import ResultStep from './ResultStep';

// 개인 취향 질문 5가지
const surveyQuestions = [
  {
    id: 'q1',
    title: '산 VS 바다',
    options: [
      { id: 'mountain', text: '산', emoji: '⛰️' },
      { id: 'sea', text: '바다', emoji: '🌊' },
    ]
  },
  {
    id: 'q2',
    title: '와인 VS 맥주',
    options: [
      { id: 'wine', text: '와인', emoji: '🍷' },
      { id: 'beer', text: '맥주', emoji: '🍺' },
    ]
  },
  {
    id: 'q3',
    title: '고양이 VS 강아지',
    options: [
      { id: 'cat', text: '고양이', emoji: '🐱' },
      { id: 'dog', text: '강아지', emoji: '🐶' },
    ]
  },
  {
    id: 'q4',
    title: '지하철 VS 버스',
    options: [
      { id: 'subway', text: '지하철', emoji: '🚇' },
      { id: 'bus', text: '버스', emoji: '🚌' },
    ]
  },
  {
    id: 'q5',
    title: '햄버거 VS 피자',
    options: [
      { id: 'hamburger', text: '햄버거', emoji: '🍔' },
      { id: 'pizza', text: '피자', emoji: '🍕' },
    ]
  }
];

const Onboarding = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isCompleted, setIsCompleted] = useState(false);
  const [uniqueCode, setUniqueCode] = useState('');

  const currentQuestion = surveyQuestions[currentStep];

  const handleSelectOption = (optionId) => {
    setAnswers({
      ...answers,
      [currentQuestion.id]: optionId
    });
  };

  const handleNext = () => {
    if (currentStep < surveyQuestions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Complete
      setIsCompleted(true);
      setUniqueCode(uuidv4());
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setAnswers({});
    setIsCompleted(false);
    setUniqueCode('');
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <AnimatePresence mode="wait">
        {!isCompleted ? (
          <QuestionStep 
            key={currentQuestion.id}
            question={currentQuestion}
            selectedOption={answers[currentQuestion.id]}
            onSelectOption={handleSelectOption}
            onNext={handleNext}
            onPrev={handlePrev}
            isFirst={currentStep === 0}
            isLast={currentStep === surveyQuestions.length - 1}
            currentStep={currentStep}
            totalSteps={surveyQuestions.length}
          />
        ) : (
          <ResultStep 
            key="result"
            uniqueCode={uniqueCode}
            onReset={handleReset}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Onboarding;
