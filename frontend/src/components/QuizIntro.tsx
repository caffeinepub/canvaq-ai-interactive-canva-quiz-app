import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen, CheckCircle2, Clock, Sparkles } from 'lucide-react';

interface QuizIntroProps {
  onStart: () => void;
  totalQuestions: number;
}

function QuizIntro({ onStart, totalQuestions }: QuizIntroProps) {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <div className="inline-block">
          <img
            src="/assets/generated/students-quiz-hero.dim_800x400.png"
            alt="Students taking quiz"
            className="rounded-2xl shadow-2xl border-4 border-primary/20 max-w-full h-auto"
          />
        </div>
        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-chart-1 to-chart-2 bg-clip-text text-transparent">
          Welcome to CanvaQ.ai!
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Test your knowledge about Canva design tools. This quiz is designed for ESL middle school students with simple, clear questions.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <Card className="border-2 border-chart-1/20 bg-gradient-to-br from-card to-chart-1/5">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-chart-1/20">
                <BookOpen className="h-5 w-5 text-chart-1" />
              </div>
              <CardTitle className="text-lg">Questions</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-chart-1">{totalQuestions}</p>
            <CardDescription>Multiple choice questions</CardDescription>
          </CardContent>
        </Card>

        <Card className="border-2 border-chart-2/20 bg-gradient-to-br from-card to-chart-2/5">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-chart-2/20">
                <Clock className="h-5 w-5 text-chart-2" />
              </div>
              <CardTitle className="text-lg">Time</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-chart-2">No Limit</p>
            <CardDescription>Take your time to think</CardDescription>
          </CardContent>
        </Card>

        <Card className="border-2 border-chart-3/20 bg-gradient-to-br from-card to-chart-3/5">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-chart-3/20">
                <CheckCircle2 className="h-5 w-5 text-chart-3" />
              </div>
              <CardTitle className="text-lg">Format</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-chart-3">4 Options</p>
            <CardDescription>Choose the best answer</CardDescription>
          </CardContent>
        </Card>
      </div>

      <Card className="border-2 border-primary/20 bg-gradient-to-br from-card to-primary/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            How It Works
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
              1
            </div>
            <div>
              <p className="font-medium">Read each question carefully</p>
              <p className="text-sm text-muted-foreground">Take your time to understand what is being asked</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
              2
            </div>
            <div>
              <p className="font-medium">Choose the best answer</p>
              <p className="text-sm text-muted-foreground">Click on one of the four options provided</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
              3
            </div>
            <div>
              <p className="font-medium">Navigate through questions</p>
              <p className="text-sm text-muted-foreground">Use Next and Previous buttons to move between questions</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
              4
            </div>
            <div>
              <p className="font-medium">Submit when ready</p>
              <p className="text-sm text-muted-foreground">Review your answers and submit to see your score</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="text-center">
        <Button
          onClick={onStart}
          size="lg"
          className="text-lg px-8 py-6 bg-gradient-to-r from-primary to-chart-1 hover:from-primary/90 hover:to-chart-1/90 shadow-lg hover:shadow-xl transition-all"
        >
          <Sparkles className="mr-2 h-5 w-5" />
          Start Quiz
        </Button>
      </div>
    </div>
  );
}

export default QuizIntro;
