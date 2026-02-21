"use client";

import React, { useState, useEffect, useRef } from 'react';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [headerShapeClass, setHeaderShapeClass] = useState('rounded-full');
  const shapeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (shapeTimeoutRef.current) {
      clearTimeout(shapeTimeoutRef.current);
    }

    if (isOpen) {
      setHeaderShapeClass('rounded-xl');
    } else {
      shapeTimeoutRef.current = setTimeout(() => {
        setHeaderShapeClass('rounded-full');
      }, 300);
    }

    return () => {
      if (shapeTimeoutRef.current) {
        clearTimeout(shapeTimeoutRef.current);
      }
    };
  }, [isOpen]);

  return (
    <header className={`fixed top-6 left-1/2 transform -translate-x-1/2 z-20
                       flex flex-col items-center
                       pl-6 pr-6 py-3 backdrop-blur-sm
                       ${headerShapeClass}
                       border border-[#333] bg-[#1f1f1f57]
                       w-auto
                       transition-[border-radius] duration-300 ease-in-out`}>

      <div className="flex items-center justify-center">
        <nav className="flex items-center space-x-6 text-sm">
          <a href="#" className="text-gray-300 hover:text-primary transition-colors">Services</a>
          <a href="#" className="text-gray-300 hover:text-primary transition-colors">Portfolio</a>
          <a href="#" className="text-gray-300 hover:text-primary transition-colors">Contact</a>
        </nav>
      </div>
    </header>
  );
}
