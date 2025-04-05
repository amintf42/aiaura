import { useState } from 'react';

const Settings = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    notifications: {
      email: true,
      push: false,
      sms: true
    },
    privacy: {
      profile: 'public',
      activity: 'private'
    }
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleNotificationChange = (type) => {
    setFormData(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [type]: !prev.notifications[type]
      }
    }));
  };

  const handlePrivacyChange = (setting, value) => {
    setFormData(prev => ({
      ...prev,
      privacy: {
        ...prev.privacy,
        [setting]: value
      }
    }));
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Settings</h1>
      <div className="bg-white rounded-lg shadow p-6 space-y-8">
        {/* Profile Information */}
        <div className="space-y-6">
          <h2 className="text-xl font-semibold">Profile Information</h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#19BFB7]"
                placeholder="Enter your full name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#19BFB7]"
                placeholder="Enter your email"
              />
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="space-y-4 border-t pt-6">
          <h2 className="text-xl font-semibold">Notifications</h2>
          <div className="space-y-4">
            {Object.entries(formData.notifications).map(([key, value]) => (
              <div key={key} className="flex items-center">
                <input
                  type="checkbox"
                  id={key}
                  checked={value}
                  onChange={() => handleNotificationChange(key)}
                  className="h-4 w-4 text-[#19BFB7] focus:ring-[#19BFB7] border-gray-300 rounded"
                />
                <label htmlFor={key} className="ml-3 text-gray-700 capitalize">
                  {key} Notifications
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Privacy */}
        <div className="space-y-4 border-t pt-6">
          <h2 className="text-xl font-semibold">Privacy</h2>
          <div className="space-y-4">
            {Object.entries(formData.privacy).map(([key, value]) => (
              <div key={key} className="space-y-2">
                <label className="block text-sm font-medium text-gray-700 capitalize">
                  {key} Visibility
                </label>
                <select
                  value={value}
                  onChange={(e) => handlePrivacyChange(key, e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#19BFB7]"
                >
                  <option value="public">Public</option>
                  <option value="private">Private</option>
                  <option value="contacts">Contacts Only</option>
                </select>
              </div>
            ))}
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end pt-6 border-t">
          <button className="px-4 py-2 bg-[#19BFB7] text-white rounded-md hover:bg-[#148F89] transition-colors">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings; 