import React from 'react';

const CertificateSettings = ({ date, duration, onDateChange, onDurationChange }) => {
  return (
    <div className="grid grid-cols-1 gap-4 mb-6 sm:grid-cols-2 sm:gap-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Certificate Date
        </label>
        <input
          type="date"
          value={date}
          onChange={(e) => onDateChange(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg bg-white text-gray-700 focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Course Duration
        </label>
        <select
          value={duration}
          onChange={(e) => onDurationChange(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg bg-white text-gray-700 focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
        >
          <option value="6 weeks">6 weeks</option>
          <option value="8 weeks">8 weeks</option>
        </select>
      </div>
    </div>
  );
};

export default CertificateSettings;