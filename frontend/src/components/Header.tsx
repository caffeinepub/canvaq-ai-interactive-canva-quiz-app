import { Sparkles } from 'lucide-react';

interface HeaderProps {
  onLogoClick: () => void;
}

function Header({ onLogoClick }: HeaderProps) {
  return (
    <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <button
          onClick={onLogoClick}
          className="flex items-center gap-3 group cursor-pointer transition-all hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-lg p-1 -m-1"
          aria-label="Return to home and restart quiz"
        >
          <img 
            src="/assets/generated/canvaq-logo.dim_200x200.png" 
            alt="CanvaQ.ai Logo" 
            className="h-10 w-10 rounded-lg transition-transform group-hover:rotate-6"
          />
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary via-chart-1 to-chart-2 bg-clip-text text-transparent group-hover:from-chart-1 group-hover:via-chart-2 group-hover:to-primary transition-all">
              CanvaQ.ai
            </h1>
            <Sparkles className="h-5 w-5 text-chart-1 group-hover:text-chart-2 transition-colors group-hover:animate-pulse" />
          </div>
        </button>
      </div>
    </header>
  );
}

export default Header;
