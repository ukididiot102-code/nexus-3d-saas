import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Hero3D from '../components/Hero3D';
import { Play, Shield, Zap, Layers } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen bg-dark-bg flex flex-col relative overflow-x-hidden">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 sm:px-6 lg:px-8">
        <Hero3D />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="lg:w-1/2">
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-6">
              Next Level <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-500 text-glow">3D Gaming</span>
            </h1>
            <p className="text-xl text-dark-muted mb-8 max-w-lg">
              Access a premium library of browser-based 3D games. No downloads, high performance, instant play.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/register" className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-white bg-primary hover:bg-primary-hover md:text-lg shadow-lg shadow-primary/30 transition-all transform hover:scale-105">
                <Play className="w-5 h-5 mr-2" /> Play Now
              </Link>
              <a href="#pricing" className="inline-flex items-center justify-center px-8 py-3 border border-white/10 text-base font-medium rounded-full text-white bg-white/5 hover:bg-white/10 md:text-lg backdrop-blur-sm transition-all">
                View Plans
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-dark-bg relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Why Nexus 3D?</h2>
            <p className="text-dark-muted max-w-2xl mx-auto">Experience the future of web gaming with our cutting-edge platform features.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-dark-card p-8 rounded-2xl border border-white/5 hover:border-primary/50 transition-all hover:-translate-y-1">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-6 text-primary">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Instant Access</h3>
              <p className="text-dark-muted">No downloads or installations required. Stream games directly in your browser with near-zero latency.</p>
            </div>
            
            <div className="bg-dark-card p-8 rounded-2xl border border-white/5 hover:border-primary/50 transition-all hover:-translate-y-1">
              <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center mb-6 text-purple-400">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Premium Library</h3>
              <p className="text-dark-muted">Curated collection of high-fidelity 3D games across multiple genres, updated weekly.</p>
            </div>
            
            <div className="bg-dark-card p-8 rounded-2xl border border-white/5 hover:border-primary/50 transition-all hover:-translate-y-1">
              <div className="w-12 h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center mb-6 text-emerald-400">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Secure & Private</h3>
              <p className="text-dark-muted">Enterprise-grade security keeps your account and progress safe. Play with peace of mind.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-dark-card/30 relative z-10 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Simple Pricing</h2>
            <p className="text-dark-muted max-w-2xl mx-auto">Choose the plan that fits your gaming style.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Free Tier */}
            <div className="bg-dark-bg p-8 rounded-2xl border border-white/10 flex flex-col">
              <h3 className="text-xl font-bold text-white mb-2">Starter</h3>
              <div className="text-4xl font-bold text-white mb-6">$0<span className="text-base text-dark-muted font-normal">/mo</span></div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-center text-dark-muted"><span className="w-2 h-2 bg-primary rounded-full mr-3"></span>Access to 5 free games</li>
                <li className="flex items-center text-dark-muted"><span className="w-2 h-2 bg-primary rounded-full mr-3"></span>Standard quality</li>
                <li className="flex items-center text-dark-muted"><span className="w-2 h-2 bg-primary rounded-full mr-3"></span>Community support</li>
              </ul>
              <Link to="/register" className="w-full py-3 px-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-white font-medium text-center transition-colors">
                Start Free
              </Link>
            </div>

            {/* Pro Tier */}
            <div className="bg-gradient-to-b from-primary/10 to-dark-bg p-8 rounded-2xl border border-primary/50 flex flex-col relative transform md:-translate-y-4 shadow-xl shadow-primary/10">
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">Most Popular</div>
              <h3 className="text-xl font-bold text-white mb-2">Pro Gamer</h3>
              <div className="text-4xl font-bold text-white mb-6">$12<span className="text-base text-dark-muted font-normal">/mo</span></div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-center text-white"><span className="w-2 h-2 bg-primary rounded-full mr-3"></span>Unlimited game access</li>
                <li className="flex items-center text-white"><span className="w-2 h-2 bg-primary rounded-full mr-3"></span>HD Streaming quality</li>
                <li className="flex items-center text-white"><span className="w-2 h-2 bg-primary rounded-full mr-3"></span>Priority support</li>
                <li className="flex items-center text-white"><span className="w-2 h-2 bg-primary rounded-full mr-3"></span>No ads</li>
              </ul>
              <Link to="/register" className="w-full py-3 px-4 bg-primary hover:bg-primary-hover rounded-lg text-white font-medium text-center transition-colors shadow-lg shadow-primary/25">
                Get Pro
              </Link>
            </div>

            {/* Ultimate Tier */}
            <div className="bg-dark-bg p-8 rounded-2xl border border-white/10 flex flex-col">
              <h3 className="text-xl font-bold text-white mb-2">Elite</h3>
              <div className="text-4xl font-bold text-white mb-6">$29<span className="text-base text-dark-muted font-normal">/mo</span></div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-center text-dark-muted"><span className="w-2 h-2 bg-primary rounded-full mr-3"></span>Everything in Pro</li>
                <li className="flex items-center text-dark-muted"><span className="w-2 h-2 bg-primary rounded-full mr-3"></span>4K Ultra HD quality</li>
                <li className="flex items-center text-dark-muted"><span className="w-2 h-2 bg-primary rounded-full mr-3"></span>Early access to betas</li>
                <li className="flex items-center text-dark-muted"><span className="w-2 h-2 bg-primary rounded-full mr-3"></span>Exclusive in-game items</li>
              </ul>
              <Link to="/register" className="w-full py-3 px-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-white font-medium text-center transition-colors">
                Go Elite
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;