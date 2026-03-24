import { RouterProvider } from 'react-router';
import { FormProvider } from './context/FormContext';
import { router } from './routes';

export default function App() {
  return (
    <FormProvider>
      <RouterProvider router={router} />
    </FormProvider>
  );
}
