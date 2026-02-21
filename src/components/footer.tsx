"use client";

import React from 'react';
import { Github, Linkedin, Twitter } from 'lucide-react';

const Footer = () => {
  const socialLinks = [
    { name: 'GitHub', href: '#', icon: Github },
    { name: 'LinkedIn', href: '#', icon: Linkedin },
    { name: 'Twitter', href: '#', icon: Twitter },
  ];

  const navLinks = [
    { 
      title: 'Navigation', 
      links: [
        { href: '#what-we-build', text: 'Services' },
        { href: '#selected-work', text: 'Work' },
        { href: '#our-process', text: 'Process' },
        { href: '#testimonials', text: 'Testimonials' },
        { href: '#contact', text: 'Contact' }
      ] 
    },
    { 
      title: 'Legal', 
      links: [
        { href: '#', text: 'Privacy Policy' }, 
        { href: '#', text: 'Terms of Service' },
      ] 
    },
  ];

  return (
    <footer className="bg-[#080808] border-t border-white/10">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Branding Area */}
          <div className="md:col-span-4">
            <a href="#" className="text-2xl font-bold text-foreground">
              Devryx<span className="text-primary">.dev</span>
            </a>
            <p className="mt-4 text-base text-muted-foreground">
              Engineering high-performance digital experiences.
            </p>
            <div className="mt-6 flex space-x-6">
              {socialLinks.map((item) => (
                <a key={item.name} href={item.href} className="text-muted-foreground hover:text-primary transition-colors">
                  <span className="sr-only">{item.name}</span>
                  <item.icon className="h-6 w-6" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Area */}
          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
            {navLinks.map((column) => (
              <div key={column.title}>
                <h3 className="text-sm font-semibold leading-6 text-foreground">{column.title}</h3>
                <ul role="list" className="mt-6 space-y-4">
                  {column.links.map((link) => (
                    <li key={link.text}>
                      <a href={link.href} className="text-sm leading-6 text-muted-foreground hover:text-primary transition-colors">
                        {link.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 border-t border-white/10 pt-8">
          <p className="text-center text-xs leading-5 text-muted-foreground">
            &copy; {new Date().getFullYear()} Devryx.dev. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
