import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { CheckCircle2, XCircle, RotateCcw, Trophy, Target } from 'lucide-react';
import type { Question } from '../backend';
import type { UserAnswer } from '../pages/QuizPage';

interface QuizResultsProps {
  questions: Question[];
  userAnswers: UserAnswer[];
  onRestart: () => void;
}

function QuizResults({ questions, userAnswers, onRestart }: QuizResultsProps) {
  const calculateScore = () => {
    let correct = 0;
    userAnswers.forEach((answer) => {
      const question = questions[answer.questionIndex];
      if (question && Number(question.correctAnswerIndex) === answer.selectedOptionIndex) {
        correct++;
      }
    });
    return correct;
  };

  const score = calculateScore();
  const totalQuestions = questions.length;
  const percentage = Math.round((score / totalQuestions) * 100);

  const getScoreMessage = () => {
    if (percentage === 100) return 'Perfect Score! 🎉';
    if (percentage >= 80) return 'Excellent Work! 🌟';
    if (percentage >= 60) return 'Good Job! 👍';
    if (percentage >= 40) return 'Keep Practicing! 💪';
    return 'Keep Learning! 📚';
  };

  const getScoreColor = () => {
    if (percentage >= 80) return 'text-chart-3';
    if (percentage >= 60) return 'text-chart-1';
    return 'text-chart-2';
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <Card className="border-2 border-primary/20 shadow-2xl bg-gradient-to-br from-card to-primary/5">
        <CardHeader className="text-center space-y-4 pb-6">
          <div className="flex justify-center">
            <div className="p-4 rounded-full bg-primary/10">
              <Trophy className="h-16 w-16 text-primary" />
            </div>
          </div>
          <CardTitle className="text-3xl md:text-4xl">Quiz Complete!</CardTitle>
          <p className="text-xl text-muted-foreground">{getScoreMessage()}</p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center space-y-2">
            <div className={`text-6xl md:text-7xl font-bold ${getScoreColor()}`}>
              {score}/{totalQuestions}
            </div>
            <p className="text-2xl font-semibold text-muted-foreground">
              {percentage}% Correct
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <Card className="border-2 border-chart-3/20 bg-gradient-to-br from-card to-chart-3/5">
              <CardContent className="pt-6 text-center">
                <CheckCircle2 className="h-10 w-10 text-chart-3 mx-auto mb-2" />
                <p className="text-3xl font-bold text-chart-3">{score}</p>
                <p className="text-sm text-muted-foreground">Correct Answers</p>
              </CardContent>
            </Card>

            <Card className="border-2 border-destructive/20 bg-gradient-to-br from-card to-destructive/5">
              <CardContent className="pt-6 text-center">
                <XCircle className="h-10 w-10 text-destructive mx-auto mb-2" />
                <p className="text-3xl font-bold text-destructive">
                  {totalQuestions - score}
                </p>
                <p className="text-sm text-muted-foreground">Incorrect Answers</p>
              </CardContent>
            </Card>
          </div>

          <Button
            onClick={onRestart}
            size="lg"
            className="w-full bg-gradient-to-r from-primary to-chart-1 hover:from-primary/90 hover:to-chart-1/90"
          >
            <RotateCcw className="mr-2 h-5 w-5" />
            Restart Quiz
          </Button>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Target className="h-6 w-6 text-primary" />
          <h3 className="text-2xl font-bold">Review Your Answers</h3>
        </div>

        {questions.map((question, index) => {
          const userAnswer = userAnswers.find((a) => a.questionIndex === index);
          const userSelectedIndex = userAnswer?.selectedOptionIndex;
          const correctIndex = Number(question.correctAnswerIndex);
          const isCorrect = userSelectedIndex === correctIndex;

          return (
            <Card
              key={index}
              className={`border-2 ${
                isCorrect
                  ? 'border-chart-3/30 bg-gradient-to-br from-card to-chart-3/5'
                  : 'border-destructive/30 bg-gradient-to-br from-card to-destructive/5'
              }`}
            >
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <CardTitle className="text-lg leading-relaxed flex-1">
                    <span className="text-muted-foreground font-normal">
                      Question {index + 1}:
                    </span>{' '}
                    {question.questionText}
                  </CardTitle>
                  {isCorrect ? (
                    <Badge className="bg-chart-3 text-white flex-shrink-0">
                      <CheckCircle2 className="mr-1 h-4 w-4" />
                      Correct
                    </Badge>
                  ) : (
                    <Badge variant="destructive" className="flex-shrink-0">
                      <XCircle className="mr-1 h-4 w-4" />
                      Incorrect
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {question.options.map((option, optionIndex) => {
                  const isUserSelection = userSelectedIndex === optionIndex;
                  const isCorrectAnswer = correctIndex === optionIndex;

                  return (
                    <div
                      key={optionIndex}
                      className={`p-3 rounded-lg border-2 ${
                        isCorrectAnswer
                          ? 'border-chart-3 bg-chart-3/10'
                          : isUserSelection
                            ? 'border-destructive bg-destructive/10'
                            : 'border-border bg-card'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {isCorrectAnswer && (
                          <CheckCircle2 className="h-5 w-5 text-chart-3 flex-shrink-0" />
                        )}
                        {isUserSelection && !isCorrectAnswer && (
                          <XCircle className="h-5 w-5 text-destructive flex-shrink-0" />
                        )}
                        <span className="flex-1 leading-relaxed">{option}</span>
                        {isCorrectAnswer && (
                          <Badge variant="outline" className="border-chart-3 text-chart-3">
                            Correct Answer
                          </Badge>
                        )}
                        {isUserSelection && !isCorrectAnswer && (
                          <Badge variant="outline" className="border-destructive text-destructive">
                            Your Answer
                          </Badge>
                        )}
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

export default QuizResults;
