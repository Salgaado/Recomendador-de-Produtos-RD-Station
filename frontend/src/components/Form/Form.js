// Form.js
import React from 'react';
import { Preferences, Features, RecommendationType } from './Fields';
import { SubmitButton } from './SubmitButton';
import useProducts from '../../hooks/useProducts';
import useForm from '../../hooks/useForm';

function Form({ onRecommend }) {
  const { preferences, features } = useProducts();

  const { formData, handleChange } = useForm({
    selectedPreferences: [],
    selectedFeatures: [],
    selectedRecommendationType: 'SingleProduct',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (typeof onRecommend === 'function') onRecommend(formData);
  };

  const handleClear = () => {
    handleChange('selectedPreferences', []);
    handleChange('selectedFeatures', []);
    handleChange('selectedRecommendationType', 'SingleProduct');
  };

  return (
    <form
      className="max-w-xl mx-auto p-6 bg-white rounded-2xl shadow-sm border border-gray-100 space-y-4"
      onSubmit={handleSubmit}
    >
      <Preferences
        preferences={preferences}
        selectedPreferences={formData.selectedPreferences}
        onPreferenceChange={(selected) =>
          handleChange('selectedPreferences', selected)
        }
      />

      <Features
        features={features}
        selectedFeatures={formData.selectedFeatures}
        onFeatureChange={(selected) =>
          handleChange('selectedFeatures', selected)
        }
      />

      <RecommendationType
        onRecommendationTypeChange={(selected) =>
          handleChange('selectedRecommendationType', selected)
        }
      />

      <div className="flex items-center gap-3 pt-2">
        <button
          type="button"
          onClick={handleClear}
          className="px-4 py-2 rounded-lg border border-gray-300 text-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-300"
        >
          Limpar seleção
        </button>

        <div className="ml-auto">
          <SubmitButton text="Obter recomendação" />
        </div>
      </div>
    </form>
  );
}

export default Form;
