"use client";

import { useEffect, useState } from 'react';

export function Footer() {
  const [viewCount, setViewCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const updateViewCount = async () => {
      try {
        setIsLoading(true);
        
        // Try multiple free APIs for reliability
        const apis = [
          'https://api.countapi.xyz/hit/teamkohinoor-periodictable/views',
          'https://counter5.tech/teamkohinoor/periodictable'
        ];
        
        let success = false;
        
        for (const api of apis) {
          try {
            const response = await fetch(api);
            if (response.ok) {
              const data = await response.json();
              if (data && (data.value || data.count)) {
                setViewCount(data.value || data.count);
                success = true;
                break;
              }
            }
          } catch (e) {
            continue; // Try next API
          }
        }
        
        if (!success) {
          throw new Error('All APIs failed');
        }
        
      } catch (error) {
        // Ultimate fallback - Firebase or similar (agar aapke paas hai)
        console.log('Using enhanced local storage');
        let count = localStorage.getItem('enhancedViewCount');
        if (!count) count = '0';
        const newCount = parseInt(count) + 1;
        localStorage.setItem('enhancedViewCount', newCount.toString());
        setViewCount(newCount);
      } finally {
        setIsLoading(false);
      }
    };

    updateViewCount();
  }, []);

  return (
    <footer className="border-t border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 py-6 text-center text-muted-foreground text-sm z-10 relative">
      <div className="container">
        <div className="mb-2">
          <p>© {new Date().getFullYear()} All Rights Reserved by Team Kohinoor</p>
          <p>VIPIN, SAKSHAM | TEAM KOHINOOR</p>
        </div>
      </div>

      <div className="view-counter">
        <span className="eye-icon">👁️</span>
        <span>
          {isLoading ? (
            "Counting..."
          ) : (
            <>
              Views: <span className="view-count">{viewCount.toLocaleString()}</span>
            </>
          )}
        </span>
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
