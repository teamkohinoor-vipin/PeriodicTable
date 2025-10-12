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
    <footer className="border-t border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 py-6 text-center text-muted-foreground text-sm z-10 relative">
      <div className="container">
        {/* Text Content - Upar */}
        <div className="mb-2">
          <p>© {new Date().getFullYear()} All Rights Reserved by Team Kohinoor</p>
          <p>VIPIN, SAKSHAM | TEAM KOHINOOR</p>
        </div>
      </div>

      {/* View Counter - Niche Left Side */}
      <div className="view-counter">
        <span className="eye-icon">👁️</span>
        <span>Views: <span className="view-count">{viewCount.toLocaleString()}</span></span>
      </div>

      <style jsx>{`
        .view-counter {
          position: absolute;
          bottom: 10px;
          left: 20px;
          background: rgba(0, 0, 0, 0.7);
          color: #ffd700;
          padding: 6px 12px;
          border-radius: 15px;
          font-size: 0.8em;
          z-index: 50;
          display: flex;
          align-items: center;
          gap: 6px;
          box-shadow: 0 0 8px rgba(255, 215, 0, 0.5);
          backdrop-filter: blur(5px);
          border: 1px solid rgba(255, 215, 0, 0.3);
        }

        .view-counter .eye-icon {
          font-size: 1.1em;
        }

        .view-count {
          font-weight: bold;
          color: #ffa500;
        }

        @media (max-width: 600px) {
          .view-counter {
            font-size: 0.7em;
            padding: 5px 10px;
            bottom: 8px;
            left: 15px;
          }
        }
      `}</style>
    </footer>
  );
}
