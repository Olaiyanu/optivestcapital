import React, { useState, useEffect, useCallback } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, ArrowRight, Twitter, Linkedin, Facebook, Github, ChevronLeft, ChevronRight } from 'lucide-react';
import { PLANS, TESTIMONIALS, FAQS } from '../constants';
import Button from '../components/Button';
import PricingCard from '../components/PricingCard';
import TestimonialCard from '../components/TestimonialCard';
import Accordion from '../components/Accordion';
import ThemeToggle from '../components/ThemeToggle';
import AnimatedContainer from '../components/AnimatedContainer';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  const navLinks = [
    { name: 'Home', id: 'hero' },
    { name: 'Features', id: 'features' },
    { name: 'Testimonials', id: 'testimonials' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <nav className="fixed w-full z-50 bg-white/80 dark:bg-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-white font-bold text-xl">O</span>
            </div>
            <span className="text-xl font-bold text-slate-900 dark:text-white">Optivest</span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={`#${link.id}`}
                  onClick={(e) => scrollToSection(e, link.id)}
                  className="text-slate-600 dark:text-slate-300 hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <ThemeToggle />
            <NavLink to="/admin/dashboard">
              <Button size="sm">Dashboard Demo</Button>
            </NavLink>
          </div>

          <div className="md:hidden flex items-center gap-4">
             <ThemeToggle />
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600 dark:text-slate-300 hover:text-primary">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="md:hidden bg-white dark:bg-dark border-t border-slate-200 dark:border-slate-800"
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={`#${link.id}`}
                onClick={(e) => scrollToSection(e, link.id)}
                className="text-slate-600 dark:text-slate-300 hover:text-primary block px-3 py-2 rounded-md text-base font-medium"
              >
                {link.name}
              </a>
            ))}
            <NavLink to="/admin/dashboard" onClick={() => setIsOpen(false)} className="w-full text-left block px-3 py-2">
              <Button className="w-full justify-center">Go to Dashboard</Button>
            </NavLink>
          </div>
        </motion.div>
      )}
    </nav>
  );
};

const Hero: React.FC = () => (
  <section id="hero" className="pt-32 pb-12 md:pt-40 md:pb-20 px-4 overflow-hidden">
    <div className="max-w-7xl mx-auto text-center relative z-10">
      <AnimatedContainer>
        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-6">
          The Future of <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Finance Management</span>
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-600 dark:text-slate-300 mb-10">
          Simplify your financial operations with our comprehensive dashboard. Track, analyze, and optimize your assets in real-time.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <NavLink to="/admin/dashboard">
            <Button size="lg" icon={<ArrowRight size={20} />} variant="primary">Get Started</Button>
          </NavLink>
          <Button variant="outline" size="lg">View Demo</Button>
        </div>
      </AnimatedContainer>
      
      <AnimatedContainer delay={0.4} className="mt-16 relative">
        <div className="absolute inset-0 bg-gradient-to-t from-slate-50 dark:from-dark via-transparent to-transparent z-10 h-full w-full pointer-events-none"></div>
        <img 
          src="https://picsum.photos/1200/600" 
          alt="Dashboard Preview" 
          className="rounded-xl shadow-2xl border border-slate-200 dark:border-slate-800 mx-auto transform hover:scale-[1.02] transition-transform duration-500"
        />
      </AnimatedContainer>
    </div>
  </section>
);

const Features: React.FC = () => {
    const features = [
        { title: "Real-time Analytics", desc: "Monitor your data as it happens with our live updating charts." },
        { title: "Secure Vault", desc: "Bank-grade encryption keeping your financial data safe." },
        { title: "Global Payments", desc: "Accept and send payments worldwide with low fees." },
    ];
    return (
        <section id="features" className="py-20 bg-white dark:bg-dark-2">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <AnimatedContainer className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Why Optivest?</h2>
                    <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">Everything you need to manage your capital.</p>
                </AnimatedContainer>
                <div className="grid md:grid-cols-3 gap-8">
                    {features.map((f, i) => (
                        <AnimatedContainer key={i} delay={i * 0.2}>
                            <div className="p-6 bg-slate-50 dark:bg-dark rounded-xl border border-slate-100 dark:border-slate-700 hover:border-primary transition-colors">
                                <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                                    <div className="h-6 w-6 bg-primary rounded-full"></div>
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{f.title}</h3>
                                <p className="text-slate-600 dark:text-slate-400">{f.desc}</p>
                            </div>
                        </AnimatedContainer>
                    ))}
                </div>
            </div>
        </section>
    )
}

const Pricing: React.FC = () => (
  <section id="pricing" className="py-20 bg-slate-50 dark:bg-dark transition-colors">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <AnimatedContainer className="text-center mb-16">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Simple, Transparent Pricing</h2>
        <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">Choose the plan that's right for your business.</p>
      </AnimatedContainer>
      <div className="grid md:grid-cols-3 gap-8">
        {PLANS.map((plan, index) => (
          <AnimatedContainer key={plan.id} delay={index * 0.2}>
            <PricingCard plan={plan} />
          </AnimatedContainer>
        ))}
      </div>
    </div>
  </section>
);

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(3);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      let newItems = 3;
      if (window.innerWidth < 768) {
        newItems = 1;
      } else if (window.innerWidth < 1024) {
        newItems = 2;
      }
      setItemsPerPage(newItems);
      // Clamp index on resize to ensure we don't show empty space
      setCurrentIndex(prev => {
        const max = Math.max(0, TESTIMONIALS.length - newItems);
        return Math.min(prev, max);
      });
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = Math.max(0, TESTIMONIALS.length - itemsPerPage);

  const nextTestimonial = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextTestimonial, 4000);
    return () => clearInterval(interval);
  }, [nextTestimonial, isPaused]);

  return (
    <section id="testimonials" className="py-20 bg-white dark:bg-dark-2 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedContainer className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Trusted by Industry Leaders</h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">See what our customers are saying.</p>
        </AnimatedContainer>

        <div 
          className="relative group"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Scroll Buttons */}
          <button 
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 -ml-4 md:-ml-12 z-20 p-2 rounded-full bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 shadow-lg border border-slate-200 dark:border-slate-700 hover:text-primary dark:hover:text-primary transition-colors focus:outline-none"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={24} />
          </button>
          
          <button 
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 -mr-4 md:-mr-12 z-20 p-2 rounded-full bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 shadow-lg border border-slate-200 dark:border-slate-700 hover:text-primary dark:hover:text-primary transition-colors focus:outline-none"
            aria-label="Next testimonial"
          >
            <ChevronRight size={24} />
          </button>

          {/* Carousel Track */}
          <div className="overflow-hidden px-1">
            <motion.div 
              className="flex"
              animate={{ x: `-${currentIndex * (100 / itemsPerPage)}%` }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              {TESTIMONIALS.map((t) => (
                <div 
                  key={t.id} 
                  style={{ width: `${100 / itemsPerPage}%` }} 
                  className="flex-shrink-0 px-4"
                >
                   <div className="h-full">
                      <TestimonialCard testimonial={t} />
                   </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
        
        {/* Indicators */}
        <div className="flex justify-center mt-8 gap-2">
          {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === currentIndex 
                  ? 'w-8 bg-primary' 
                  : 'w-2 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400 dark:hover:bg-slate-600'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQ: React.FC = () => (
  <section id="faq" className="py-20 bg-slate-50 dark:bg-dark transition-colors">
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      <AnimatedContainer className="text-center mb-16">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Frequently Asked Questions</h2>
      </AnimatedContainer>
      <div className="space-y-2">
        {FAQS.map((faq, index) => (
          <AnimatedContainer key={index} delay={index * 0.1}>
            <Accordion question={faq.question} answer={faq.answer} />
          </AnimatedContainer>
        ))}
      </div>
    </div>
  </section>
);

const CTA: React.FC = () => (
  <section className="py-20 relative overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-90 dark:opacity-80"></div>
    <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
      <AnimatedContainer>
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to Optimize Your Capital?</h2>
        <p className="text-xl text-white/90 mb-10">Join thousands of companies using Optivest to manage their finances.</p>
        <NavLink to="/admin/dashboard">
          <Button variant="white" size="lg">Get Started Now</Button>
        </NavLink>
      </AnimatedContainer>
    </div>
  </section>
);

const Footer: React.FC = () => (
  <footer id="contact" className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
      <div className="col-span-2 md:col-span-1">
        <div className="flex items-center gap-2 mb-4">
           <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-white font-bold text-xl">O</span>
            </div>
          <span className="text-xl font-bold text-white">Optivest</span>
        </div>
        <p className="text-sm text-slate-400">Making finance simple, secure, and smart for everyone.</p>
      </div>
      <div>
        <h4 className="text-white font-semibold mb-4">Product</h4>
        <ul className="space-y-2 text-sm">
          <li><a href="#" className="hover:text-primary transition-colors">Features</a></li>
          <li><a href="#" className="hover:text-primary transition-colors">Pricing</a></li>
          <li><a href="#" className="hover:text-primary transition-colors">Security</a></li>
        </ul>
      </div>
      <div>
        <h4 className="text-white font-semibold mb-4">Company</h4>
        <ul className="space-y-2 text-sm">
          <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
          <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
          <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
        </ul>
      </div>
      <div>
        <h4 className="text-white font-semibold mb-4">Connect</h4>
        <div className="flex space-x-4">
          <a href="#" className="hover:text-primary transition-colors"><Twitter size={20} /></a>
          <a href="#" className="hover:text-primary transition-colors"><Linkedin size={20} /></a>
          <a href="#" className="hover:text-primary transition-colors"><Facebook size={20} /></a>
          <a href="#" className="hover:text-primary transition-colors"><Github size={20} /></a>
        </div>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-slate-800 text-center text-sm">
      &copy; {new Date().getFullYear()} Optivest Capital. All rights reserved.
    </div>
  </footer>
);

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-dark transition-colors">
      <Navbar />
      <Hero />
      <Features />
      <Pricing />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </div>
  );
};

export default LandingPage;