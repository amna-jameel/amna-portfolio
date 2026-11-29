import React from 'react';

export default function TechIcon({ name, icon, className = "w-4 h-4" }) {
  switch (icon) {
    case 'html5':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M4 3L5.6 19.3L12 21L18.4 19.3L20 3H4Z" fill="#E44D26"/>
          <path d="M12 4.7V19.4L17.1 18L18.4 4.7H12Z" fill="#F16529"/>
          <path d="M12 8.3H8.3L8.5 10.3H12V12.3H8.7L9 15.3L12 16.1V18.1L7.5 16.8L6.8 6.3H12V8.3Z" fill="#EBEBEB"/>
          <path d="M12 8.3V10.3H15.5L15.2 13.3H12V15.3H15L14.6 16.8L12 17.5V19.5L16.5 18.2L17.1 12.3L17.2 10.3L17.4 8.3H12Z" fill="#FFFFFF"/>
        </svg>
      );
    case 'css3':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M4 3L5.6 19.3L12 21L18.4 19.3L20 3H4Z" fill="#1572B6"/>
          <path d="M12 4.7V19.4L17.1 18L18.4 4.7H12Z" fill="#33A9DC"/>
          <path d="M12 8.3H8.3L8.5 10.3H12V12.3H8.7L9 15.3L12 16.1V18.1L7.5 16.8L6.8 6.3H12V8.3Z" fill="#EBEBEB"/>
          <path d="M12 8.3V10.3H15.5L15.2 13.3H12V15.3H15L14.6 16.8L12 17.5V19.5L16.5 18.2L17.1 12.3L17.2 10.3L17.4 8.3H12Z" fill="#FFFFFF"/>
        </svg>
      );
    case 'javascript':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <rect width="24" height="24" rx="3" fill="#F7DF1E"/>
          <path d="M12.5 17.2C12.8 17.7 13.3 18.1 14.1 18.1C14.8 18.1 15.3 17.7 15.3 17.1C15.3 16.4 14.8 16.1 13.9 15.7L13.4 15.5C12.2 15 11.2 14.2 11.2 12.8C11.2 11.4 12.3 10.3 14 10.3C15.2 10.3 16 10.8 16.6 11.8L15.1 12.8C14.8 12.3 14.4 12 13.9 12C13.4 12 13.1 12.3 13.1 12.7C13.1 13.2 13.5 13.5 14.2 13.8L14.7 14C16.1 14.6 17.2 15.3 17.2 16.9C17.2 18.5 15.9 19.7 14 19.7C12.4 19.7 11.4 18.8 10.9 17.8L12.5 17.2ZM6.5 17.4C6.8 17.8 7.1 18.1 7.7 18.1C8.3 18.1 8.7 17.7 8.7 16.6V10.6H10.6V16.7C10.6 18.7 9.5 19.7 7.7 19.7C6.3 19.7 5.4 18.9 5 17.9L6.5 17.4Z" fill="#000000"/>
        </svg>
      );
    case 'typescript':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <rect width="24" height="24" rx="3" fill="#3178C6"/>
          <path d="M11.5 10H5.5V12H7.3V19H9.7V12H11.5V10Z" fill="#FFFFFF"/>
          <path d="M18.8 12.5C18.8 11.1 17.7 10 15.9 10C14.1 10 13 11.1 13 12.5C13 15.2 16.8 14.2 16.8 16.1C16.8 16.8 16.2 17.2 15.4 17.2C14.4 17.2 13.8 16.6 13.6 15.8L11.5 16.6C11.9 18.2 13.4 19.3 15.4 19.3C17.4 19.3 19.2 18.2 19.2 16.1C19.2 13.4 15.3 14.2 15.3 12.5C15.3 12 15.8 11.7 16.3 11.7C17.1 11.7 17.6 12.1 17.7 12.7L18.8 12.5Z" fill="#FFFFFF"/>
        </svg>
      );
    case 'react':
      return (
        <svg className={className} viewBox="-11.5 -10.23174 23 20.46348" fill="none">
          <circle cx="0" cy="0" r="2.05" fill="#61DAFB"/>
          <g stroke="#61DAFB" strokeWidth="1" fill="none">
            <ellipse rx="11" ry="4.2"/>
            <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
            <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
          </g>
        </svg>
      );
    case 'nextjs':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="11" fill="#000000" stroke="#F5EFF2" strokeWidth="1.2"/>
          <path d="M15 8.5V15.5M8.5 8.5V15.5L16.2 18.2" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      );
    case 'redux':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="11" fill="#764ABC"/>
          <path d="M15.5 13.5C14.7 14.8 13.4 15.7 12 15.7C10.6 15.7 9.3 14.8 8.5 13.5L9.9 12.7C10.4 13.5 11.1 14 12 14C12.9 14 13.6 13.5 14.1 12.7L15.5 13.5ZM8.5 10.5C9.3 9.2 10.6 8.3 12 8.3C13.4 8.3 14.7 9.2 15.5 10.5L14.1 11.3C13.6 10.5 12.9 10 12 10C11.1 10 10.4 10.5 9.9 11.3L8.5 10.5Z" fill="#FFFFFF"/>
        </svg>
      );
    case 'tailwind':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M12 6C9.33333 6 7.66667 7.33333 7 10C8 8.66667 9.16667 8.16667 10.5 8.5C11.3533 8.71333 11.9647 9.33467 12.6327 10.0133C13.7213 11.1187 14.966 12.3813 18 12.3813C20.6667 12.3813 22.3333 11.048 23 8.38133C22 9.71467 20.8333 10.2147 19.5 9.88133C18.6467 9.668 18.0353 9.04667 17.3673 8.368C16.2787 7.26267 15.034 6 12 6ZM6 12C3.33333 12 1.66667 13.3333 1 16C2 14.6667 3.16667 14.1667 4.5 14.5C5.35333 14.7133 5.96467 15.3347 6.63267 16.0133C7.72133 17.1187 8.966 18.3813 12 18.3813C14.6667 18.3813 16.3333 17.048 17 14.3813C16 15.7147 14.8333 16.2147 13.5 15.8813C12.6467 15.668 12.0353 15.0467 11.3673 14.368C10.2787 13.2627 9.034 12 6 12Z" fill="#38BDF8"/>
        </svg>
      );
    case 'bootstrap':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <rect width="24" height="24" rx="4" fill="#7952B3"/>
          <path d="M7 6.5H12.2C14.4 6.5 15.8 7.5 15.8 9.2C15.8 10.4 15 11.4 13.8 11.7C15.3 12.1 16.2 13.2 16.2 14.7C16.2 16.6 14.6 17.8 12.2 17.8H7V6.5ZM9.6 8.5V11H12C13 11 13.7 10.5 13.7 9.7C13.7 9 13.1 8.5 12 8.5H9.6ZM9.6 13V15.7H12.3C13.4 15.7 14.1 15.1 14.1 14.3C14.1 13.5 13.3 13 12.2 13H9.6Z" fill="#FFFFFF"/>
        </svg>
      );
    case 'framer':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M4 2H20V9H12L4 2Z" fill="#0055FF"/>
          <path d="M4 9H12L20 16H4V9Z" fill="#0055FF"/>
          <path d="M4 16H12V23L4 16Z" fill="#0055FF"/>
        </svg>
      );
    case 'router':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#F44250" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="6" cy="19" r="3"/>
          <path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/>
          <circle cx="18" cy="5" r="3"/>
        </svg>
      );
    case 'state':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#D9A7B8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
        </svg>
      );
    case 'api':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#5A29E4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 14l6-6 4 4 6-6"/>
          <path d="M14 6h6v6"/>
        </svg>
      );
    case 'threejs':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#F5EFF2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 2 8.5 12 15 22 8.5 12 2"/>
          <polyline points="2 15.5 12 22 22 15.5"/>
        </svg>
      );
    case 'nodejs':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M12 2L2 7.8V16.2L12 22L22 16.2V7.8L12 2Z" fill="#339933"/>
          <path d="M12 4.2L19.5 8.5V15.5L12 19.8L4.5 15.5V8.5L12 4.2Z" fill="#43853D"/>
          <circle cx="12" cy="12" r="3" fill="#FFFFFF"/>
        </svg>
      );
    case 'express':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <rect width="24" height="24" rx="4" fill="#211720" stroke="#3A2934"/>
          <text x="12" y="16" fill="#F5EFF2" fontSize="10" fontFamily="monospace" fontWeight="bold" textAnchor="middle">EX</text>
        </svg>
      );
    case 'rest':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#B6FF59" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6"/>
          <polyline points="8 6 2 12 8 18"/>
          <line x1="14" y1="4" x2="10" y2="20"/>
        </svg>
      );
    case 'architecture':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#A85D78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 2 7 12 12 22 7 12 2"/>
          <polyline points="2 17 12 22 22 17"/>
          <polyline points="2 12 12 17 22 12"/>
        </svg>
      );
    case 'auth':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#FB015B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
          <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
        </svg>
      );
    case 'security':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#B6FF59" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          <path d="M9 12l2 2 4-4"/>
        </svg>
      );
    case 'socketio':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="11" fill="#010101" stroke="#F5EFF2" strokeWidth="1.2"/>
          <path d="M12 6L16 12L12 18L8 12L12 6Z" fill="#010101" stroke="#FFFFFF" strokeWidth="2"/>
        </svg>
      );
    case 'mongodb':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M12 2C12 2 7 7.5 7 13.5C7 17.5 9.5 20.8 12 22C14.5 20.8 17 17.5 17 13.5C17 7.5 12 2 12 2Z" fill="#47A248"/>
          <path d="M12 2V22C12.3 22 12.6 21.9 13 21.7C15 20.5 17 17.5 17 13.5C17 7.5 12 2 12 2Z" fill="#499D4A"/>
          <path d="M12 21.5V3C12 3 11.8 3.3 11.5 3.8C10.5 5.5 11.5 19.5 12 21.5Z" fill="#FFFFFF" opacity="0.3"/>
        </svg>
      );
    case 'mongoose':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <rect width="24" height="24" rx="4" fill="#880000"/>
          <path d="M6 16V8L12 13L18 8V16" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      );
    case 'cloud-db':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#47A248" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>
        </svg>
      );
    case 'aggregation':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#B6FF59" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
        </svg>
      );
    case 'database':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#D9A7B8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="5" rx="9" ry="3"/>
          <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
        </svg>
      );
    case 'git':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M21.6 10.7L13.3 2.4C12.8 1.9 11.9 1.9 11.4 2.4L9.5 4.3L12 6.8C12.5 6.6 13.2 6.8 13.6 7.2C14.1 7.7 14.2 8.3 14 8.9L16.4 11.3C17 11.1 17.6 11.2 18.1 11.7C18.7 12.3 18.7 13.2 18.1 13.8C17.5 14.4 16.6 14.4 16 13.8C15.6 13.4 15.4 12.8 15.6 12.2L13.3 9.9V15.2C13.5 15.4 13.6 15.7 13.6 16C13.6 16.8 12.9 17.5 12.1 17.5C11.3 17.5 10.6 16.8 10.6 16C10.6 15.4 11 14.8 11.6 14.6V9.4C11 9.2 10.6 8.6 10.6 8C10.6 7.6 10.8 7.2 11.1 6.9L8.6 4.4L2.4 10.6C1.9 11.1 1.9 12 2.4 12.5L10.7 20.8C11.2 21.3 12.1 21.3 12.6 20.8L21.6 11.8C22.1 11.3 22.1 10.4 21.6 10.7Z" fill="#F05032"/>
        </svg>
      );
    case 'github':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017C2 16.446 4.873 20.198 8.86 21.528C9.36 21.62 9.544 21.311 9.544 21.044C9.544 20.806 9.535 20.176 9.531 19.34C6.75 19.945 6.162 18.001 6.162 18.001C5.708 17.027 5.056 16.767 5.056 16.767C4.148 16.148 5.125 16.161 5.125 16.161C6.128 16.232 6.657 17.192 6.657 17.192C7.55 18.723 9.001 18.28 9.57 18.024C9.661 17.377 9.92 16.936 10.206 16.685C7.986 16.432 5.652 15.574 5.652 11.748C5.652 10.658 6.042 9.768 6.681 9.071C6.578 8.818 6.234 7.801 6.78 6.436C6.78 6.436 7.618 6.167 9.525 7.459C10.321 7.237 11.164 7.126 12 7.122C12.836 7.126 13.68 7.237 14.478 7.459C16.383 6.167 17.219 6.436 17.219 6.436C17.767 7.801 17.423 8.818 17.32 9.071C17.961 9.768 18.348 10.658 18.348 11.748C18.348 15.584 16.009 16.429 13.781 16.677C14.14 16.986 14.461 17.597 14.461 18.533C14.461 19.878 14.449 20.963 14.449 21.044C14.449 21.314 14.63 21.627 15.138 21.527C19.122 20.194 22 16.444 22 12.017C22 6.484 17.522 2 12 2Z" fill="#F5EFF2"/>
        </svg>
      );
    case 'postman':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="11" fill="#FF6C37"/>
          <path d="M16.5 12C16.5 14.5 14.5 16.5 12 16.5C9.5 16.5 7.5 14.5 7.5 12C7.5 9.5 9.5 7.5 12 7.5C14.5 7.5 16.5 9.5 16.5 12Z" fill="#FFFFFF"/>
          <path d="M12 9.5L14.5 12L12 14.5V9.5Z" fill="#FF6C37"/>
        </svg>
      );
    case 'vscode':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M17.5 2.5L7.2 10.2L3.8 7.5L2 8.4V15.6L3.8 16.5L7.2 13.8L17.5 21.5L22 19.2V4.8L17.5 2.5ZM17.5 6.8V17.2L9.8 12L17.5 6.8Z" fill="#007ACC"/>
        </svg>
      );
    case 'vite':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M19.5 3.5L12.5 21.5L11.5 21.5L4.5 3.5L12 7.5L19.5 3.5Z" fill="#646CFF"/>
          <path d="M12.5 2.5L8.5 11.5H12L10.5 16.5L16.5 9H12.5L15 2.5H12.5Z" fill="#FFD62E"/>
        </svg>
      );
    case 'npm':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <rect width="24" height="24" rx="4" fill="#CB3837"/>
          <path d="M5 6H19V18H12V9H9V18H5V6Z" fill="#FFFFFF"/>
        </svg>
      );
    case 'devtools':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#B6FF59" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
        </svg>
      );
    case 'stripe':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <rect width="24" height="24" rx="4" fill="#635BFF"/>
          <path d="M12.8 9.5C12.8 8.8 12.2 8.4 11.2 8.4C9.8 8.4 8.7 8.9 7.8 9.5L7 7.7C8.1 7.1 9.6 6.5 11.4 6.5C13.8 6.5 15.4 7.8 15.4 10C15.4 13.2 11.1 12.8 11.1 14.2C11.1 15 11.9 15.4 12.9 15.4C14.4 15.4 15.7 14.8 16.7 14.1L17.4 16C16.3 16.8 14.6 17.5 12.6 17.5C10.1 17.5 8.5 16.2 8.5 14C8.5 10.6 12.8 11.1 12.8 9.5Z" fill="#FFFFFF"/>
        </svg>
      );
    case 'cloudinary':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M19.4 10.5C18.8 7.9 16.5 6 13.8 6C11.6 6 9.6 7.2 8.6 9C8.4 9 8.2 9 8 9C5.2 9 3 11.2 3 14C3 16.8 5.2 19 8 19H19C21.2 19 23 17.2 23 15C23 12.9 21.4 11.1 19.4 10.5Z" fill="#3448C5"/>
          <path d="M10 15L12 12L14 15H10Z" fill="#FFFFFF"/>
        </svg>
      );
    case 'mail':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#22B8CF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
          <polyline points="22,6 12,13 2,6"/>
        </svg>
      );
    case 'upload':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#D9A7B8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
          <polyline points="17 8 12 3 7 8"/>
          <line x1="12" y1="3" x2="12" y2="15"/>
        </svg>
      );
    case 'vercel':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M12 3L22 20H2L12 3Z" fill="#FFFFFF"/>
        </svg>
      );
    case 'render':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <rect width="24" height="24" rx="4" fill="#000000" stroke="#46E3B7" strokeWidth="1.5"/>
          <path d="M8 8H16V16H8V8Z" fill="#46E3B7"/>
        </svg>
      );
    case 'netlify':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <rect width="24" height="24" rx="4" fill="#00C7B7"/>
          <path d="M12 6L18 12L12 18L6 12L12 6Z" fill="#FFFFFF"/>
        </svg>
      );
    case 'python':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M11.9 2C8.7 2 6.8 3.4 6.8 5.6V7.4H12.1V8.3H4.7C2.6 8.3 1 9.9 1 12.3C1 14.8 2.4 16.1 4.7 16.1H6.3V14C6.3 12.5 7.6 11.2 9.1 11.2H14.4C15.6 11.2 16.5 10.3 16.5 9.1V4.2C16.5 2.8 14.7 2 11.9 2ZM9.4 3.7C10 3.7 10.5 4.2 10.5 4.8C10.5 5.4 10 5.9 9.4 5.9C8.8 5.9 8.3 5.4 8.3 4.8C8.3 4.2 8.8 3.7 9.4 3.7Z" fill="#3776AB"/>
          <path d="M12.1 22C15.3 22 17.2 20.6 17.2 18.4V16.6H11.9V15.7H19.3C21.4 15.7 23 14.1 23 11.7C23 9.2 21.6 7.9 19.3 7.9H17.7V10C17.7 11.5 16.4 12.8 14.9 12.8H9.6C8.4 12.8 7.5 13.7 7.5 14.9V19.8C7.5 21.2 9.3 22 12.1 22ZM14.6 20.3C14 20.3 13.5 19.8 13.5 19.2C13.5 18.6 14 18.1 14.6 18.1C15.2 18.1 15.7 18.6 15.7 19.2C15.7 19.8 15.2 20.3 14.6 20.3Z" fill="#FFD43B"/>
        </svg>
      );
    case 'prompt':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#B6FF59" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="4 17 10 11 4 5"/>
          <line x1="12" y1="19" x2="20" y2="19"/>
        </svg>
      );
    case 'gemini':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M12 2C12 7.5 7.5 12 2 12C7.5 12 12 16.5 12 22C12 16.5 16.5 12 22 12C16.5 12 12 7.5 12 2Z" fill="#1BA1E2"/>
          <circle cx="12" cy="12" r="2" fill="#FFFFFF"/>
        </svg>
      );
    case 'groq':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <rect width="24" height="24" rx="4" fill="#F55036"/>
          <path d="M12 6L16 12L12 18L8 12L12 6Z" fill="#FFFFFF"/>
        </svg>
      );
    case 'huggingface':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" fill="#FFD21E"/>
          <circle cx="9" cy="10" r="1.5" fill="#000000"/>
          <circle cx="15" cy="10" r="1.5" fill="#000000"/>
          <path d="M8 15C9.5 17 14.5 17 16 15" stroke="#000000" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      );
    case 'langchain':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#1C3C3C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="24" height="24" rx="4" fill="#E8F5E9"/>
          <path d="M8 12h8m-4-4v8" stroke="#2E7D32" strokeWidth="2"/>
        </svg>
      );
    case 'streamlit':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M7 17.5L2 14.5L12 8.5L22 14.5L17 17.5L12 14.5L7 17.5Z" fill="#FF4B4B"/>
          <path d="M12 2.5L16.5 5.5L12 8.5L7.5 5.5L12 2.5Z" fill="#FF4B4B"/>
        </svg>
      );
    default:
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#D9A7B8" strokeWidth="2">
          <circle cx="12" cy="12" r="8"/>
        </svg>
      );
  }
}
