import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-ocean">
      <div className="text-center glass-card p-12 max-w-md mx-4">
        <h1 className="text-6xl font-bold mb-4 bg-gradient-tide bg-clip-text text-transparent">404</h1>
        <p className="text-xl text-muted-foreground mb-6">Oops! This page drifted away</p>
        <a href="/" className="text-primary hover:text-primary/80 underline transition-smooth">
          Return to Shore
        </a>
      </div>
    </div>
  );
};

export default NotFound;
