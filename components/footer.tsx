"use client";

import { useEffect, useState } from 'react';

export function Footer() {
  const [viewCount, setViewCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [apiStatus, setApiStatus] = useState('');

  useEffect(() => {
    const updateGlobalCounter = async () => {
      try {
        setIsLoading(true);
        setApiStatus('Calling API...');
        
        const API_KEY = '8H0s6/uAISRLVV24Ao1dPQ==mawZbuZNDAh27p7q';
        const COUNTER_ID = 'teamkohinoor-periodictable-v2';
        
        setApiStatus('Fetching from API-Ninjas...');
        const response = await fetch(
          `https://api.api-ninjas.com/v1/counter?id=${COUNTER_ID}&hit=true`,
          {
            method: 'GET',
            headers: {
              'X-Api-Key': API_KEY,
            },
          }
        );

        setApiStatus(`API Response: ${response.status}`);
        
        if (!response.ok) {
          throw new Error(`API error: ${response.status}`);
        }

        const data = await response.json();
        setApiStatus(`API Data: ${JSON.stringify(data)}`);
        
        if (data && typeof data.value === 'number') {
          setViewCount(data.value);
          setApiStatus('Global counter updated!');
        } else {
          throw new Error('Invalid API response format');
        }
        
      } catch (err) {
        console.error('API Failed:', err);
        setApiStatus(`Failed: ${err.message}`);
        
        // Enhanced local fallback
        let localCount = localStorage.getItem('debugLocalCounter');
        if (!localCount) localCount = '1';
        const newCount = parseInt(localCount) + 1;
        localStorage.setItem('debugLocalCounter', newCount.toString());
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

        {/* Debug Info - Temporary */}
        <div className="text-xs text-gray-500 mt-2">
          Status: {apiStatus}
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
