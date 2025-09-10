import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useAppSelector } from '../../store';
import { loginSuccess, loginFailure } from './authSlice';
import { ClipboardList, Lock, User, LogIn } from 'lucide-react';

const LoginPage: React.FC = () => {
  const dispatch = useDispatch();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const error = useAppSelector(state => state.auth.error);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      if (res.ok) {
        const data = await res.json();
        dispatch(loginSuccess(data.token));
      } else {
        const err = await res.json();
        dispatch(loginFailure(err.message));
      }
    } catch {
      dispatch(loginFailure('Network error'));
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-700">
      <div className="w-full max-w-4xl flex rounded-2xl shadow-2xl overflow-hidden">
        {/* Left side - Login Form */}
        <div className="w-full md:w-1/2 bg-white p-8 lg:p-12">
          <div className="flex items-center gap-2 mb-8">
            <ClipboardList className="h-8 w-8 text-indigo-600" />
            <h1 className="text-2xl font-bold text-gray-800">TaskMaster Pro</h1>
          </div>
          <h2 className="text-3xl font-bold mb-6 text-gray-800">Welcome back!</h2>
          <p className="text-gray-600 mb-8">Log in to your account to manage your tasks efficiently.</p>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">Username</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="username"
                  className="w-full pl-10 pr-3 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                  type="text"
                  placeholder="Enter your username"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                />
              </div>
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="password"
                  className="w-full pl-10 pr-3 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                />
              </div>
            </div>
            
            {error && <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm">{error}</div>}
            
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition-colors mt-8"
            >
              <LogIn className="h-5 w-5" />
              Sign In
            </button>
          </form>
        </div>

        {/* Right side - Feature Showcase */}
        <div className="hidden md:block w-1/2 bg-gradient-to-br from-indigo-600 to-purple-700 p-12 text-white">
          <div className="h-full flex flex-col justify-center">
            <h2 className="text-3xl font-bold mb-6">TaskMaster Pro</h2>
            <p className="text-lg mb-8">Your ultimate task management solution</p>
            <ul className="space-y-4 text-indigo-100">
              <li className="flex items-center gap-2">
                <div className="h-2 w-2 bg-indigo-300 rounded-full"></div>
                Organize tasks efficiently
              </li>
              <li className="flex items-center gap-2">
                <div className="h-2 w-2 bg-indigo-300 rounded-full"></div>
                Track progress easily
              </li>
              <li className="flex items-center gap-2">
                <div className="h-2 w-2 bg-indigo-300 rounded-full"></div>
                Collaborate with team members
              </li>
              <li className="flex items-center gap-2">
                <div className="h-2 w-2 bg-indigo-300 rounded-full"></div>
                Stay productive and focused
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
