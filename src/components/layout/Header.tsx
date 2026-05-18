import { Link, useLocation } from 'react-router-dom';
import { Shield } from 'lucide-react';

export default function Header() {
  const location = useLocation();
  
  return (
    <header className="bg-primary border-b border-primary-foreground/10">
      <nav className="max-w-[120rem] mx-auto px-6 lg:px-12 py-6">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <Shield className="w-8 h-8 text-accentmintgreen" />
            <span className="font-heading text-xl font-bold text-primary-foreground uppercase tracking-wider">
              SecureData
            </span>
          </Link>
          
          <div className="flex items-center gap-8">
            <Link 
              to="/" 
              className={`font-paragraph text-sm uppercase tracking-wider transition-colors ${
                location.pathname === '/' 
                  ? 'text-accentmintgreen' 
                  : 'text-primary-foreground hover:text-accentmintgreen'
              }`}
            >
              Home
            </Link>
            <Link 
              to="/upload" 
              className={`font-paragraph text-sm uppercase tracking-wider transition-colors ${
                location.pathname === '/upload' 
                  ? 'text-accentmintgreen' 
                  : 'text-primary-foreground hover:text-accentmintgreen'
              }`}
            >
              Upload
            </Link>
            <Link 
              to="/about" 
              className={`font-paragraph text-sm uppercase tracking-wider transition-colors ${
                location.pathname === '/about' 
                  ? 'text-accentmintgreen' 
                  : 'text-primary-foreground hover:text-accentmintgreen'
              }`}
            >
              About
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
