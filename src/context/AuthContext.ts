import { createContext } from 'react'
import type { AuthContextType } from '../types/User.type'

export const AuthContext = createContext<AuthContextType | null>(null);
