"use client";

import { useEffect, useState } from 'react';

export function Footer() {
  const [viewCount, setViewCount] = useState(0);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      let count = localStorage.getItem('pageViewCount');
      if (!count) count = '0';
      const newCount = parseInt(count) + 1;
      localStorage.setItem('pageViewCount', newCount.toString());
      setViewCount(newCount);
    }
  }, []);

  return (
    <footer className="border-t border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 py-4 text-center text-muted-foreground text-sm z-10 relative">
      <div className="container">
        <p>© {new Date().getFullYear()} All Rights Reserved by Team Kohinoor</p>
        <p>VIPIN,SAKSHAM|TEAM KOHINOOR</p>
      </div>
      
      {/* View Counter - Simple Version */}
      <div style={{
        position: 'fixed',
        bottom: '15px',
        left: '15px',
        background: 'rgba(0,0,0,0.7)',
        color: '#ffd700',
        padding: '8px 15px',
        borderRadius: '20px',
        fontSize: '14px',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        gap: '8px'
      }}>
        <span>👁️</span>
        <span>Views: <span style={{fontWeight: 'bold', color: '#ffa500'}}>{viewCount}</span></span>
      </div>
    </footer>
  );
  }
