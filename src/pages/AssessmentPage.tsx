import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, X, CheckCircle, Star } from 'lucide-react';
import Button from '../components/ui/buttons/Button';
import QuestionCard from '../components/ui/cards/QuestionCard';
import AssessmentSidebar from '../components/layout/AssessmentSidebar';
import type { Question, Template } from '../features/templateSlice';

const AssessmentPage: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  // Indexes to track current position within the template (category/theme and question)
  const [themeIndex, setThemeIndex] = useState(0); // 0-based index for selectedTemplate.themes
  const [questionIndex, setQuestionIndex] = useState(0); // 0-based index within current theme
  const [answers, setAnswers] = useState<Record<number, boolean | string>>({});
  const [visitedQuestions, setVisitedQuestions] = useState<Set<number>>(new Set([0])); // Track questions that have been reached via Continue
  const [submitted, setSubmitted] = useState(false);
  const [showInfo, setShowInfo] = useState(true);
  const [showExitModal, setShowExitModal] = useState(false);

  // Built-in demo template (shown when no template has been published yet)
  const demoTemplate: Template = {
    id: 1,
    title: t('assessment.demoTitle'),
    themes: [
      {
        id: 1,
        title: t('assessment.structuralPreparations'),
        questions: [
          { id: 1, text: t('assessment.q1'), type: 'yesno', required: true },
          { id: 2, text: t('assessment.q2'), type: 'yesno', required: true },
          { id: 3, text: t('assessment.q3'), type: 'yesno', required: true },
          { id: 4, text: t('assessment.q4'), type: 'yesno', required: true },
          { id: 5, text: t('assessment.q5'), type: 'yesno', required: true },
          { id: 6, text: t('assessment.q6'), type: 'yesno', required: true },
          { id: 7, text: t('assessment.q7'), type: 'yesno', required: true },
          { id: 8, text: t('assessment.q8'), type: 'yesno', required: true },
          { id: 9, text: t('assessment.q9'), type: 'yesno', required: true },
          { id: 10, text: t('assessment.q10'), type: 'yesno', required: true },
        ],
      },
      {
        id: 2,
        title: t('assessment.nonStructuralPreparations'),
        questions: [
          { id: 11, text: t('assessment.q11'), type: 'yesno', required: true },
          { id: 12, text: t('assessment.q12'), type: 'yesno', required: true },
          { id: 13, text: t('assessment.q13'), type: 'yesno', required: true },
          { id: 14, text: t('assessment.q14'), type: 'yesno', required: true },
        ],
      },
      {
        id: 3,
        title: t('assessment.earlyWarningSystem'),
        questions: [
          { id: 15, text: t('assessment.q15'), type: 'yesno', required: true },
          { id: 16, text: t('assessment.q16'), type: 'yesno', required: true },
          { id: 17, text: t('assessment.q17'), type: 'yesno', required: true },
        ],
      },
      {
        id: 4,
        title: t('assessment.drillsAndTraining'),
        questions: [
          { id: 18, text: t('assessment.q18'), type: 'rating', required: true },
          { id: 19, text: t('assessment.q19'), type: 'yesno', required: true },
          { id: 20, text: t('assessment.q20'), type: 'yesno', required: true },
          { id: 21, text: t('assessment.q21'), type: 'yesno', required: true },
          { id: 22, text: t('assessment.q22'), type: 'yesno', required: true },
        ],
      },
    ],
  };

  // Use demo template for now (replace with actual template from Redux later)
  const selectedTemplate = demoTemplate;

  // Convenience getters for current theme/question
  const currentTheme = selectedTemplate.themes[themeIndex];
  const currentQuestion = currentTheme.questions[questionIndex];

  // Answer must not be empty or undefined to be considered valid
  const isAnswered = (questionId: number) => {
    const answer = answers[questionId];
    if (answer === undefined || answer === '') return false;
    if (typeof answer === 'boolean') return true; // Yes/No questions
    if (typeof answer === 'string') return answer.trim() !== ''; // Text and rating questions
    return false;
  };

  const isContinueDisabled = currentQuestion.required && !isAnswered(currentQuestion.id);

  const isFirstQuestion = themeIndex === 0 && questionIndex === 0;
  const isLastQuestion =
    themeIndex === selectedTemplate.themes.length - 1 &&
    questionIndex === currentTheme.questions.length - 1;

  const goPrev = useCallback(() => {
    if (questionIndex > 0) {
      setQuestionIndex((idx) => idx - 1);
    } else if (themeIndex > 0) {
      const prevThemeIdx = themeIndex - 1;
      const prevTheme = selectedTemplate.themes[prevThemeIdx];
      setThemeIndex(prevThemeIdx);
      setQuestionIndex(prevTheme.questions.length - 1);
    }
  }, [themeIndex, questionIndex, selectedTemplate.themes]);

  // Handle browser back button
  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      event.preventDefault();
      if (!isFirstQuestion) {
        goPrev();
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [themeIndex, questionIndex, isFirstQuestion, goPrev]);

  // Add history entry when navigating to prevent immediate back navigation
  useEffect(() => {
    if (!isFirstQuestion) {
      window.history.pushState(null, '', window.location.pathname);
    }
  }, [themeIndex, questionIndex, isFirstQuestion]);

  if (!selectedTemplate) {
    return (
      <div className='flex w-full'>
        <div className='flex-1 w-full self-start overflow-auto md:pl-64 px-4 py-6'>
          <div className='max-w-4xl mx-auto'>
            <div className='text-center py-12'>
              <h2 className='text-2xl font-bold text-gray-900 mb-4'>
                {t('assessment.noTemplate')}
              </h2>
              <Button variant='primary' onClick={() => navigate('/chatbot')}>
                {t('assessment.goToChatbot')}
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // After submission success UI
  if (submitted) {
    setTimeout(() => navigate('/chatbot'), 3000);
    return (
      <div className='w-full max-w-screen-lg mx-auto px-4 py-6'>
        <div className='flex flex-col items-center justify-center min-h-[60vh] px-4 text-center space-y-4'>
          <CheckCircle className='w-14 h-14 text-primary-blue' />
          <h2 className='text-2xl font-bold text-gray-900'>{t('assessment.submittedTitle')}</h2>
          <p className='text-gray-600 max-w-md'>{t('assessment.submittedDesc')}</p>
          <Button variant='primary' onClick={() => navigate('/chatbot')}>
            {t('assessment.goToChatbot')}
          </Button>
          <p className='text-xs text-gray-400'>{t('assessment.redirectNote')}</p>
        </div>
      </div>
    );
  }

  const goNext = () => {
    // Mark current question as visited
    const currentQuestionId = currentTheme.questions[questionIndex].id;
    setVisitedQuestions((prev) => new Set([...prev, currentQuestionId]));

    if (questionIndex < currentTheme.questions.length - 1) {
      setQuestionIndex((idx) => idx + 1);
    } else if (themeIndex < selectedTemplate.themes.length - 1) {
      setThemeIndex((idx) => idx + 1);
      setQuestionIndex(0);
    }
  };

  const renderQuestion = (q: Question) => {
    switch (q.type) {
      case 'rating': {
        const current = Number(answers[q.id] || 0);
        return (
          <div className='flex items-center space-x-3'>
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type='button'
                onClick={() => setAnswers({ ...answers, [q.id]: String(n) })}
                aria-label={`${n} ${t('assessment.star', { count: n })}`}
                className='p-2 hover:scale-110 transition-transform'
              >
                <Star
                  className='w-8 h-8'
                  fill={n <= current ? '#2563eb' : 'none'}
                  stroke={n <= current ? '#2563eb' : '#d1d5db'}
                />
              </button>
            ))}
          </div>
        );
      }
      case 'yesno':
        return (
          <div className='flex space-x-4 mt-4'>
            <Button
              size='lg'
              variant={answers[q.id] === true ? 'primary' : 'outline'}
              onClick={() => setAnswers({ ...answers, [q.id]: true })}
              className='px-8 py-3 text-base font-medium'
            >
              {t('assessment.yes')}
            </Button>
            <Button
              size='lg'
              variant={answers[q.id] === false ? 'primary' : 'outline'}
              onClick={() => setAnswers({ ...answers, [q.id]: false })}
              className='px-8 py-3 text-base font-medium'
            >
              {t('assessment.no')}
            </Button>
          </div>
        );
      case 'checkbox':
        return (
          <div className='space-y-3 mt-4'>
            <p className='text-sm text-gray-600 mb-3'>{t('assessment.selectAllThatApply')}</p>
            {[1, 2, 3].map((i) => (
              <label
                key={i}
                className='flex items-center space-x-3 text-base cursor-pointer p-3 rounded-lg hover:bg-gray-50 transition-colors'
              >
                <input
                  type='checkbox'
                  className='form-checkbox w-5 h-5 text-primary-blue'
                  onChange={(e) => {
                    const checked = (e.target as HTMLInputElement).checked;
                    const newAns = { ...answers } as Record<number, boolean | string>;
                    if (checked) newAns[q.id] = true;
                    else delete newAns[q.id];
                    setAnswers(newAns);
                  }}
                />
                <span className='font-medium text-gray-800'>
                  {t('assessment.option', { number: i })}
                </span>
              </label>
            ))}
          </div>
        );
      default:
        return (
          <textarea
            className='w-full border border-gray-300 rounded-lg px-4 py-3 text-base mt-4 focus:ring-2 focus:ring-primary-blue focus:border-transparent resize-none'
            rows={4}
            placeholder={t('assessment.yourAnswer')}
            onChange={(e) => {
              const val = e.target.value.trim();
              const newAns = { ...answers } as Record<number, boolean | string>;
              if (val) newAns[q.id] = val;
              else delete newAns[q.id];
              setAnswers(newAns);
            }}
          />
        );
    }
  };

  return (
    <div className='flex w-full'>
      {/* Sidebar */}
      <AssessmentSidebar
        themes={selectedTemplate.themes}
        answers={answers}
        visitedQuestions={visitedQuestions}
        currentThemeIndex={themeIndex}
        currentQuestionIndex={questionIndex}
        onNavigate={(newThemeIndex, newQuestionIndex) => {
          setThemeIndex(newThemeIndex);
          setQuestionIndex(newQuestionIndex);
        }}
      />

      {/* Main Content */}
      <div className='flex-1 w-full self-start overflow-auto md:pl-64 px-4 py-6'>
        <div className='max-w-4xl mx-auto'>
          {/* Header */}
          <div className='mb-6'>
            <div className='flex items-center justify-between mb-4'>
              <button
                onClick={() => setShowExitModal(true)}
                className='inline-flex items-center space-x-1 text-sm font-medium text-primary-blue hover:underline disabled:text-gray-400'
              >
                <ArrowLeft className='w-4 h-4' />
                <span>{t('assessment.back')}</span>
              </button>
            </div>
            <h1 className='text-2xl font-bold text-gray-900'>{selectedTemplate.title}</h1>
          </div>

          {/* Category Progress */}
          <div className='mb-6'>
            <div className='flex justify-between text-sm font-medium text-gray-600 mb-1'>
              <span className='text-primary-blue'>{currentTheme.title}</span>
              <span>
                {t('assessment.questionOf', {
                  current: questionIndex + 1,
                  total: currentTheme.questions.length,
                })}
              </span>
            </div>
            {(() => {
              const visitedInTheme = currentTheme.questions.filter((q: Question) =>
                visitedQuestions.has(q.id),
              ).length;
              const pct = Math.round((visitedInTheme / currentTheme.questions.length) * 100);
              return (
                <div className='h-1 bg-gray-200 w-full rounded'>
                  <div className='h-1 bg-primary-blue rounded' style={{ width: `${pct}%` }} />
                </div>
              );
            })()}
          </div>

          {/* Intro Info Box (only step 1) */}
          {isFirstQuestion && showInfo && (
            <div className='bg-white relative border border-gray-200 rounded-lg p-4 sm:p-5 mb-6 text-gray-700 text-sm leading-relaxed'>
              <button
                type='button'
                onClick={() => setShowInfo(false)}
                className='absolute top-2 right-2 text-gray-400 hover:text-gray-600'
                aria-label={t('assessment.closeInfo')}
              >
                <X className='w-4 h-4' />
              </button>
              <p>{t('assessment.infoBox')}</p>
            </div>
          )}

          {/* Current Question */}
          <div className='space-y-6'>
            <QuestionCard>
              <div className='space-y-6'>
                <div>
                  <h2 className='text-xl font-semibold text-gray-900 mb-4 leading-relaxed'>
                    {currentQuestion.text}{' '}
                    {currentQuestion.required && <span className='text-status-error'>*</span>}
                  </h2>
                  {renderQuestion(currentQuestion)}
                </div>
              </div>
            </QuestionCard>
          </div>

          {/* Navigation Buttons */}
          <div className='mt-8 flex justify-between'>
            {!isFirstQuestion ? (
              <Button variant='outline' onClick={goPrev}>
                {t('assessment.previous')}
              </Button>
            ) : (
              <div />
            )}
            {!isLastQuestion ? (
              <Button variant='primary' onClick={goNext} disabled={isContinueDisabled}>
                {t('assessment.continue')}
              </Button>
            ) : (
              <Button
                variant='primary'
                onClick={() => setSubmitted(true)}
                disabled={isContinueDisabled}
              >
                {t('assessment.submitAssessment')}
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Exit Confirmation Modal */}
      {showExitModal && (
        <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'>
          <div className='bg-white rounded-lg p-6 max-w-md mx-4'>
            <h3 className='text-lg font-semibold text-gray-900 mb-4'>
              {t('assessment.exitModal.title')}
            </h3>
            <p className='text-gray-600 mb-6'>{t('assessment.exitModal.message')}</p>
            <div className='flex gap-3 justify-end'>
              <button
                onClick={() => setShowExitModal(false)}
                className='px-4 py-2 text-gray-600 hover:text-gray-800 font-medium'
              >
                {t('assessment.exitModal.cancel')}
              </button>
              <button
                onClick={() => navigate('/chatbot')}
                className='px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 font-medium'
              >
                {t('assessment.exitModal.exit')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AssessmentPage;
