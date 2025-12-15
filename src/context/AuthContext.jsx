import { createContext, useContext, useState, useEffect } from 'react';
import aiClient from '../lib/aiClient';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const checkAuth = async () => {
    try {
      const currentUser = await aiClient.getCurrentUser();
      setUser(currentUser);
    } catch (error) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  const signUp = async (email, password, name) => {
    const user = await aiClient.signUp(email, password, name);
    setUser(user);
    return user;
  };

  const signIn = async (email, password) => {
    const user = await aiClient.signIn(email, password);
    setUser(user);
    return user;
  };

  const signOut = async () => {
    await aiClient.signOut();
    setUser(null);
  };

  const updateUserProfile = async (updates) => {
    const updatedUser = await aiClient.updateProfile(updates);
    setUser(updatedUser);
    return updatedUser;
  };

  return (
    <AuthContext.Provider value={{ user, loading, signUp, signIn, signOut, updateUserProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};