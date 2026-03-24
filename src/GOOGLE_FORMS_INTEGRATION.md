# Google Forms Integration Guide

This feedback system is designed to submit data to Google Forms. Follow these steps to integrate with your Google Form:

## Step 1: Create a Google Form

1. Go to [Google Forms](https://forms.google.com)
2. Create a new form with the following fields (note the field names for mapping):

### Passenger Details Section
- Airport (Multiple choice: Kolkata, Bagdogra, Portblair)
- Name (Short answer)
- Phone Number (Short answer)
- Nationality (Short answer)

### Customs Feedback Section
- Signage & Information Rating (Linear scale 1-5)
- Clarity of Procedures Rating (Linear scale 1-5)
- Ease of Process & Waiting Time Rating (Linear scale 1-5)
- Officer Professionalism Rating (Linear scale 1-5)
- Suggestions for Customs Experience (Paragraph)

### ATITHI App Feedback Section
- Utility & Features Rating (Linear scale 1-5)
- Technical Performance & UX Rating (Linear scale 1-5)
- Operational Efficiency Rating (Linear scale 1-5)
- Comments/Feedback/Suggestions (Paragraph)

## Step 2: Get Form Entry IDs

1. Open your Google Form
2. Click "Send" and copy the form link
3. Open the form in a browser and inspect the form fields
4. Each field will have an `entry.XXXXX` name - note these down

## Step 3: Update the Code

In `/src/app/pages/AtithiAppFeedback.tsx`, update the `handleSubmit` function:

```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  // ... validation code ...

  try {
    // Replace with your actual Google Form URL
    const formUrl = 'https://docs.google.com/forms/d/e/YOUR_FORM_ID/formResponse';
    
    const formDataToSubmit = new FormData();
    
    // Map form fields to Google Form entry IDs
    formDataToSubmit.append('entry.XXXXX', formData.passengerDetails.airport);
    formDataToSubmit.append('entry.XXXXX', formData.passengerDetails.name);
    formDataToSubmit.append('entry.XXXXX', formData.passengerDetails.phoneNumber);
    formDataToSubmit.append('entry.XXXXX', formData.passengerDetails.nationality);
    
    formDataToSubmit.append('entry.XXXXX', formData.customsFeedback.signageRating.toString());
    formDataToSubmit.append('entry.XXXXX', formData.customsFeedback.clarityRating.toString());
    formDataToSubmit.append('entry.XXXXX', formData.customsFeedback.easeOfProcessRating.toString());
    formDataToSubmit.append('entry.XXXXX', formData.customsFeedback.officerProfessionalismRating.toString());
    formDataToSubmit.append('entry.XXXXX', formData.customsFeedback.suggestions);
    
    formDataToSubmit.append('entry.XXXXX', utilityRating.toString());
    formDataToSubmit.append('entry.XXXXX', technicalPerformanceRating.toString());
    formDataToSubmit.append('entry.XXXXX', operationalEfficiencyRating.toString());
    formDataToSubmit.append('entry.XXXXX', comments);
    
    // Submit to Google Form
    await fetch(formUrl, {
      method: 'POST',
      body: formDataToSubmit,
      mode: 'no-cors', // Required for Google Forms
    });
    
    navigate('/thank-you', { replace: true });
  } catch (error) {
    console.error('Error submitting form:', error);
    navigate('/thank-you', { replace: true });
  }
};
```

## Step 4: Test the Integration

1. Submit a test feedback through your app
2. Check your Google Form responses to verify the data is being captured correctly
3. Adjust field mappings if necessary

## Notes

- The `mode: 'no-cors'` option is required for Google Forms submissions from web apps
- Due to CORS restrictions, you won't receive a response from Google Forms, but the data will still be submitted
- The form will navigate to the thank you page regardless of submission success
- All responses will appear in your Google Form's "Responses" tab and linked Google Sheet

## Alternative: Google Sheets API

For more control and validation, consider using the Google Sheets API directly:

1. Enable Google Sheets API in Google Cloud Console
2. Create service account credentials
3. Share your sheet with the service account email
4. Use a backend service to append rows to the sheet

This requires a backend service and is more complex but provides better control and error handling.
