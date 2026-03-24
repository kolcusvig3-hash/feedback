# Indian Customs Passenger Feedback System

A mobile-friendly web application for collecting feedback from international passengers arriving at airports under the Kolkata Customs Zone jurisdiction (Kolkata, Bagdogra, and Portblair).

## Features

### ✨ Key Highlights
- **Mobile-First Design**: Optimized for smartphone access with responsive layouts
- **Clean & Modern UI**: Soothing blue and green color scheme with professional appearance
- **One-Way Navigation**: Back button is disabled to ensure linear feedback flow
- **Star Rating System**: Interactive 5-star ratings for various service aspects
- **Multi-Step Form**: 5-page workflow for comprehensive feedback collection
- **Google Forms Integration**: Ready to connect to Google Forms/Sheets

### 📱 Pages

1. **Home Page**: Welcome screen with CBIC logo and feedback call-to-action
2. **Passenger Details**: Collect airport, name, phone number (optional), and nationality (optional)
3. **Customs Feedback**: Rate signage, procedures, waiting time, and officer professionalism
4. **ATITHI App Feedback**: Rate app utility, performance, and efficiency
5. **Thank You Page**: Confirmation with option to submit another feedback

## Technology Stack

- **React 18.3.1**: Modern React with hooks
- **React Router 7**: Client-side routing with Data mode
- **Tailwind CSS 4**: Utility-first styling
- **TypeScript**: Type-safe development
- **Lucide React**: Icon library for stars and UI elements
- **Vite**: Fast build tool and dev server

## Project Structure

```
/src
  /app
    /components
      /ui              # Shadcn UI components
      Layout.tsx       # Main layout with header and footer
      StarRating.tsx   # Star rating component
    /context
      FormContext.tsx  # Global form state management
    /pages
      Home.tsx         # Landing page
      PassengerDetails.tsx
      CustomsFeedback.tsx
      AtithiAppFeedback.tsx
      ThankYou.tsx
    App.tsx           # Root component with RouterProvider
    routes.ts         # Route configuration
  /styles
    theme.css         # Design tokens and theme
    tailwind.css      # Tailwind imports
```

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or pnpm

### Installation

This is a Figma Make project. The application is already configured and ready to run.

### Development
The app runs automatically in the Figma Make environment.

## Google Forms Integration

See [GOOGLE_FORMS_INTEGRATION.md](./GOOGLE_FORMS_INTEGRATION.md) for detailed instructions on connecting this app to Google Forms for data collection.

### Quick Steps:
1. Create a Google Form with matching fields
2. Get the form submission URL and entry IDs
3. Update `/src/app/pages/AtithiAppFeedback.tsx` with your form details
4. Test the integration

## Features in Detail

### Back Button Prevention
Each page implements browser history manipulation to prevent users from navigating backwards, ensuring a one-way feedback flow:

```typescript
useEffect(() => {
  window.history.pushState(null, '', window.location.href);
  const handlePopState = () => {
    window.history.pushState(null, '', window.location.href);
  };
  window.addEventListener('popstate', handlePopState);
  return () => window.removeEventListener('popstate', handlePopState);
}, []);
```

### Form State Management
Uses React Context API to maintain form data across all pages, allowing users to complete the multi-step process seamlessly.

### Responsive Design
- Mobile-first approach with breakpoints for tablets and desktops
- Touch-friendly star ratings with optimal sizing
- Readable text sizes for all device types
- Proper spacing and padding for mobile interfaces

### Accessibility
- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus indicators for better usability

## Customization

### Colors
The app uses a blue and green color scheme. To customize:
- Edit the gradient backgrounds in Layout.tsx
- Modify button colors in individual page components
- Update the theme colors in /src/styles/theme.css

### Logo
Replace the SVG logo in:
- `/src/app/components/Layout.tsx` (background watermark)
- `/src/app/pages/Home.tsx` (main logo)

### Form Fields
Modify form fields in:
- `/src/app/context/FormContext.tsx` (data structure)
- Individual page components (UI and validation)

## Data Collection

Currently configured to log data to the console. For production:

1. **Google Forms** (Recommended for simplicity)
   - No backend required
   - Automatic spreadsheet integration
   - See integration guide

2. **Google Sheets API** (For advanced features)
   - Requires backend service
   - Better validation and error handling
   - More control over data storage

3. **Custom Backend** (For full control)
   - Build your own API
   - Store in your preferred database
   - Implement custom validation and processing

## Privacy Notice

The footer includes a notice: "General passenger experience feedback only. To lodge a formal complaint, please refer to the CBIC Grievance Redressal mechanism."

This is important for:
- Setting proper expectations
- Directing complaints to appropriate channels
- Maintaining scope of feedback collection

## Browser Support

- Chrome/Edge (latest 2 versions)
- Safari (latest 2 versions)
- Firefox (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

This project is created for the Kolkata Customs Zone under CBIC (Central Board of Indirect Taxes and Customs).

## Support

For technical issues or questions about integration, refer to the documentation in this repository.
