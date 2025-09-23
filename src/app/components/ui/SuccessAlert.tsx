import { useEffect } from 'react';

interface SuccessAlertProps {
  message: string;
  isVisible: boolean;
  onClose: () => void;
  autoCloseTime?: number;
}

export default function SuccessAlert({ 
  message, 
  isVisible, 
  onClose, 
  autoCloseTime = 3500 
}: SuccessAlertProps) {
  
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, autoCloseTime);
      
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose, autoCloseTime]);

  if (!isVisible) return null;

  return (
    <div
      role="alert"
      className="alert alert-success fixed top-0 left-0 right-0 mx-auto max-w-screen-md mt-4 bg-accent z-50 shadow-lg animate-[fade-in_0.3s_ease-out] flex items-center"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 shrink-0 stroke-current"
        fill="none"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      <span className="font-medium">{message}</span>
      <button 
        onClick={onClose} 
        className="ml-auto hover:bg-opacity-20 hover:bg-black rounded-full p-1"
      >
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          className="h-5 w-5" 
          viewBox="0 0 20 20" 
          fill="currentColor"
        >
          <path 
            fillRule="evenodd" 
            d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" 
            clipRule="evenodd" 
          />
        </svg>
      </button>
    </div>
  );
}