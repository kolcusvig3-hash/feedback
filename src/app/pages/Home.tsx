import React, { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Layout } from '../components/Layout';
import { Button } from '../components/ui/button';

export function Home() {
  const navigate = useNavigate();

  // Prevent back navigation
  useEffect(() => {
    window.history.pushState(null, '', window.location.href);
    const handlePopState = () => {
      window.history.pushState(null, '', window.location.href);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleSubmitFeedback = () => {
    navigate('/passenger-details', { replace: true });
  };

  return (
    <Layout>
      <div className="bg-white rounded-2xl shadow-xl p-6 md:p-12 text-center">
        <div className="mb-6 md:mb-8">
          {/* CBIC Logo */}
          <div className="flex justify-center mb-4 md:mb-6">
            <svg
              viewBox="0 0 120 120"
              className="w-24 h-24 md:w-32 md:h-32"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* CBIC Logo Representation */}
              <circle cx="60" cy="60" r="50" fill="#1e40af" opacity="0.1" />
              <circle cx="60" cy="60" r="45" fill="#3b82f6" opacity="0.2" />
              <circle cx="60" cy="60" r="40" fill="#60a5fa" opacity="0.3" />
              <rect x="52" y="35" width="16" height="50" fill="#1e40af" />
              <circle cx="60" cy="35" r="12" fill="#fbbf24" />
              <circle cx="60" cy="85" r="12" fill="#fbbf24" />
              {/* Three lions representation */}
              <circle cx="45" cy="55" r="6" fill="#7c3aed" />
              <circle cx="60" cy="55" r="6" fill="#7c3aed" />
              <circle cx="75" cy="55" r="6" fill="#7c3aed" />
            </svg>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3 md:mb-4">
            Welcome
          </h2>
          <p className="text-base md:text-lg text-gray-600 mb-6 md:mb-8">
            Your feedback helps us serve you better. Please take a moment to share your experience with Indian Customs and the ATITHI app.
          </p>
        </div>

        <Button
          onClick={handleSubmitFeedback}
          className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-5 md:py-6 text-base md:text-lg rounded-xl shadow-lg transition-all hover:shadow-xl hover:scale-105"
        >
          Submit Your Feedback
        </Button>
      </div>
    </Layout>
  );
}