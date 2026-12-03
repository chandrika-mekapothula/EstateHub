import { useState, type ReactNode } from 'react'
import type { User } from '../types/User.type';
import { users } from '../data/User';
import { AuthContext } from './AuthContext';
interface props {
  children: ReactNode;
}

const AuthProvider = ({ children }: props) => {
  const [user, setUser] = useState<User | null>(null);
  const isAuthenticated = user !== null;
  const signIn = (email: string, password: string) => {
    const match = users.find(
      (u) => u.email === email && u.password === password
    );
    if (!match) return false;
    setUser({
      id: match.id,
      name: match.name,
      email: match.email,
      role: match.role,
      accessibleScreens: match.accessibleScreens,
    });
    return true;
  }
  const signOut = () => {
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, signIn, signOut }}>
      {children}
    </AuthContext.Provider>

  )
}

export default AuthProvider
