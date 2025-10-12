"use client";

import { useEffect, useState } from 'react';

export function Footer() {
  const [viewCount, setViewCount] = useState(0);

  useEffect(() => {
    // Client-side pe hi chalega
    if (typeof window !== 'undefined') {
      let count = localStorage.getItem('pageViewCount');
      if (!count) {
        count = '0';
      }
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
        
        {/* View Counter - Footer ke andar */}
        <div className="view-counter">
          <span className="eye-icon">👁️</span>
          <span>Views: <span className="view-count">{viewCount.toLocaleString()}</span></span>
        </div>
      </div>

      <style jsx>{`
        .view-counter {
          position: fixed;
          bottom: 15px;
          left: 15px;
          background: rgba(0, 0, 0, 0.7);
          color: #ffd700;
          padding: 8px 15px;
          border-radius: 20px;
          font-size: 0.9em;
          z-index: 50;
          display: flex;
          align-items: center;
          gap: 8px;
          box-shadow: 0 0 10px rgba(255, 215, 0, 0.5);
          backdrop-filter: blur(5px);
          border: 1px solid rgba(255, 215, 0, 0.3);
          animation: viewCounterGlow 3s infinite alternate;
        }

        @keyframes viewCounterGlow {
          0% { box-shadow: 0 0 5px rgba(255, 215, 0, 0.5); }
          100% { box-shadow: 0 0 15px rgba(255, 215, 0, 0.8); }
        }

        .view-counter .eye-icon {
          font-size: 1.2em;
          animation: blink 4s infinite;
        }

        @keyframes blink {
          0%, 45%, 55%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }

        .view-count {
          font-weight: bold;
          color: #ffa500;
          text-shadow: 0 0 5px rgba(255, 165, 0, 0.5);
        }

        @media (max-width: 600px) {
          .view-counter {
            font-size: 0.8em;
            padding: 6px 12px;
          }
        }
      `}</style>
    </footer>
  );
}
