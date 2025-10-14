import React, { useState, useEffect } from 'react';

const ProfileModal = ({ isOpen, onClose, userProfile, setUserProfile }) => {
  const [formData, setFormData] = useState(userProfile);

  useEffect(() => {
    setFormData(userProfile);
  }, [userProfile]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setUserProfile(formData);
    localStorage.setItem('nutribotUserProfile', JSON.stringify(formData));
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 w-full max-w-lg mx-auto transform transition-all scale-100 opacity-100">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-slate-800">Your Health Profile</h2>
          <button onClick={onClose} className="text-slate-500 hover:text-slate-800">&times;</button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="age" className="block text-sm font-medium text-slate-700">Age</label>
              <input
                type="number"
                id="age"
                name="age"
                value={formData.age || ''}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
            <div>
              <label htmlFor="weight" className="block text-sm font-medium text-slate-700">Weight (kg)</label>
              <input
                type="number"
                id="weight"
                name="weight"
                value={formData.weight || ''}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
            <div>
              <label htmlFor="height" className="block text-sm font-medium text-slate-700">Height (cm)</label>
              <input
                type="number"
                id="height"
                name="height"
                value={formData.height || ''}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
          </div>
          <div>
            <label htmlFor="activityLevel" className="block text-sm font-medium text-slate-700">Activity Level</label>
            <select
              id="activityLevel"
              name="activityLevel"
              value={formData.activityLevel}
              onChange={handleInputChange}
              className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            >
              <option>Sedentary (little or no exercise)</option>
              <option>Lightly active (light exercise/sports 1-3 days/week)</option>
              <option>Moderately active (moderate exercise/sports 3-5 days/week)</option>
              <option>Very active (hard exercise/sports 6-7 days a week)</option>
              <option>Extra active (very hard exercise/physical job)</option>
            </select>
          </div>
          <div>
            <label htmlFor="restrictions" className="block text-sm font-medium text-slate-700">Dietary Restrictions (e.g., allergies, vegan, gluten-free)</label>
            <input
              type="text"
              id="restrictions"
              name="restrictions"
              placeholder="e.g., Peanut allergy, lactose intolerant"
              value={formData.restrictions === 'None' ? '' : formData.restrictions}
              onChange={handleInputChange}
              className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            />
          </div>
          <div>
            <label htmlFor="goals" className="block text-sm font-medium text-slate-700">Health Goals (e.g., weight loss, muscle gain)</label>
            <input
              type="text"
              id="goals"
              name="goals"
              placeholder="e.g., Lose 5kg, manage blood sugar"
              value={formData.goals === 'Maintain general health' ? '' : formData.goals}
              onChange={handleInputChange}
              className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            />
          </div>
          <div className="flex justify-end pt-4">
            <button type="submit" className="bg-blue-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-transform active:scale-95">
              Save Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProfileModal;
