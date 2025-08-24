import React, { useEffect, useState } from 'react';
import Checkbox from '../../shared/Checkbox';
import {Target} from 'lucide-react';

function Preferences({
  preferences = [],
  selectedPreferences = [],
  onPreferenceChange,
}) {
  const [currentPreferences, setCurrentPreferences] = useState(selectedPreferences);

  
  useEffect(() => {   // <- isso aqui vai manter o estado interno atualizado Form.js resete ou att os selects
    setCurrentPreferences(selectedPreferences);
  }, [selectedPreferences]);

  const handlePreferenceChange = (preference) => {
    const updated = currentPreferences.includes(preference)
      ? currentPreferences.filter((pref) => pref !== preference)
      : [...currentPreferences, preference];

    setCurrentPreferences(updated);
    onPreferenceChange?.(updated);
  };

  return (
    <fieldset className="space-y-3 mb-4">
      <legend className="block text-lg font-bold text-gray-900 mb-2 flex gap-2 justify-center items-center">
        <Target className="w-5 h-5 text-blue-600" />
        Preferências:
      </legend>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {preferences.map((preference, index) => (
          <label
            key={index}
            className="inline-flex items-center gap-2 p-2 rounded-lg border border-gray-200 hover:bg-gray-50"
          >
            <Checkbox
              value={preference}
              checked={currentPreferences.includes(preference)}
              onChange={() => handlePreferenceChange(preference)}
              className="text-blue-600"
            >
              {preference}
            </Checkbox>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default Preferences;
