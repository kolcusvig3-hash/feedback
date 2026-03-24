import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Layout } from '../components/Layout';
import { StarRating } from '../components/StarRating';
import { Button } from '../components/ui/button';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { useFormContext } from '../context/FormContext';

export function CustomsFeedback() {
  const navigate = useNavigate();
  const { updateCustomsFeedback } = useFormContext();

  const [signageRating, setSignageRating] = useState(0);
  const [clarityRating, setClarityRating] = useState(0);
  const [easeOfProcessRating, setEaseOfProcessRating] = useState(0);
  const [officerProfessionalismRating, setOfficerProfessionalismRating] = useState(0);
  const [suggestions, setSuggestions] = useState('');

  // Prevent back navigation
  useEffect(() => {
    window.history.pushState(null, '', window.location.href);
    const handlePopState = () => {
      window.history.pushState(null, '', window.location.href);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate that all ratings are provided
    if (
      signageRating === 0 ||
      clarityRating === 0 ||
      easeOfProcessRating === 0 ||
      officerProfessionalismRating === 0
    ) {
      alert('Please provide ratings for all questions');
      return;
    }

    updateCustomsFeedback({
      signageRating,
      clarityRating,
      easeOfProcessRating,
      officerProfessionalismRating,
      suggestions,
    });

    navigate('/atithi-app-feedback', { replace: true });
  };

  return (
    <Layout>
      <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Customs Feedback</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <StarRating
            rating={signageRating}
            onRatingChange={setSignageRating}
            label="i. Signage & Information"
            description="Includes boards, announcements, and information displays from arrival to the Customs area"
          />

          <StarRating
            rating={clarityRating}
            onRatingChange={setClarityRating}
            label="ii. Clarity of Procedures"
            description="Includes flow of forms, queuing systems, and instructions provided during the process"
          />

          <StarRating
            rating={easeOfProcessRating}
            onRatingChange={setEaseOfProcessRating}
            label="iii. Ease of Process & Waiting Time"
            description="Consider clarity of forms, language support, and any undue delays encountered"
          />

          <StarRating
            rating={officerProfessionalismRating}
            onRatingChange={setOfficerProfessionalismRating}
            label="iv. Officer Professionalism"
            description="Rate the politeness, respectfulness, and overall conduct of the officers encountered"
          />

          {/* Suggestions */}
          <div>
            <Label htmlFor="suggestions" className="text-base font-medium mb-2 block">
              v. Your suggestions for a better Customs experience{' '}
              <span className="text-gray-400">(Optional)</span>
            </Label>
            <Textarea
              id="suggestions"
              value={suggestions}
              onChange={(e) => setSuggestions(e.target.value)}
              placeholder="Share any suggestions regarding signage, waiting time, communication, facilities, or officer behaviour."
              rows={5}
              className="mt-2 p-3 text-base resize-none"
            />
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white py-6 text-lg rounded-xl shadow-lg transition-all hover:shadow-xl flex items-center justify-center gap-2"
          >
            SUBMIT & CONTINUE →
          </Button>
        </form>
      </div>
    </Layout>
  );
}
