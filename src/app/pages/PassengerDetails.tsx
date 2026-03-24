import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Layout } from '../components/Layout';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { useFormContext } from '../context/FormContext';

export function PassengerDetails() {
  const navigate = useNavigate();
  const { updatePassengerDetails } = useFormContext();

  const [airport, setAirport] = useState('');
  const [name, setName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [nationality, setNationality] = useState('');

  // Prevent back navigation
  useEffect(() => {
    window.history.pushState(null, '', window.location.href);
    const handlePopState = () => {
      window.history.pushState(null, '', window.location.href);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (!airport || !name) {
      alert('Please select an airport and enter your name');
      return;
    }

    updatePassengerDetails({
      airport,
      name,
      phoneNumber,
      nationality,
    });

    navigate('/customs-feedback', { replace: true });
  };

  return (
    <Layout
      footer={
        <>
          General passenger experience feedback only. To lodge a formal complaint,
          please refer to the CBIC Grievance Redressal mechanism.
        </>
      }
    >
      <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Passenger Details</h2>

        <form onSubmit={handleNext} className="space-y-6">
          {/* Airport Selection */}
          <div>
            <Label htmlFor="airport" className="text-base font-medium mb-3 block">
              Airport <span className="text-red-500">*</span>
            </Label>
            <div className="space-y-3">
              {['Kolkata', 'Bagdogra', 'Portblair'].map((airportName) => (
                <label
                  key={airportName}
                  className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    airport === airportName
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-blue-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="airport"
                    value={airportName}
                    checked={airport === airportName}
                    onChange={(e) => setAirport(e.target.value)}
                    className="w-5 h-5 text-blue-600"
                  />
                  <span className="ml-3 text-base">{airportName}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Name */}
          <div>
            <Label htmlFor="name" className="text-base font-medium">
              Name <span className="text-red-500">*</span>
            </Label>
            <Input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="mt-2 p-3 text-base"
              required
            />
          </div>

          {/* Phone Number */}
          <div>
            <Label htmlFor="phoneNumber" className="text-base font-medium">
              Phone Number <span className="text-gray-400">(Optional)</span>
            </Label>
            <Input
              id="phoneNumber"
              type="tel"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="Enter your phone number"
              className="mt-2 p-3 text-base"
            />
          </div>

          {/* Nationality */}
          <div>
            <Label htmlFor="nationality" className="text-base font-medium">
              Nationality <span className="text-gray-400">(Optional)</span>
            </Label>
            <Input
              id="nationality"
              type="text"
              value={nationality}
              onChange={(e) => setNationality(e.target.value)}
              placeholder="Enter your nationality"
              className="mt-2 p-3 text-base"
            />
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-6 text-lg rounded-xl shadow-lg transition-all hover:shadow-xl"
          >
            Next
          </Button>
        </form>
      </div>
    </Layout>
  );
}
