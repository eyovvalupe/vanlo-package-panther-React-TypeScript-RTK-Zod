import { Outlet, Navigate } from 'react-router';
import { useSelector } from 'react-redux';
import type { RootState } from 'store';

export default function OnboardingRouter() {
  // ✅ Use useSelector to get token from Redux store
  const isOnboarded = useSelector((state: RootState) => state.auth?.isOnboarded);
  const token = useSelector((state: RootState) => state.auth.token);

  if (!token) {
    return <Navigate to="/login" replace />;
  } else if (token && !isOnboarded) {
    return <Outlet />;
  } else {
    return <Navigate to="/dashboard" replace />;
  }
}
