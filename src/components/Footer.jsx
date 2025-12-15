import React from 'react';
import { Gamepad2, Github, Twitter, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-dark-card border-t border-white/10">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Gamepad2 className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-white">Nexus 3D</span>
            </div>
            <p className="text-dark-muted max-w-sm">
              Experience the next generation of web-based gaming. Premium 3D titles accessible directly from your browser.
            </p>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Platform</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-dark-muted hover:text-primary transition-colors">Games</a></li>
              <li><a href="#" className="text-dark-muted hover:text-primary transition-colors">Pricing</a></li>
              <li><a href="#" className="text-dark-muted hover:text-primary transition-colors">Features</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Connect</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-dark-muted hover:text-primary transition-colors"><Github className="h-6 w-6" /></a>
              <a href="#" className="text-dark-muted hover:text-primary transition-colors"><Twitter className="h-6 w-6" /></a>
              <a href="#" className="text-dark-muted hover:text-primary transition-colors"><Linkedin className="h-6 w-6" /></a>
            </div>
          </div>
        </div>
        
        <div className="mt-8 border-t border-white/10 pt-8 flex justify-between items-center">
          <p className="text-base text-dark-muted">&copy; 2024 Nexus 3D Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;