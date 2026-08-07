import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

// Pre-seeded default users if none exist in localStorage
const DEFAULT_USERS = [
  {
    id: 1,
    name: 'Admin User',
    email: 'admin@shopvibe.com',
    password: 'admin123',
    role: 'admin',
    avatar: 'https://ui-avatars.com/api/?name=Admin+User&background=0D6EFD&color=fff',
  },
];

export const AuthProvider = ({ children }) => {
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('ecommerce_registered_users');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return DEFAULT_USERS;
      }
    }
    return DEFAULT_USERS;
  });

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('ecommerce_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  useEffect(() => {
    localStorage.setItem('ecommerce_registered_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('ecommerce_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('ecommerce_user');
    }
  }, [user]);

  const login = (email, password) => {
    const cleanEmail = email.trim().toLowerCase();
    const foundUser = users.find(
      (u) => u.email.toLowerCase() === cleanEmail && u.password === password
    );

    if (!foundUser) {
      return {
        success: false,
        message: 'Invalid email or password. Please register an account first if you do not have one.',
      };
    }

    // Omit sensitive password from active session state
    const sessionUser = {
      id: foundUser.id,
      name: foundUser.name,
      email: foundUser.email,
      role: foundUser.role || 'customer',
      avatar: foundUser.avatar,
    };

    setUser(sessionUser);
    return { success: true, user: sessionUser };
  };

  const register = (name, email, password) => {
    const cleanEmail = email.trim().toLowerCase();
    const existing = users.find((u) => u.email.toLowerCase() === cleanEmail);

    if (existing) {
      return {
        success: false,
        message: 'An account with this email is already registered. Please log in.',
      };
    }

    const newUser = {
      id: Date.now(),
      name: name.trim(),
      email: cleanEmail,
      password: password,
      role: cleanEmail.includes('admin') ? 'admin' : 'customer',
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name.trim())}&background=0D6EFD&color=fff`,
    };

    setUsers((prev) => [...prev, newUser]);

    // Auto-login registered user
    const sessionUser = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      avatar: newUser.avatar,
    };
    setUser(sessionUser);

    return { success: true, user: sessionUser };
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        users,
        login,
        register,
        logout,
        isAuthenticated: !!user,
      }}
    >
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
