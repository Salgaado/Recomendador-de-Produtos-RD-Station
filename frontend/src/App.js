import React, { useState, useCallback } from 'react';
import Form from './components/Form/Form';
import RecommendationList from './components/RecommendationList/RecommendationList';
import useProducts from './hooks/useProducts';
import recommendationService from './services/recommendation.service';
import rdLogo from './assets/rd-station-default.svg';

function App() {
  const [recommendations, setRecommendations] = useState([]);
  const { products } = useProducts();

  const handleRecommend = useCallback((formData) => {
    const recs = recommendationService.getRecommendations(formData, products);
    setRecommendations(recs);
  }, [products]);

  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <header className="mb-6">
          <h1 className="text-3xl font-bold">Recomendador de Produtos
            <img
            src={rdLogo}
            alt="RD Station"
            className='h-12 inline-block ml-2'  
            />        
            </h1>
          <p className="text-gray-700 mt-2">
            Use o formulário abaixo para selecionar suas preferências e funcionalidades desejadas
            e receba recomendações personalizadas dos produtos que melhor atendem ao seu contexto.
          </p>
        </header>

        <main className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-8">
          <section>
            <Form onRecommend={handleRecommend} />
          </section>

          <aside>
            <RecommendationList recommendations={recommendations} />
          </aside>
        </main>
      </div>
    </div>
  );
}

export default App;
