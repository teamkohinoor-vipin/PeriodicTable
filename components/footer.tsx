"use client";

import { useEffect, useState } from 'react';

export function Footer() {
  const [viewCount, setViewCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const updateGlobalCounter = async () => {
      try {
        setIsLoading(true);
        
        const API_KEY = '8H0s6/uAISRLVV24Ao1dPQ==mawZbuZNDAh27p7q';
        
        // Better Counter ID - more unique
        const COUNTER_ID = 'teamkohinoor-periodic-table-v1';
        
        const response = await fetch(
          `https://api.api-ninjas.com/v1/counter?id=${COUNTER_ID}&hit=true`,
          {
            headers: {
              'X-Api-Key': API_KEY,
            },
          }
        );

        if (!response.ok) throw new Error('API failed');

        const data = await response.json();
        setViewCount(data.value);
        
      } catch (err) {
        console.error('Global counter failed');
        // Local fallback
        let localCount = localStorage.getItem('localCounter');
        if (!localCount) localCount = '1';
        const newCount = parseInt(localCount) + 1;
        localStorage.setItem('localCounter', newCount.toString());
        setViewCount(newCount);
      } finally {
        setIsLoading(false);
      }
    };

    updateGlobalCounter();
  }, []);

  return (
    <footer className="border-t border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 py-6 text-center text-muted-foreground text-sm z-10 relative">
      <div className="container">
        <div className="mb-2">
          <p>© {new Date().getFullYear()} All Rights Reserved by Team Kohinoor</p>
          <p>VIPIN, SAKSHAM | TEAM KOHINOOR</p>
        </div>

        {/* Global View Counter */}
        <div className="mt-4 flex justify-center">
          <div className="view-counter">
            <span className="eye-icon">👁️</span>
            <span>
              {isLoading ? (
                "Loading views..."
              ) : (
                <>
                  Global Views: <span className="view-count">{viewCount.toLocaleString()}</span>
                </>
              )}
            </span>
          </div>
        </div>
      </div>

      <style jsx>{`
        .view-counter {
          background: rgba(0, 0, 0, 0.85);
          color: #ffd700;
          padding: 10px 20px;
          border-radius: 25px;
          font-size: 0.9em;
          display: flex;
          align-items: center;
          gap: 8px;
          box-shadow: 0 0 15px rgba(255, 215, 0, 0.6);
          border: 1px solid rgba(255, 215, 0, 0.4);
        }
        
        .view-count {
          font-weight: bold;
          color: #ffa500;
        }
      `}</style>
    </footer>
  );
      }
