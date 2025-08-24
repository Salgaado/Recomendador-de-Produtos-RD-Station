// Normalizei todas as strings pra evitar diferença de maiúsculas e minúsculas  ou espaços extras. Assim todo tipo escrito de "vendas" são tratados da mesma forma.
function toSet(arr) {
  const norm = (v) =>
    typeof v === 'string' ? v.trim().toLowerCase() : v;
  return new Set((arr || []).filter(Boolean).map(norm));
}

function detectMode(formData = {}, modeArg) {
  const v =
    modeArg ??
    formData.selectedRecommendationType ??
    formData.mode ??
    formData.selectionMode ??
    formData.resultMode ??
    formData.returnMode ??
    formData.type ??
    formData.output;

  if (
    v === 'SingleProduct' ||
    v === 'single' ||
    v === 'singleProduct' ||
    formData.isSingleProduct === true ||
    formData.singleProduct === true ||
    formData.limit === 1 ||
    formData.requestedProducts === 1 ||
    formData.max === 1
  )
    return 'SingleProduct';

  if (
    v === 'MultipleProducts' ||
    v === 'multiple' ||
    v === 'multipleProducts'
  ) {
    return 'MultipleProducts';
  }

  return 'SingleProduct';
}

function scoreProduct(product, formData) {
  const selPrefs = toSet(
    formData?.selectedPreferences || formData?.selectPreference
  );
  const selFeats = toSet(
    formData?.selectedFeatures || formData?.selectFeatures
  );

  const prodPrefs = toSet(product?.preferences);
  const prodFeats = toSet(product?.features);
  const prodCategory =
    typeof product?.category === 'string'
      ? product.category.trim().toLowerCase()
      : product?.category;

  let score = 0;

  selPrefs.forEach((p) => {
    if (prodPrefs.has(p)) score += 2;
  });

  if (prodCategory && selPrefs.has(prodCategory)) {
    score += 2;
  }

  selFeats.forEach((f) => {
    if (prodFeats.has(f)) score += 1;
  });

  if (
    typeof formData?.minRating === 'number' &&
    typeof product?.rating === 'number' &&
    product.rating >= formData.minRating
  ) {
    score += 2;
  }

  return score;
}

const getRecommendations = (
  formData = { selectedPreferences: [], selectedFeatures: [] },
  products = [],
  modeArg
) => {
  const mode = detectMode(formData, modeArg);

  const scored = products.map((p, idx) => ({
    product: p,
    index: idx,
    score: scoreProduct(p, formData),
  }));

  const valid = scored.filter((s) => s.score > 0);

  if (mode === 'SingleProduct') {
    if (valid.length === 0) return [];
    const maxScore = Math.max(...valid.map((s) => s.score));
    const lastOfMax = valid.filter((s) => s.score === maxScore).pop();
    return [lastOfMax.product]; // Em caso de empate, decidi retornar o último da lista essa regra foi regra definida no desafio.
  }

  valid.sort((a, b) => b.score - a.score || a.index - b.index);
  return valid.map((v) => v.product);
};

export default { getRecommendations };
