import React, { createContext, useContext, useState, ReactNode } from 'react';

interface PassengerDetails {
  airport: string;
  name: string;
  phoneNumber: string;
  nationality: string;
}

interface CustomsFeedback {
  signageRating: number;
  clarityRating: number;
  easeOfProcessRating: number;
  officerProfessionalismRating: number;
  suggestions: string;
}

interface AtithiAppFeedback {
  utilityRating: number;
  technicalPerformanceRating: number;
  operationalEfficiencyRating: number;
  comments: string;
}

interface FormData {
  passengerDetails: PassengerDetails;
  customsFeedback: CustomsFeedback;
  atithiAppFeedback: AtithiAppFeedback;
}

interface FormContextType {
  formData: FormData;
  updatePassengerDetails: (data: PassengerDetails) => void;
  updateCustomsFeedback: (data: CustomsFeedback) => void;
  updateAtithiAppFeedback: (data: AtithiAppFeedback) => void;
  resetForm: () => void;
}

const initialFormData: FormData = {
  passengerDetails: {
    airport: '',
    name: '',
    phoneNumber: '',
    nationality: '',
  },
  customsFeedback: {
    signageRating: 0,
    clarityRating: 0,
    easeOfProcessRating: 0,
    officerProfessionalismRating: 0,
    suggestions: '',
  },
  atithiAppFeedback: {
    utilityRating: 0,
    technicalPerformanceRating: 0,
    operationalEfficiencyRating: 0,
    comments: '',
  },
};

const FormContext = createContext<FormContextType | undefined>(undefined);

export function FormProvider({ children }: { children: ReactNode }) {
  const [formData, setFormData] = useState<FormData>(initialFormData);

  const updatePassengerDetails = (data: PassengerDetails) => {
    setFormData((prev) => ({ ...prev, passengerDetails: data }));
  };

  const updateCustomsFeedback = (data: CustomsFeedback) => {
    setFormData((prev) => ({ ...prev, customsFeedback: data }));
  };

  const updateAtithiAppFeedback = (data: AtithiAppFeedback) => {
    setFormData((prev) => ({ ...prev, atithiAppFeedback: data }));
  };

  const resetForm = () => {
    setFormData(initialFormData);
  };

  return (
    <FormContext.Provider
      value={{
        formData,
        updatePassengerDetails,
        updateCustomsFeedback,
        updateAtithiAppFeedback,
        resetForm,
      }}
    >
      {children}
    </FormContext.Provider>
  );
}

export function useFormContext() {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error('useFormContext must be used within FormProvider');
  }
  return context;
}
