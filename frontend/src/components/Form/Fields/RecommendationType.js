import React from 'react';
import Checkbox from '../../shared/Checkbox';

function RecommendationType({ onRecommendationTypeChange }) {
  return (
    <fieldset className="mb-4 space-y-2">
      <legend className="text-sm font-medium text-gray-900 mb-1">
        Tipo de Recomendação
      </legend>

      <div className="flex flex-wrap items-center gap-4">
        <label className="inline-flex items-center gap-2 p-2 rounded-lg border border-gray-200 hover:bg-gray-50">
          <Checkbox
            type="radio"
            name="recommendationType"
            value="SingleProduct"
            defaultChecked
            onChange={() => onRecommendationTypeChange('SingleProduct')}
          />
          <span className="text-sm">Produto Único</span>
        </label>

        <label className="inline-flex items-center gap-2 p-2 rounded-lg border border-gray-200 hover:bg-gray-50">
          <Checkbox
            type="radio"
            name="recommendationType"
            value="MultipleProducts"
            onChange={() => onRecommendationTypeChange('MultipleProducts')}
          />
          <span className="text-sm">Múltiplos Produtos</span>
        </label>
      </div>
    </fieldset>
  );
}

export default RecommendationType;
