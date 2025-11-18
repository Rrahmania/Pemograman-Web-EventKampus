import { useState, useEffect, createContext, useContext } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in on app start
    const savedUser = localStorage.getItem('eventKampusUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      // Simulasi API call untuk login
      setLoading(true);
      
      // Dummy user data - dalam real app, ini dari API
      const users = [
        { id: 1, email: 'admin@kampus.ac.id', password: 'admin123', name: 'Administrator', role: 'admin' },
        { id: 2, email: 'mahasiswa@kampus.ac.id', password: 'mahasiswa123', name: 'Budi Santoso', role: 'user', nim: '20210001' },
        { id: 3, email: 'dosen@kampus.ac.id', password: 'dosen123', name: 'Dr. Sari Dewi', role: 'dosen', nidn: '123456' }
      ];

      const foundUser = users.find(u => u.email === email && u.password === password);
      
      if (foundUser) {
        const userData = { ...foundUser };
        delete userData.password; // Jangan simpan password di state/localStorage
        
        setUser(userData);
        localStorage.setItem('eventKampusUser', JSON.stringify(userData));
        
        return { success: true, user: userData };
      } else {
        return { success: false, error: 'Email atau password salah' };
      }
    } catch (error) {
      return { success: false, error: 'Terjadi kesalahan saat login' };
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    try {
      setLoading(true);
      
      // Simulasi proses registrasi
      // Dalam real app, ini akan mengirim data ke backend
      const newUser = {
        id: Date.now(),
        ...userData,
        role: 'user'
      };
      
      delete newUser.password; // Jangan simpan password
      
      setUser(newUser);
      localStorage.setItem('eventKampusUser', JSON.stringify(newUser));
      
      return { success: true, user: newUser };
    } catch (error) {
      return { success: false, error: 'Terjadi kesalahan saat registrasi' };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('eventKampusUser');
  };

  const value = {
    user,
    login,
    register,
    logout,
    loading,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};