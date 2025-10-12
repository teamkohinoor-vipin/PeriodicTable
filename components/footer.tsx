export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 py-4 text-center text-muted-foreground text-sm z-10">
      <div className="container">
        <p>© {new Date().getFullYear()} All Rights Reserved by Team Kohinoor</p>
        <p>VIPIN,SAKSHAM|TEAM KOHINOOR</p>
      </div>
    </footer>
  )
}
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>View Counter Test</title>
    <style>
        body {
            margin: 0;
            padding: 0;
            font-family: Arial, sans-serif;
            background: #1a1a1a;
            color: white;
            height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
        }

        .content {
            text-align: center;
            padding: 20px;
        }

        /* View Counter Styles */
        .view-counter {
            position: fixed;
            bottom: 15px;
            left: 15px;
            background: rgba(0, 0, 0, 0.7);
            color: #ffd700;
            padding: 8px 15px;
            border-radius: 20px;
            font-size: 0.9em;
            z-index: 20;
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
    </style>
</head>
<body>
    <div class="content">
        <h1>Website Content</h1>
        <p>Refresh the page to see view count increase!</p>
    </div>

    <!-- View Counter -->
    <div class="view-counter">
        <span class="eye-icon">👁️</span>
        <span>Views: <span class="view-count" id="viewCount">0</span></span>
    </div>

    <script>
        // View Counter Functionality
        function updateViewCounter() {
            // Get current view count from localStorage
            let viewCount = localStorage.getItem('pageViewCount');
            
            // If it doesn't exist, initialize with 0
            if (!viewCount) {
                viewCount = 0;
            } else {
                viewCount = parseInt(viewCount);
            }
            
            // Increment the view count
            viewCount++;
            
            // Save back to localStorage
            localStorage.setItem('pageViewCount', viewCount);
            
            // Update the display
            document.getElementById('viewCount').textContent = viewCount.toLocaleString();
        }

        // Initialize view counter when page loads
        updateViewCounter();
    </script>
</body>
</html>
