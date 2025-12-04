import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* Abstract Signal/Network Icon representing the logo graphic */}
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
         {/* Green Wifi/Signal Arcs */}
        <path d="M10 16C10 16 14 12 20 12C26 12 30 16 30 16" stroke="#4ade80" strokeWidth="3" strokeLinecap="round"/>
        <path d="M7 12C7 12 13 6 20 6C27 6 33 12 33 12" stroke="#86efac" strokeWidth="3" strokeLinecap="round"/>
        
        {/* Navy Blue Text Base/Smile */}
        <path d="M14 22V26C14 29.3137 16.6863 32 20 32C23.3137 32 26 29.3137 26 26V22" stroke="#1e3a8a" strokeWidth="4" strokeLinecap="round"/>
        
        {/* Dots */}
        <circle cx="14" cy="22" r="2.5" fill="#22c55e"/>
        <circle cx="26" cy="22" r="2.5" fill="#22c55e"/>
      </svg>
      
      <div className="flex flex-col leading-none">
        <span className="text-2xl font-bold tracking-wider text-trust-blue">
          TRUST
        </span>
        <span className="text-sm tracking-widest text-trust-green font-medium uppercase">
          Network Lda
        </span>
      </div>
    </div>
  );
};
