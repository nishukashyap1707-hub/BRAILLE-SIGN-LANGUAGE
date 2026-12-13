import {Navigate} from 'react-router-dom';
import {useApp} from '@/context/AppContext.jsx';

const Guard = ({role, children}) => {
  const {user} = useApp();
  return !user ? (
    <Navigate to="/login" replace />
  ) : role && user.role !== role ? (
    <Navigate to="/app" replace />
  ) : (
    children
  );
};

export default Guard;
