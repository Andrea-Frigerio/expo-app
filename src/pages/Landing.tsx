import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Heart, Shield, Zap, Waves } from "lucide-react";
import Navbar from "@/components/Navbar";
import mindtideLogo from "@/assets/mindtide-logo-violet.png";

const Landing = () => {
  return (
    <div className="min-h-screen bg-gradient-ocean">
      <Navbar />
      
      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20">
        <div className="text-center space-y-8">
          {/* Hero Logo */}
          <div className="flex justify-center mb-8">
            <div className="w-48 h-24 relative animate-float">
              <img 
                src={mindtideLogo} 
                alt="MindTide Logo" 
                className="w-full h-full object-cover rounded-2xl shadow-purple-glow"
              />
            </div>
          </div>

          {/* Hero Title */}
          <div className="space-y-6">
            <h1 className="text-5xl md:text-7xl font-bold text-foreground">
              Welcome to{" "}
              <span className="bg-gradient-tide bg-clip-text text-transparent">
                MindTide
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Navigate the waves of modern stress with our calming digital wellness platform. 
              Designed to help you find peace in our connected world.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <Link to="/auth">
              <Button variant="tide" size="lg" className="group">
                Get Started
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Button variant="glass" size="lg">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Ride the Wave of{" "}
            <span className="bg-gradient-wave bg-clip-text text-transparent">
              Digital Wellness
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover tools designed to help you manage stress, find balance, 
            and create healthy relationships with technology.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="glass-card p-8 text-center group hover:scale-105 transition-smooth">
            <div className="w-16 h-16 mx-auto mb-6 bg-gradient-tide rounded-2xl flex items-center justify-center group-hover:animate-float">
              <Heart className="w-8 h-8 text-primary-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-4">
              Mindful Monitoring
            </h3>
            <p className="text-muted-foreground">
              Track your digital habits and emotional patterns with gentle, 
              non-judgmental insights that promote self-awareness.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="glass-card p-8 text-center group hover:scale-105 transition-smooth">
            <div className="w-16 h-16 mx-auto mb-6 bg-gradient-wave rounded-2xl flex items-center justify-center group-hover:animate-float">
              <Waves className="w-8 h-8 text-primary-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-4">
              Calming Breaks
            </h3>
            <p className="text-muted-foreground">
              Receive gentle reminders for breathing exercises, micro-meditations, 
              and screen breaks tailored to your schedule.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="glass-card p-8 text-center group hover:scale-105 transition-smooth">
            <div className="w-16 h-16 mx-auto mb-6 bg-gradient-ocean rounded-2xl flex items-center justify-center group-hover:animate-float">
              <Shield className="w-8 h-8 text-foam-white" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-4">
              Digital Boundaries
            </h3>
            <p className="text-muted-foreground">
              Create healthy boundaries with technology through personalized 
              recommendations and supportive habit formation.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-6 py-20">
        <div className="glass-card p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Ready to Find Your{" "}
            <span className="bg-gradient-tide bg-clip-text text-transparent">
              Digital Balance?
            </span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of users who have discovered a calmer, more mindful 
            relationship with technology through MindTide.
          </p>
          <Link to="/auth">
            <Button variant="tide" size="lg" className="group">
              Start Your Journey
              <Waves className="ml-2 group-hover:animate-wave" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-6 py-12 text-center">
        <div className="flex items-center justify-center space-x-2 mb-4">
          <div className="w-12 h-6">
            <img 
              src={mindtideLogo} 
              alt="MindTide" 
              className="w-full h-full object-cover rounded-md opacity-70"
            />
          </div>
          <span className="text-muted-foreground">© 2024 MindTide. All rights reserved.</span>
        </div>
        <p className="text-sm text-muted-foreground/70">
          Your journey to digital wellness starts here.
        </p>
      </footer>
    </div>
  );
};

export default Landing;