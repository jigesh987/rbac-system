import React from 'react';
import { useAuth } from '../auth/AuthContext';
import Navbar from '../components/Navbar';
import RoleBadge from '../components/RoleBadge';

const Dashboard: React.FC = () => {
  const { user } = useAuth();

  const getRoleDescription = (role: string) => {
    switch (role.toLowerCase()) {
      case 'admin':
        return 'You have full system access including user management and all reports.';
      case 'manager':
        return 'You have access to reports and limited administrative functions.';
      case 'user':
        return 'You have access to your profile and basic user functions.';
      default:
        return 'Welcome to the RBAC system.';
    }
  };

  const getAvailableFeatures = (role: string) => {
    const features = ['View Profile'];
    
    if (role === 'manager' || role === 'admin') {
      features.push('Access Reports');
    }
    
    if (role === 'admin') {
      features.push('Manage Users', 'Change User Roles');
    }
    
    return features;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <div className="flex items-center justify-between mb-6">
                <h1 className="text-3xl font-bold text-gray-900">
                  Welcome to RBAC System
                </h1>
                {user && <RoleBadge role={user.role} />}
              </div>
              
              {user && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-medium text-gray-900 mb-2">
                      Hello, {user.email}!
                    </h2>
                    <p className="text-gray-600">
                      {getRoleDescription(user.role)}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-3">
                      Available Features
                    </h3>
                    <ul className="space-y-2">
                      {getAvailableFeatures(user.role).map((feature, index) => (
                        <li key={index} className="flex items-center">
                          <svg className="h-5 w-5 text-green-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h4 className="font-medium text-blue-900">Your Role</h4>
                      <p className="text-blue-700 capitalize">{user.role}</p>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg">
                      <h4 className="font-medium text-green-900">Account Status</h4>
                      <p className="text-green-700">Active</p>
                    </div>
                    <div className="bg-purple-50 p-4 rounded-lg">
                      <h4 className="font-medium text-purple-900">Last Login</h4>
                      <p className="text-purple-700">Just now</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;