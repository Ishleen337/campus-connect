import { Navigate } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';

export default function ProtectedRoute({ children, role }) {
  const { user, loading } = useAuth();
  if (loading) {
    return <main className='container container--narrow'><p className='muted'>Loading...</p></main>;
  }
  if (!user) {
    return <Navigate to='/login' replace />;
  }
  if (role && user.role !== role) {
    return (
      <main className='container container--narrow'>
        <p role='alert' className='error'>You do not have permission to view this page.</p>
      </main>
    );
  }
  return children;
}