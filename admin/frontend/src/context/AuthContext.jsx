import { createContext, useContext, useState } from 'react';

const C = createContext(null);
const publicAdmin = { email: 'Admin User', role: 'SUPER_ADMIN', enabled: true };

export function AuthProvider({ children }) {
  const [user, setUser] = useState(publicAdmin);
  return <C.Provider value={{ user, loading: false, setUser }}>{children}</C.Provider>;
}

export const useAuth = () => useContext(C);
