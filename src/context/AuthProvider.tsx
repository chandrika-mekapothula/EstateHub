import { useState, type ReactNode } from 'react'
import type { User } from '../types/User.type';
import { userData } from '../data/User';
import { AuthContext } from './AuthContext';
interface props {
  children: ReactNode;
}

const AuthProvider = ({ children }: props) => {
  const [user, setUser] = useState<User | null>(null);
  // TODO: hydrate user from OIDC/backend session on load, e.g.
  // JSON.parse(sessionStorage.getItem('user') || 'null')
  const isAuthenticated = user !== null;
  const signIn = () => {
    // TODO: replace with OIDC/backend call; userData simulates the response
    setUser(userData);
    // sessionStorage.setItem('user', JSON.stringify(userData))
  }
  const signOut = () => {
    setUser(null);
    // sessionStorage.removeItem('user')
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, signIn, signOut }}>
      {children}
    </AuthContext.Provider>

  )
}

export default AuthProvider
