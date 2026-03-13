import { useState } from 'react';
import { useGetQuestions } from '../hooks/useQueries';
import QuizQuestion from '../components/QuizQuestion';
import QuizResults from '../components/QuizResults';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';

export type UserAnswer = {
  questionIndex: number;
  selectedOptionIndex: number;
};

function QuizPage() {
  const { data: questions, isLoading, error } = useGetQuestions();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const handleAnswerSelect = (optionIndex: number) => {
    const existingAnswerIndex = userAnswers.findIndex(
      (a) => a.questionIndex === currentQuestionIndex
    );

    if (existingAnswerIndex >= 0) {
      const newAnswers = [...userAnswers];
      newAnswers[existingAnswerIndex] = {
        questionIndex: currentQuestionIndex,
        selectedOptionIndex: optionIndex,
      };
      setUserAnswers(newAnswers);
    } else {
      setUserAnswers([
        ...userAnswers,
        { questionIndex: currentQuestionIndex, selectedOptionIndex: optionIndex },
      ]);
    }
  };

  const handleNext = () => {
    if (questions && currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmit = () => {
    setQuizCompleted(true);
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setUserAnswers([]);
    setQuizCompleted(false);
  };

  const getCurrentAnswer = () => {
    const answer = userAnswers.find((a) => a.questionIndex === currentQuestionIndex);
    return answer?.selectedOptionIndex;
  };

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <Skeleton className="h-12 w-3/4 mx-auto" />
        <Skeleton className="h-64 w-full" />
        <div className="flex gap-4">
          <Skeleton className="h-12 flex-1" />
          <Skeleton className="h-12 flex-1" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-3xl mx-auto">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Failed to load quiz questions. Please refresh the page and try again.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  if (!questions || questions.length === 0) {
    return (
      <div className="max-w-3xl mx-auto">
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>No quiz questions available at this time.</AlertDescription>
        </Alert>
      </div>
    );
  }

  if (quizCompleted) {
    return (
      <QuizResults
        questions={questions}
        userAnswers={userAnswers}
        onRestart={handleRestart}
      />
    );
  }

  const isLastQuestion = currentQuestionIndex === questions.length - 1;
  const currentAnswer = getCurrentAnswer();

  return (
    <QuizQuestion
      question={questions[currentQuestionIndex]}
      questionNumber={currentQuestionIndex + 1}
      totalQuestions={questions.length}
      selectedOptionIndex={currentAnswer}
      onAnswerSelect={handleAnswerSelect}
      onNext={handleNext}
      onPrevious={handlePrevious}
      onSubmit={handleSubmit}
      isFirstQuestion={currentQuestionIndex === 0}
      isLastQuestion={isLastQuestion}
      hasAnswer={currentAnswer !== undefined}
    />
  );
}

export default QuizPage;
