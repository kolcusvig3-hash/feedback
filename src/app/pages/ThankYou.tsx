import React, { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Layout } from '../components/Layout';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { useFormContext } from '../context/FormContext';

export function ThankYou() {
  const navigate = useNavigate();
  const { resetForm } = useFormContext();

  // Prevent back navigation
  useEffect(() => {
    window.history.pushState(null, '', window.location.href);
    const handlePopState = () => {
      window.history.pushState(null, '', window.location.href);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNewFeedback = () => {
    resetForm();
    navigate('/', { replace: true });
  };

  return (
    <Layout>
      <div className="bg-white rounded-2xl shadow-xl p-6 md:p-12 text-center">
        {/* Success Icon */}
        <div className="flex justify-center mb-4 md:mb-6">
          <div className="bg-green-100 rounded-full p-3 md:p-4">
            <CheckCircle2 className="w-16 h-16 md:w-20 md:h-20 text-green-600" />
          </div>
        </div>

        {/* Thank You Message */}
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3 md:mb-4">
          Thank you for your response!
        </h2>
        <p className="text-base md:text-lg text-gray-600 mb-6 md:mb-8">
          Your feedback helps us serve you better.
        </p>

        {/* Additional Message */}
        <div className="bg-blue-50 border-l-4 border-blue-600 p-4 mb-6 md:mb-8 text-left">
          <p className="text-sm md:text-base text-gray-700">
            We appreciate you taking the time to share your experience with Indian Customs
            and the ATITHI app. Your insights will help us improve our services and make
            the customs clearance process smoother for all passengers.
          </p>
        </div>

        {/* Optional: Button to submit another feedback */}
        <Button
          onClick={handleNewFeedback}
          className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 md:px-8 py-3 md:py-4 text-base rounded-xl shadow-lg transition-all hover:shadow-xl"
        >
          Submit Another Feedback
        </Button>
      </div>
    </Layout>
  );
}