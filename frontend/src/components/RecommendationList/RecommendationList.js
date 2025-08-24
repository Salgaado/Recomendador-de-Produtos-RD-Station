import React from 'react';
import { ListChecks } from 'lucide-react';

function RecommendationList({ recommendations = [] }) {
  return (
    <section className="mt-6 w-full" aria-live="polite">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        <ListChecks className="w-5 h-5 text-purple-600" />
        Lista de Recomendações:
      </h2>

      {recommendations.length === 0 ? (
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 text-gray-600">
          Nenhum produto recomendado ainda! Que tal selecionar seus critérios e clicar em “Obter recomendação”.
        </div>
      ) : (
        <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-4" role="list">
          {recommendations.map((recommendation, index) => (
            <li
              key={index}
              className="rounded-2xl border border-gray-100 shadow-sm p-4 hover:shadow-md transition-shadow"
            >
              <div className="font-semibold">{recommendation.name}</div>
              {recommendation.category && (
                <div className="text-sm text-gray-700">{recommendation.category}</div>
              )}
              {Array.isArray(recommendation.features) && recommendation.features[0] && (
                <div className="mt-1 text-xs text-gray-600">
                  Destaque: {recommendation.features[0]}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default RecommendationList;
