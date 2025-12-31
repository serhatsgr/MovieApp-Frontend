import { useSelector } from 'react-redux';
import { RootState } from '../store/store';

export const useAuth = () => {
  const { role, username, isAuthenticated } = useSelector((state: RootState) => state.auth);

  const isAdmin = role === 'ROLE_ADMIN';
  const isUser = role === 'ROLE_USER';

  return {
    role,
    username,
    isAuthenticated,
    isAdmin,
    isUser
  };
};