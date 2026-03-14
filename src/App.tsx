import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { supabase } from './lib/supabase';
import ScannerSection from './components/ScannerSection';
import { DemoOne } from './components/ui/demo';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';

import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Lightning,
  Layout,
  TrendUp,
  CheckCircle,
  Star,
  CaretLeft,
  CaretRight,
  List,
  X,
  Play,
  ChatCircleText,
  RocketLaunch,
  IdentificationBadge,
  ShieldCheck,
  Monitor,
  UserCircle
} from '@phosphor-icons/react';

const Navbar = ({ session }: { session: any }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isDashboard = location.pathname === '/dashboard';
  const isAuthPage = location.pathname === '/login';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'py-4' : 'py-6'}`}>
      <div className="section-container">
        <div className="glass-nav rounded-full px-6 py-2.5 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 cursor-pointer group">
            <Lightning weight="fill" className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
            <span className="font-heading font-bold text-xl tracking-tight text-white">VoltFlow</span>
          </Link>

          {!isDashboard && !isAuthPage && (
            <div className="hidden md:flex items-center gap-10">
              {['Services', 'Our Work', 'Results'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(' ', '-')}`}
                  className="text-sm font-medium text-text-secondary hover:text-white transition-colors cursor-pointer relative group"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </div>
          )}

          <div className="hidden md:flex items-center gap-4">
            <Link 
              to={session ? "/dashboard" : "/login"} 
              className="btn-secondary px-6 py-2.5 text-sm flex items-center gap-2"
            >
              <UserCircle size={20} weight="bold" />
              {session ? 'Portal' : 'Client Login'}
            </Link>
            {!isDashboard && (
              <button className="btn-primary px-6 py-2.5 text-sm">
                Book a Call
              </button>
            )}
          </div>

          <button
            className="md:hidden text-white cursor-pointer p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} weight="bold" /> : <List size={24} weight="bold" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-6 right-6 mt-4 glass-card rounded-2xl p-6 flex flex-col gap-6 shadow-2xl"
          >
            {['Services', 'Our Work', 'Results'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className="text-base font-medium text-text-secondary hover:text-white transition-colors cursor-pointer"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <Link 
              to={session ? "/dashboard" : "/login"}
              className="btn-secondary py-4 text-base w-full flex items-center justify-center gap-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <UserCircle size={20} weight="bold" />
              {session ? 'Portal' : 'Client Login'}
            </Link>
            <button className="btn-primary py-4 text-base w-full">
              Book a Call
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1200px] h-[600px] bg-primary/10 blur-[120px] rounded-full -z-10 pointer-events-none" />

      <div className="section-container">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-primary text-xs font-bold uppercase tracking-wider mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Now accepting 2 new partners
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold mb-8 leading-[1.05]"
          >
            We Build <span className="text-primary italic">High-Voltage</span> Digital Experiences.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-text-secondary mb-10 max-w-2xl"
          >
            Transforming ambitious ideas into high-converting websites and AI-native products. Modern design that accelerates your growth.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <button className="btn-primary px-8 py-4 text-lg group">
              Start Your Project
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" weight="bold" />
            </button>
            <button className="btn-secondary px-8 py-4 text-lg group">
              View Our Work
            </button>
          </motion.div>

          {/* Social Proof Hook */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-16 flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500"
          >
            {['Meta', 'Stripe', 'Airbnb', 'Revolut'].map((brand) => (
              <span key={brand} className="text-xl font-heading font-bold tracking-tighter cursor-default">{brand}</span>
            ))}
          </motion.div>
        </div>

        {/* Visual Element: Floating Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, type: 'spring', damping: 20 }}
          className="mt-20 relative px-4"
        >
          <div className="glass-card rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(191,245,73,0.1)] border border-white/10 max-w-5xl mx-auto">
            <div className="bg-white/5 border-b border-white/10 px-4 py-3 flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500/50" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/50" />
              </div>
              <div className="mx-auto bg-white/5 rounded px-4 py-1 text-[10px] text-text-muted font-mono">
                voltflow.agency/case-study-01
              </div>
            </div>
            <div className="aspect-video bg-surface overflow-hidden group relative">
              <img
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2426"
                alt="VoltFlow Dashboard"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
            </div>
          </div>

          {/* Floating badges */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-6 -right-2 glass-card px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 border border-white/10"
          >
            <CheckCircle weight="fill" className="text-primary w-4 h-4" />
            Voted #1 UI Agency 2024
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const LogoTicker = () => {
  return (
    <section className="py-20 border-y border-white/5 bg-white/[0.01]">
      <div className="section-container">
        <p className="text-center text-text-muted text-sm font-medium uppercase tracking-[0.2em] mb-12">
          Powering the world's most ambitious teams
        </p>
        <div className="flex flex-wrap justify-center gap-12 md:gap-20 items-center opacity-40 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-500">
          {['Netflix', 'Stripe', 'Airbnb', 'Revolut', 'Coinbase'].map((brand) => (
            <span key={brand} className="text-2xl font-heading font-black tracking-tighter">{brand}</span>
          ))}
        </div>
      </div>
    </section>
  );
};

const ServicesSection = () => {
  const services = [
    {
      icon: <Monitor weight="duotone" className="w-10 h-10 text-primary" />,
      title: "Premium Web Design",
      desc: "We create immersive digital experiences that don't just look good—they convert. High-voltage aesthetics meeting pixel-perfect precision."
    },
    {
      icon: <RocketLaunch weight="duotone" className="w-10 h-10 text-primary" />,
      title: "AI Implementation",
      desc: "Integrate LLMs and AI-native features into your products. We build the future-proof infrastructure your brand needs to stay ahead."
    },
    {
      icon: <TrendUp weight="duotone" className="w-10 h-10 text-primary" />,
      title: "Growth Strategy",
      desc: "Data-driven funnels and conversion rate optimization (CRO) that turn traffic into a loyal, high-paying customer base."
    }
  ];

  return (
    <section id="services" className="py-32 relative">
      <div className="section-container">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-20">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-heading font-bold mb-6">
              Full-Stack <span className="text-primary italic">Creative</span> Power.
            </h2>
            <p className="text-text-secondary text-lg">
              We don't just build websites; we build growth engines. From initial strategy to final deployment, we handle the heavy lifting.
            </p>
          </div>
          <button className="btn-secondary px-8 py-4 mb-2">
            View All Services
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="glass-card p-10 rounded-3xl border border-white/10 group transition-all duration-300 hover:border-primary/30"
            >
              <div className="mb-8 p-4 bg-white/5 rounded-2xl inline-block group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-2xl font-heading font-bold mb-4">{service.title}</h3>
              <p className="text-text-secondary leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WorkSection = () => {
  const projects = [
    { title: "Lumina AI", category: "Web Design / SaaS", size: "tall", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800" },
    { title: "Velocity", category: "Brand Identity", size: "wide", image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=800" },
    { title: "Nexus", category: "Mobile App", size: "square", image: "https://images.unsplash.com/photo-1614332287897-cdc485fa562d?auto=format&fit=crop&q=80&w=800" },
    { title: "Aether", category: "E-Commerce", size: "square", image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800" }
  ];

  return (
    <section id="our-work" className="py-32 bg-white/[0.01]">
      <div className="section-container">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-heading font-bold mb-6">Selected <span className="text-primary italic">Works</span>.</h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            A small collection of big ideas. We partner with innovators to build digital products that matter.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 0.98 }}
              className={`glass-card rounded-3xl overflow-hidden group relative cursor-pointer ${
                project.size === 'tall' ? 'md:row-span-2' : project.size === 'wide' ? 'md:col-span-2' : ''
              }`}
            >
              <img
                src={project.image}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <span className="text-primary text-xs font-bold uppercase tracking-widest mb-2 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                  {project.category}
                </span>
                <h3 className="text-2xl font-heading font-bold">{project.title}</h3>
              </div>
              <div className="absolute top-8 right-8 p-3 rounded-full bg-white/10 opacity-0 group-hover:opacity-100 transition-all scale-50 group-hover:scale-100">
                <ArrowRight className="w-5 h-5" weight="bold" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const TestimonialsSection = () => {
  return (
    <section id="results" className="py-32 relative overflow-hidden">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <div className="flex gap-1 mb-6">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} weight="fill" className="text-primary w-5 h-5" />
              ))}
            </div>
            <h2 className="text-4xl md:text-6xl font-heading font-bold mb-8">
              Trust is <span className="text-primary italic">Everything</span>.
            </h2>
            <div className="glass-card p-10 rounded-3xl border border-white/10 relative">
              <ChatCircleText weight="fill" className="absolute -top-6 -right-6 w-16 h-16 text-primary/10" />
              <p className="text-xl md:text-2xl leading-relaxed mb-8 italic">
                "VoltFlow didn't just redesign our site; they reimagined our entire digital presence. Our conversion rates spiked by 40% within the first month. Incredible team."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white/10 overflow-hidden border border-white/20">
                  <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200" alt="Sarah Jenkins" className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="font-bold">Sarah Jenkins</p>
                  <p className="text-text-secondary text-sm">CEO, Lumina AI</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="glass-card p-8 rounded-2xl text-center">
              <p className="text-4xl font-heading font-bold text-primary mb-2">40%</p>
              <p className="text-text-secondary text-sm font-medium">Avg. Conversion Lift</p>
            </div>
            <div className="glass-card p-8 rounded-2xl text-center">
              <p className="text-4xl font-heading font-bold text-primary mb-2">120+</p>
              <p className="text-text-secondary text-sm font-medium">Projects Delivered</p>
            </div>
            <div className="glass-card p-8 rounded-2xl text-center">
              <p className="text-4xl font-heading font-bold text-primary mb-2">15M+</p>
              <p className="text-text-secondary text-sm font-medium">Users Impacted</p>
            </div>
            <div className="glass-card p-8 rounded-2xl text-center">
              <p className="text-4xl font-heading font-bold text-primary mb-2">12</p>
              <p className="text-text-secondary text-sm font-medium">Design Awards</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ProcessSection = () => {
  const steps = [
    { title: "Discovery", desc: "Understanding your vision, business goals, and target audience in-depth." },
    { title: "Design", desc: "Crafting a bespoke visual identity and high-performance UI/UX systems." },
    { title: "Voltage", desc: "The 'Volt' phase—turning designs into interactive, high-speed reality." }
  ];

  return (
    <section className="py-32 relative overflow-hidden">
      <div className="section-container">
        <h2 className="text-4xl md:text-6xl font-heading font-bold text-center mb-20">The <span className="text-primary italic">Process</span>.</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 relative">
          <div className="hidden md:block absolute top-[50px] left-0 w-full h-0.5 bg-white/5 -z-10" />
          {steps.map((step, i) => (
            <div key={i} className="flex flex-col items-center text-center group">
              <div className="w-24 h-24 rounded-full glass-card flex items-center justify-center font-heading font-bold text-3xl mb-8 border border-white/10 group-hover:border-primary/50 group-hover:bg-primary group-hover:text-black transition-all duration-500">
                0{i + 1}
              </div>
              <h3 className="text-2xl font-heading font-bold mb-4">{step.title}</h3>
              <p className="text-text-secondary">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactSection = () => {
  return (
    <section id="contact" className="py-32 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 blur-[150px] rounded-full -z-10" />
      <div className="section-container text-center max-w-3xl mx-auto">
        <RocketLaunch weight="fill" className="w-16 h-16 text-primary mx-auto mb-10" />
        <h2 className="text-4xl md:text-7xl font-heading font-bold mb-8 tracking-tighter">
          Ready to <span className="text-primary italic">Amp Up</span> Your Brand?
        </h2>
        <p className="text-text-secondary text-lg mb-12">
          Stop settling for average. Choose your preferred way to start the conversation and let's build something extraordinary.
        </p>
        <DemoOne />
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-20 border-t border-white/5 bg-black/50">
      <div className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <Lightning weight="fill" className="w-6 h-6 text-primary" />
              <span className="font-heading font-bold text-xl tracking-tight text-white">VoltFlow</span>
            </div>
            <p className="text-text-secondary text-sm leading-relaxed">
              High-voltage digital experiences for ambitious brands. Built with passion in San Francisco.
            </p>
          </div>
          <div>
            <h4 className="font-heading font-bold mb-6">Company</h4>
            <div className="flex flex-col gap-4 text-sm text-text-secondary">
              <a href="#services" className="hover:text-primary transition-colors cursor-pointer">Services</a>
              <a href="#our-work" className="hover:text-primary transition-colors cursor-pointer">Our Work</a>
              <a href="#results" className="hover:text-primary transition-colors cursor-pointer">Process</a>
            </div>
          </div>
          <div>
            <h4 className="font-heading font-bold mb-6">Legal</h4>
            <div className="flex flex-col gap-4 text-sm text-text-secondary">
              <span className="hover:text-primary transition-colors cursor-pointer">Privacy Policy</span>
              <span className="hover:text-primary transition-colors cursor-pointer">Terms of Service</span>
            </div>
          </div>
          <div>
            <h4 className="font-heading font-bold mb-6">Follow Us</h4>
            <div className="flex flex-col gap-4 text-sm text-text-secondary">
              <span className="hover:text-primary transition-colors cursor-pointer">Twitter / X</span>
              <span className="hover:text-primary transition-colors cursor-pointer">LinkedIn</span>
              <span className="hover:text-primary transition-colors cursor-pointer">Instagram</span>
            </div>
          </div>
        </div>
        <div className="pt-8 border-t border-white/5 flex md:flex-row justify-between items-center gap-4 text-xs text-text-muted font-medium">
          <p>© 2024 VoltFlow Design Agency. All rights reserved.</p>
          <p>Built with ❤️ for Performance</p>
        </div>
      </div>
    </footer>
  );
};

const LandingPage = () => (
  <main>
    <Hero />
    <LogoTicker />
    <ServicesSection />
    <WorkSection />
    <ProcessSection />
    <TestimonialsSection />
    <ScannerSection />
    <ContactSection />
  </main>
);

export default function App() {
  const [session, setSession] = useState<any>(null);
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
    <div className="min-h-screen bg-background text-white selection:bg-primary selection:text-black overflow-x-hidden">
      <Navbar session={session} />
      
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route 
          path="/login" 
          element={
            <div className="pt-32 pb-20 px-6">
              <Auth onSuccess={() => navigate('/dashboard')} />
            </div>
          } 
        />
        <Route 
          path="/dashboard" 
          element={
            session ? (
              <div className="pt-24">
                <Dashboard />
              </div>
            ) : (
              <div className="pt-32 pb-20 px-6">
                <Auth onSuccess={() => navigate('/dashboard')} />
              </div>
            )
          } 
        />
      </Routes>

      <Footer />
    </div>
  );
}
