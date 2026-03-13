import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { ChevronLeft, ChevronRight, Send } from 'lucide-react';
import type { Question } from '../backend';

interface QuizQuestionProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  selectedOptionIndex?: number;
  onAnswerSelect: (optionIndex: number) => void;
  onNext: () => void;
  onPrevious: () => void;
  onSubmit: () => void;
  isFirstQuestion: boolean;
  isLastQuestion: boolean;
  hasAnswer: boolean;
}

function QuizQuestion({
  question,
  questionNumber,
  totalQuestions,
  selectedOptionIndex,
  onAnswerSelect,
  onNext,
  onPrevious,
  onSubmit,
  isFirstQuestion,
  isLastQuestion,
  hasAnswer,
}: QuizQuestionProps) {
  const progress = (questionNumber / totalQuestions) * 100;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span className="font-medium">
            Question {questionNumber} of {totalQuestions}
          </span>
          <span className="font-medium">{Math.round(progress)}% Complete</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <Card className="border-2 border-primary/20 shadow-lg">
        <CardHeader className="bg-gradient-to-r from-primary/5 to-chart-1/5">
          <CardTitle className="text-xl md:text-2xl leading-relaxed">
            {question.questionText}
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <RadioGroup
            value={selectedOptionIndex?.toString()}
            onValueChange={(value) => onAnswerSelect(parseInt(value))}
            className="space-y-3"
          >
            {question.options.map((option, index) => (
              <div
                key={index}
                className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer hover:border-primary/50 hover:bg-primary/5 ${
                  selectedOptionIndex === index
                    ? 'border-primary bg-primary/10 shadow-md'
                    : 'border-border bg-card'
                }`}
                onClick={() => onAnswerSelect(index)}
              >
                <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                <Label
                  htmlFor={`option-${index}`}
                  className="flex-1 text-base cursor-pointer leading-relaxed"
                >
                  {option}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </CardContent>
      </Card>

      <div className="flex gap-3">
        <Button
          onClick={onPrevious}
          disabled={isFirstQuestion}
          variant="outline"
          size="lg"
          className="flex-1"
        >
          <ChevronLeft className="mr-2 h-5 w-5" />
          Previous
        </Button>

        {isLastQuestion ? (
          <Button
            onClick={onSubmit}
            disabled={!hasAnswer}
            size="lg"
            className="flex-1 bg-gradient-to-r from-chart-3 to-chart-2 hover:from-chart-3/90 hover:to-chart-2/90"
          >
            Submit Quiz
            <Send className="ml-2 h-5 w-5" />
          </Button>
        ) : (
          <Button
            onClick={onNext}
            disabled={!hasAnswer}
            size="lg"
            className="flex-1"
          >
            Next
            <ChevronRight className="ml-2 h-5 w-5" />
          </Button>
        )}
      </div>

      {!hasAnswer && (
        <p className="text-center text-sm text-muted-foreground">
          Please select an answer to continue
        </p>
      )}
    </div>
  );
}

export default QuizQuestion;
