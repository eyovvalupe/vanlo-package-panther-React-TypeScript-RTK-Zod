import { useEffect, useRef } from 'react';
import toast from 'react-hot-toast';

const Index = () => {
  const toastShown = useRef(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get('token');

    if (token && !toastShown.current) {
      toastShown.current = true;
      toast.success(`Email verified successful!`);
    }
  }, []);

  return (
    <div>
      <h1>Welcome to the Index Page</h1>
      <p>This is the main landing page of our application.</p>
    </div>
  );
};

export default Index;
