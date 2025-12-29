import React from 'react';
import { useAuth } from '../auth/AuthContext';
import Navbar from '../components/Navbar';
import RoleBadge from '../components/RoleBadge';

const Profile: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <h1 className="text-2xl font-bold text-gray-900 mb-6">User Profile</h1>
              
              {user && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Email Address
                      </label>
                      <div className="mt-1 p-3 bg-gray-50 border border-gray-300 rounded-md">
                        {user.email}
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Role
                      </label>
                      <div className="mt-1 p-3 bg-gray-50 border border-gray-300 rounded-md">
                        <RoleBadge role={user.role} />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        User ID
                      </label>
                      <div className="mt-1 p-3 bg-gray-50 border border-gray-300 rounded-md">
                        {user.id}
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Account Status
                      </label>
                      <div className="mt-1 p-3 bg-gray-50 border border-gray-300 rounded-md">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          Active
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-gray-200 pt-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">
                      Role Permissions
                    </h3>
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <p className="text-blue-800">
                        {user.role === 'admin' && 'As an Admin, you have full system access including user management and all reports.'}
                        {user.role === 'manager' && 'As a Manager, you have access to reports and limited administrative functions.'}
                        {user.role === 'user' && 'As a User, you have access to your profile and basic user functions.'}
                      </p>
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

export default Profile;