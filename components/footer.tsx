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
        
        // Different Counter IDs try karte hain
        const counterIDs = [
          'teamkohinoor',
          'periodictable',
          'team-kohinoor-periodic',
          'vipin-periodic-table'
        ];
        
        let success = false;
        
        for (const COUNTER_ID of counterIDs) {
          try {
            console.log(`Trying counter ID: ${COUNTER_ID}`);
            
            const response = await fetch(
              `https://api.api-ninjas.com/v1/counter?id=${COUNTER_ID}&hit=true`,
              {
                method: 'GET',
                headers: {
                  'X-Api-Key': API_KEY,
                },
              }
            );

            console.log('Response status:', response.status);
            
            if (response.ok) {
              const data = await response.json();
              console.log('API Response:', data);
              
              if (data && typeof data.value === 'number') {
                setViewCount(data.value);
                success = true;
                break;
              }
            }
          } catch (err) {
            console.log(`Counter ID ${COUNTER_ID} failed:`, err);
            continue;
          }
        }
        
        if (!success) {
          throw new Error('All counter IDs failed');
        }
        
      } catch (err) {
        console.error('All API attempts failed');
        
        // Local fallback
        let localCount = localStorage.getItem('localViewCounter');
        if (!localCount) localCount = '1';
        const newCount = parseInt(localCount) + 1;
        localStorage.setItem('localViewCounter', newCount.toString());
        setViewCount(newCount);
      } finally {
        setIsLoading(false);
      }
    };

    updateGlobalCounter();
  }, []);

  return (
    <footer className="border-t border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 py-4 text-center text-muted-foreground text-sm relative">
      <div className="container">
        {/* Text Content - Upar */}
        <div className="mb-1">
          <p>© {new Date().getFullYear()} All Rights Reserved by Team Kohinoor</p>
          <p>VIPIN, SAKSHAM | TEAM KOHINOOR</p>
        </div>
      </div>

      {/* View Counter - Niche Left Side, Chhota */}
      <div className="view-counter">
        <span className="eye-icon">👁️</span>
        <span>
          {isLoading ? (
            "..."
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
          bottom: 8px;
          left: 15px;
          background: rgba(0, 0, 0, 0.7);
          color: #ffd700;
          padding: 4px 10px;
          border-radius: 12px;
          font-size: 0.7em;
          display: flex;
          align-items: center;
          gap: 5px;
          box-shadow: 0 0 5px rgba(255, 215, 0, 0.4);
          border: 1px solid rgba(255, 215, 0, 0.3);
        }

        .view-counter .eye-icon {
          font-size: 0.9em;
        }

        .view-count {
          font-weight: bold;
          color: #ffa500;
          font-size: 0.9em;
        }

        @media (max-width: 600px) {
          .view-counter {
            font-size: 0.65em;
            padding: 3px 8px;
            bottom: 6px;
            left: 10px;
          }
        }
      `}</style>
    </footer>
  );
    }
