import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Layout } from '../components/Layout';
import { StarRating } from '../components/StarRating';
import { Button } from '../components/ui/button';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { useFormContext } from '../context/FormContext';

export function AtithiAppFeedback() {
  const navigate = useNavigate();
  const { formData, updateAtithiAppFeedback } = useFormContext();

  const [utilityRating, setUtilityRating] = useState(0);
  const [technicalPerformanceRating, setTechnicalPerformanceRating] = useState(0);
  const [operationalEfficiencyRating, setOperationalEfficiencyRating] = useState(0);
  const [comments, setComments] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Prevent back navigation
  useEffect(() => {
    window.history.pushState(null, '', window.location.href);
    const handlePopState = () => {
      window.history.pushState(null, '', window.location.href);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate that all ratings are provided
    if (
      utilityRating === 0 ||
      technicalPerformanceRating === 0 ||
      operationalEfficiencyRating === 0
    ) {
      alert('Please provide ratings for all questions');
      return;
    }

    setIsSubmitting(true);

    // Update the context with ATITHI app feedback
    updateAtithiAppFeedback({
      utilityRating,
      technicalPerformanceRating,
      operationalEfficiencyRating,
      comments,
    });

    // Simulate Google Form submission
    // In a real implementation, you would submit to your Google Form endpoint here
    try {
      // Example: Submit to Google Form (replace with your actual form URL)
      // const formUrl = 'https://docs.google.com/forms/d/e/YOUR_FORM_ID/formResponse';
      // const formData = new FormData();
      // formData.append('entry.XXXXX', formData.passengerDetails.airport);
      // ... add all other fields
      // await fetch(formUrl, { method: 'POST', body: formData, mode: 'no-cors' });

      console.log('Form data to be submitted:', {
        ...formData,
        atithiAppFeedback: {
          utilityRating,
          technicalPerformanceRating,
          operationalEfficiencyRating,
          comments,
        },
      });

      // Navigate to thank you page
      setTimeout(() => {
        navigate('/thank-you', { replace: true });
      }, 500);
    } catch (error) {
      console.error('Error submitting form:', error);
      // Still navigate to thank you page even if submission fails
      navigate('/thank-you', { replace: true });
    }
  };

  return (
    <Layout>
      <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">ATITHI APP Feedback</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <StarRating
            rating={utilityRating}
            onRatingChange={setUtilityRating}
            label="i. Utility & Features"
            description="Evaluate the usefulness of available tools and the range of declaration options provided"
          />

          <StarRating
            rating={technicalPerformanceRating}
            onRatingChange={setTechnicalPerformanceRating}
            label="ii. Technical Performance & UX"
            description="Consider app stability, loading speed, ease of navigation, and overall user interface"
          />

          <StarRating
            rating={operationalEfficiencyRating}
            onRatingChange={setOperationalEfficiencyRating}
            label="iii. Operational Efficiency"
            description="Rate how effectively the app saved time and simplified the Customs clearance process"
          />

          {/* Comments */}
          <div>
            <Label htmlFor="comments" className="text-base font-medium mb-2 block">
              iv. Comment / Feedback / Suggestions{' '}
              <span className="text-gray-400">(Optional)</span>
            </Label>
            <Textarea
              id="comments"
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              placeholder="Please share any specific issues encountered or features you would like to see added"
              rows={5}
              className="mt-2 p-3 text-base resize-none"
            />
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-6 text-lg rounded-xl shadow-lg transition-all hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'SUBMITTING...' : 'SUBMIT'}
          </Button>
        </form>
      </div>
    </Layout>
  );
}
