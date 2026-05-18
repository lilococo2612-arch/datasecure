// HPI 1.6-V
import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import { Shield, FileText, Lock, Download, CheckCircle, AlertTriangle, ArrowRight, Scan, Eye, FileCheck, Server } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Image } from '@/components/ui/image';

// --- Types ---
type Feature = {
  icon: React.ElementType;
  title: string;
  description: string;
  id: string;
};

type Step = {
  step: string;
  title: string;
  description: string;
  icon: React.ElementType;
};

// --- Canonical Data Sources ---
const FEATURES: Feature[] = [
  {
    icon: Shield,
    title: 'Aadhaar Detection',
    description: 'Identifies and validates Indian Aadhaar numbers with advanced pattern recognition algorithms.',
    id: 'feat-1'
  },
  {
    icon: FileText,
    title: 'PAN Validation',
    description: 'Detects Permanent Account Numbers and ensures compliance with data protection standards.',
    id: 'feat-2'
  },
  {
    icon: Lock,
    title: 'Credit Card Security',
    description: 'Recognizes credit card numbers and applies secure masking techniques to prevent leakage.',
    id: 'feat-3'
  },
  {
    icon: CheckCircle,
    title: 'Email Privacy',
    description: 'Identifies email addresses and protects personal communication data from unauthorized access.',
    id: 'feat-4'
  }
];

const STEPS: Step[] = [
  {
    step: '01',
    title: 'Upload File',
    description: 'Select and upload your CSV or text file containing sensitive information.',
    icon: Server
  },
  {
    step: '02',
    title: 'Automatic Scan',
    description: 'Our system analyzes the file and detects all PII patterns automatically.',
    icon: Scan
  },
  {
    step: '03',
    title: 'Review Results',
    description: 'View detailed detection report showing all identified sensitive data.',
    icon: Eye
  },
  {
    step: '04',
    title: 'Download Secure',
    description: 'Get your masked file with all sensitive information protected.',
    icon: FileCheck
  }
];

// --- Components ---

const AnimatedReveal: React.FC<{ children: React.ReactNode; className?: string; delay?: number }> = ({ children, className, delay = 0 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(element);
      }
    }, { threshold: 0.1 });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={ref} 
      className={`${className || ''} transition-all duration-1000 ease-out transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const GridBackground = () => (
  <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
    <div className="absolute inset-0 opacity-[0.03]" 
         style={{ 
           backgroundImage: 'linear-gradient(#B9FBC0 1px, transparent 1px), linear-gradient(90deg, #B9FBC0 1px, transparent 1px)', 
           backgroundSize: '60px 60px' 
         }} 
    />
  </div>
);

const Marquee = () => {
  return (
    <div className="w-full bg-accentmintgreen overflow-hidden py-3 border-y border-primary/20">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="flex items-center mx-4">
            <span className="text-primary font-heading font-bold text-lg uppercase tracking-widest">
              Aadhaar Detection • PAN Validation • Credit Card Masking • Email Privacy • 
            </span>
          </div>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </div>
  );
};

const StickyProcessSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <section ref={containerRef} className="relative min-h-[300vh] bg-background">
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="absolute inset-0 bg-secondary/5 z-0" />
        <GridBackground />
        
        <div className="relative z-10 h-full max-w-[120rem] mx-auto px-6 lg:px-12 flex flex-col lg:flex-row items-center justify-center lg:justify-between">
          {/* Left: Static Title Area */}
          <div className="w-full lg:w-1/2 mb-12 lg:mb-0">
            <AnimatedReveal>
              <h2 className="font-heading text-6xl lg:text-8xl font-black text-primary-foreground uppercase leading-[0.9] mb-6">
                The<br />
                <span className="text-accentmintgreen">Protocol</span>
              </h2>
              <p className="font-paragraph text-xl text-primary-foreground/70 max-w-md">
                A rigorous four-step process designed to ensure absolute data integrity and privacy.
              </p>
            </AnimatedReveal>
          </div>

          {/* Right: Dynamic Changing Content */}
          <div className="w-full lg:w-1/2 h-[50vh] lg:h-[60vh] relative flex items-center justify-center">
            {STEPS.map((step, index) => {
              // Calculate opacity and scale based on scroll progress
              // Each step takes up 1/4 of the scroll duration
              const start = index * 0.25;
              const end = start + 0.25;
              
              const opacity = useTransform(scrollYProgress, 
                [start, start + 0.05, end - 0.05, end], 
                [0, 1, 1, 0]
              );
              
              const scale = useTransform(scrollYProgress,
                [start, start + 0.05, end - 0.05, end],
                [0.8, 1, 1, 0.8]
              );
              
              const y = useTransform(scrollYProgress,
                [start, end],
                [50, -50]
              );

              return (
                <motion.div 
                  key={index}
                  style={{ opacity, scale, y, pointerEvents: 'none' }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <div className="bg-secondary border border-accentmintgreen/30 p-8 lg:p-12 w-full max-w-xl backdrop-blur-sm relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-20">
                      <step.icon className="w-32 h-32 text-accentmintgreen" />
                    </div>
                    <div className="relative z-10">
                      <span className="block font-heading text-9xl font-black text-transparent stroke-text opacity-20 mb-4" 
                            style={{ WebkitTextStroke: '2px #B9FBC0' }}>
                        {step.step}
                      </span>
                      <h3 className="font-heading text-3xl lg:text-4xl font-bold text-primary-foreground uppercase mb-4">
                        {step.title}
                      </h3>
                      <p className="font-paragraph text-lg text-primary-foreground/80 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                    <div className="absolute bottom-0 left-0 w-full h-1 bg-accentmintgreen transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);

  return (
    <div className="min-h-screen flex flex-col bg-background text-primary-foreground overflow-x-clip selection:bg-accentmintgreen selection:text-primary">
      <Header />
      
      {/* --- HERO SECTION --- */}
      <section ref={heroRef} className="relative w-full min-h-screen flex flex-col pt-20 lg:pt-0">
        <GridBackground />
        
        <div className="flex-grow grid grid-cols-1 lg:grid-cols-12 h-full relative z-10">
          {/* Left Column: Typography */}
          <div className="lg:col-span-7 flex flex-col justify-center px-6 lg:px-20 py-20 relative border-r border-accentmintgreen/10">
            <motion.div style={{ y: y1 }} className="relative z-20">
              <div className="inline-flex items-center gap-2 px-3 py-1 border border-accentmintgreen/30 rounded-full mb-8 bg-accentmintgreen/5 backdrop-blur-sm">
                <div className="w-2 h-2 rounded-full bg-accentmintgreen animate-pulse" />
                <span className="font-heading text-xs font-bold text-accentmintgreen tracking-widest uppercase">System Operational</span>
              </div>
              
              <h1 className="font-heading text-[12vw] lg:text-[7rem] font-black leading-[0.85] uppercase tracking-tighter mb-8 text-primary-foreground">
                Secure<br />
                <span className="text-transparent" style={{ WebkitTextStroke: '2px #fff' }}>Data</span><br />
                Platform
              </h1>
              
              <p className="font-paragraph text-lg lg:text-xl text-primary-foreground/70 max-w-xl mb-12 leading-relaxed border-l-2 border-accentmintgreen pl-6">
                Advanced PII Detection and De-Identification for Modern Organizations. 
                Automated privacy protection for your most sensitive datasets.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6">
                <Link to="/upload" className="group">
                  <Button 
                    size="lg" 
                    className="bg-accentmintgreen text-primary hover:bg-white font-heading uppercase tracking-wider font-bold px-10 h-16 text-lg rounded-none relative overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      Upload File <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </Button>
                </Link>
                <Link to="/about">
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="border border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 font-heading uppercase tracking-wider font-bold px-10 h-16 text-lg rounded-none backdrop-blur-sm"
                  >
                    Learn More
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Visual Abstract */}
          <div className="lg:col-span-5 relative min-h-[50vh] lg:min-h-auto overflow-hidden bg-secondary">
            <motion.div style={{ y: y2 }} className="absolute inset-0">
              <Image 
                src="https://static.wixstatic.com/media/4dc6c4_e99ff5bb71994a09b8277d8b4327f2c1~mv2.png?originWidth=1152&originHeight=576" 
                alt="Abstract data security visualization" 
                className="w-full h-full object-cover opacity-40 mix-blend-overlay"
                width={1200}
              />
            </motion.div>
            
            {/* Scanning Effect */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accentmintgreen/10 to-transparent h-[20%] w-full animate-scan pointer-events-none" />
            
            <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-background to-transparent">
              <div className="grid grid-cols-2 gap-4 font-mono text-xs text-accentmintgreen/60">
                <div>STATUS: MONITORING</div>
                <div className="text-right">ENCRYPTION: AES-256</div>
                <div>LATENCY: 12ms</div>
                <div className="text-right">UPTIME: 99.99%</div>
              </div>
            </div>
          </div>
        </div>
        
        <style>{`
          @keyframes scan {
            0% { top: -20%; }
            100% { top: 120%; }
          }
          .animate-scan {
            animation: scan 4s linear infinite;
          }
        `}</style>
      </section>

      <Marquee />

      {/* --- FEATURES SECTION (Bento Grid) --- */}
      <section className="py-32 px-6 lg:px-12 max-w-[120rem] mx-auto relative">
        <div className="mb-20 flex flex-col lg:flex-row items-end justify-between gap-8 border-b border-primary-foreground/10 pb-8">
          <AnimatedReveal>
            <h2 className="font-heading text-5xl lg:text-7xl font-black uppercase text-primary-foreground">
              Defense<br />
              <span className="text-secondary-foreground/50">Capabilities</span>
            </h2>
          </AnimatedReveal>
          <AnimatedReveal delay={200}>
            <p className="font-paragraph text-lg text-primary-foreground/70 max-w-md text-right lg:text-left">
              Our platform automatically detects and masks sensitive personal information across multiple data formats.
            </p>
          </AnimatedReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((feature, index) => (
            <AnimatedReveal key={feature.id} delay={index * 100} className="h-full">
              <div className="group relative h-full bg-secondary/10 border border-primary-foreground/10 hover:border-accentmintgreen transition-colors duration-300 p-8 flex flex-col overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity transform group-hover:scale-110 duration-500">
                  <feature.icon className="w-32 h-32 text-accentmintgreen" />
                </div>
                
                <div className="relative z-10 mt-auto">
                  <feature.icon className="w-10 h-10 text-accentmintgreen mb-6" />
                  <h3 className="font-heading text-2xl font-bold uppercase mb-4 text-primary-foreground group-hover:text-accentmintgreen transition-colors">
                    {feature.title}
                  </h3>
                  <p className="font-paragraph text-sm text-primary-foreground/70 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
                
                {/* Corner Accents */}
                <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-accentmintgreen opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-accentmintgreen opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-accentmintgreen opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-accentmintgreen opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </AnimatedReveal>
          ))}
        </div>
      </section>

      {/* --- STICKY PROCESS SECTION --- */}
      <StickyProcessSection />

      {/* --- VISUAL BREAK / IMAGE SECTION --- */}
      <section className="relative w-full h-[80vh] overflow-hidden">
        <div className="absolute inset-0">
          <Image 
            src="https://static.wixstatic.com/media/4dc6c4_bdb33e14fedd4a7fb792719e46faa499~mv2.png?originWidth=1920&originHeight=768" 
            alt="Security dashboard interface visualization" 
            className="w-full h-full object-cover"
            width={1920}
          />
          <div className="absolute inset-0 bg-primary/80 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>
        
        <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
          <AnimatedReveal>
            <div className="border border-accentmintgreen/30 bg-background/50 backdrop-blur-md p-12 lg:p-20 max-w-4xl mx-auto">
              <AlertTriangle className="w-16 h-16 text-accentmintgreen mx-auto mb-8 animate-pulse" />
              <h2 className="font-heading text-4xl lg:text-6xl font-black uppercase mb-6 text-primary-foreground">
                Zero Compromise Security
              </h2>
              <p className="font-paragraph text-xl text-primary-foreground/90 max-w-2xl mx-auto">
                Your data never leaves our encrypted environment. We process locally and securely, ensuring compliance with global privacy standards.
              </p>
            </div>
          </AnimatedReveal>
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="py-32 bg-secondary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
           <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
             <path d="M0 100 L100 0 L100 100 Z" fill="#B9FBC0" />
           </svg>
        </div>
        
        <div className="max-w-[120rem] mx-auto px-6 lg:px-12 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="lg:w-2/3">
              <AnimatedReveal>
                <h2 className="font-heading text-6xl lg:text-8xl font-black uppercase text-white mb-6 leading-none">
                  Ready to<br />
                  <span className="text-accentmintgreen">Secure?</span>
                </h2>
                <p className="font-paragraph text-xl text-white/80 max-w-xl">
                  Start securing sensitive personal information with our automated detection and masking platform today.
                </p>
              </AnimatedReveal>
            </div>
            
            <div className="lg:w-1/3 flex justify-end">
              <AnimatedReveal delay={200}>
                <Link to="/upload">
                  <Button 
                    size="lg" 
                    className="bg-accentmintgreen text-primary hover:bg-white hover:scale-105 transition-all duration-300 font-heading uppercase tracking-wider font-bold px-16 h-24 text-2xl rounded-none shadow-[8px_8px_0px_0px_rgba(0,0,0,0.3)]"
                  >
                    Get Started Now
                  </Button>
                </Link>
              </AnimatedReveal>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}