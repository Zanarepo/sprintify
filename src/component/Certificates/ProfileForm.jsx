import React from 'react';

const ProfileForm = ({ userData, onInputChange, onSubmit, hasDownloaded }) => {
  return (
    <form onSubmit={onSubmit}>
      <div className="grid grid-cols-1 gap-4 mb-6 sm:grid-cols-2 sm:gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Full Name
          </label>
          <input
            type="text"
            name="full_name"
            value={userData.full_name}
            onChange={onInputChange}
            className="w-full p-3 border border-gray-300 rounded-lg bg-white text-gray-700 focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <input
            type="email"
            name="email"
            value={userData.email}
            onChange={onInputChange}
            className="w-full p-3 border border-gray-300 rounded-lg bg-white text-gray-700 focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Course/Role
          </label>
          <select
            name="role"
            value={userData.role}
            onChange={onInputChange}
            disabled={hasDownloaded}
            className={`w-full p-3 border border-gray-300 rounded-lg bg-white text-gray-700 focus:ring-2 focus:ring-yellow-500 focus:border-transparent ${
              hasDownloaded ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            <option value="Technical Product Management">Technical Product Management</option>
            <option value="Growth Product Management">Growth Product Management</option>
            <option value="Intro/Intermediate PM">Intro/Intermediate PM</option>
          </select>
          {hasDownloaded && (
            <p className="text-xs text-gray-500 mt-1">
              Course cannot be changed after downloading certificate
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Others
          </label>
          <input
            type="text"
            name="others"
            value={userData.others || ''}
            onChange={onInputChange}
            className="w-full p-3 border border-gray-300 rounded-lg bg-white text-gray-700 focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
          />
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-yellow-600 text-white py-3 rounded-lg hover:bg-yellow-700 transition duration-300 mb-4 sm:w-auto sm:px-6 font-semibold"
      >
        Update Profile
      </button>
    </form>
  );
};

export default ProfileForm;