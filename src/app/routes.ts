import { createBrowserRouter } from 'react-router';
import { Home } from './pages/Home';
import { PassengerDetails } from './pages/PassengerDetails';
import { CustomsFeedback } from './pages/CustomsFeedback';
import { AtithiAppFeedback } from './pages/AtithiAppFeedback';
import { ThankYou } from './pages/ThankYou';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Home,
  },
  {
    path: '/passenger-details',
    Component: PassengerDetails,
  },
  {
    path: '/customs-feedback',
    Component: CustomsFeedback,
  },
  {
    path: '/atithi-app-feedback',
    Component: AtithiAppFeedback,
  },
  {
    path: '/thank-you',
    Component: ThankYou,
  },
]);
