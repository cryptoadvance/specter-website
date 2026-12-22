import { useEffect } from "react";
import qrcode from "qrcode-generator";
import blinkScriptUrl from "@assets/blink-pay-button.js?url";

// The widget script calls this to draw its QR code locally.
function createQrDataUrl(text: string) {
  const qr = qrcode(0, "L");
  qr.addData(text);
  qr.make();
  return qr.createDataURL(4, 4);
}

interface BlinkPayButtonProps {
  className?: string;
}

export default function BlinkPayButton({ className = "" }: BlinkPayButtonProps) {
  useEffect(() => {
    (window as any).createQrDataUrl = createQrDataUrl;

    // Function to initialize the Blink widget
    const initBlinkWidget = () => {
      if (typeof (window as any).BlinkPayButton !== 'undefined') {
        (window as any).BlinkPayButton.init({
          username: 'specterassociation',
          containerId: 'blink-pay-button-container',
          themeMode: 'dark',
          language: 'en',
          defaultAmount: 21000,
          supportedCurrencies: [
            {
              "code": "sats",
              "name": "sats",
              "isCrypto": true
            },
            {
              "code": "USD",
              "name": "USD",
              "isCrypto": false
            }
          ],
          debug: false
        });
      } else {
        // Try again in 100ms if BlinkPayButton isn't loaded yet
        setTimeout(initBlinkWidget, 100);
      }
    };

    // Load the local Blink Pay Button script
    const loadBlinkScript = () => {
      // Check if script is already loaded
      const existingScript = document.querySelector('script[src*="blink-pay-button.js"]');
      
      if (!existingScript) {
        const script = document.createElement('script');
        script.src = blinkScriptUrl; // Vite processed asset URL
        script.async = true;
        
        script.onload = () => {
          // Initialize widget when script is loaded
          if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initBlinkWidget);
          } else {
            initBlinkWidget();
          }
        };
        
        script.onerror = () => {
          console.error('Failed to load Blink Pay Button script');
        };
        
        document.head.appendChild(script);
      } else {
        // Script already exists, just initialize
        if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', initBlinkWidget);
        } else {
          initBlinkWidget();
        }
      }
    };

    loadBlinkScript();

    // Cleanup function
    return () => {
      // Remove the container content when component unmounts
      const container = document.getElementById('blink-pay-button-container');
      if (container) {
        container.innerHTML = '';
      }
    };
  }, []);

  return (
    <div className={className}>
      <div id="blink-pay-button-container"></div>
    </div>
  );
}
