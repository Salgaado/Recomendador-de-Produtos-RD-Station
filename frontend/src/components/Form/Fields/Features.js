import React, { useEffect, useState } from 'react';
import Checkbox from '../../shared/Checkbox';
import {Settings} from 'lucide-react';

function Features({ features = [], selectedFeatures = [], onFeatureChange }) {
  const [currentFeatures, setCurrentFeatures] = useState(selectedFeatures);

  
  useEffect(() => {  
    setCurrentFeatures(selectedFeatures);
  }, [selectedFeatures]);

  const handleFeatureChange = (feature) => {
    const updated = currentFeatures.includes(feature)
      ? currentFeatures.filter((f) => f !== feature)
      : [...currentFeatures, feature];

    setCurrentFeatures(updated);
    onFeatureChange?.(updated);
  };

  return (
    <fieldset className="space-y-3 mb-4 mt-6">
      <legend className="block text-lg font-bold text-gray-900 mb-2 flex gap-2 justify-center items-center">
        <Settings className="w-5 h-5 text-green-600" />
        Funcionalidades:
      </legend>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {features.map((feature, index) => (
          <label
            key={index}
            className="inline-flex items-center gap-2 p-2 rounded-lg border border-gray-200 hover:bg-gray-50"
          >
            <Checkbox
              value={feature}
              checked={currentFeatures.includes(feature)}
              onChange={() => handleFeatureChange(feature)}
              className="text-green-600"
            >
              {feature}
            </Checkbox>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default Features;
