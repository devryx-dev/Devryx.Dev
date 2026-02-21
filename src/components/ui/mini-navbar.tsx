"use client";

import React from 'react';

export function Navbar() {

  const navLinks = [
    { href: '#what-we-build', text: 'Services' },
    { href: '#selected-work', text: 'Work' },
    { href: '#our-process', text: 'Process' },
    { href: '#testimonials', text: 'Testimonials' },
    { href: '#contact', text: 'Contact' },
  ];

  return (
    <nav className="hidden md:flex absolute left-1/2 -translate-x-1/2">
        <div className="flex items-center space-x-6 text-sm p-3 backdrop-blur-sm border border-[#333] bg-[#1f1f1f57] rounded-full">
            {navLinks.map((link) => (
                <a key={link.text} href={link.href} className="text-gray-300 hover:text-primary transition-colors">
                {link.text}
                </a>
            ))}
        </div>
    </nav>
  );
}
