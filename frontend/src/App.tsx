import { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from 'next-themes';
import QuizPage from './pages/QuizPage';
import Header from './components/Header';
import Footer from './components/Footer';

const queryClient = new QueryClient();

function App() {
  const [resetKey, setResetKey] = useState(0);

  const handleLogoClick = () => {
    setResetKey((prev) => prev + 1);
  };

  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <QueryClientProvider client={queryClient}>
        <div className="min-h-screen flex flex-col bg-gradient-to-br from-background via-background to-accent/5">
          <Header onLogoClick={handleLogoClick} />
          <main className="flex-1 container mx-auto px-4 py-8">
            <QuizPage key={resetKey} />
          </main>
          <Footer />
        </div>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
