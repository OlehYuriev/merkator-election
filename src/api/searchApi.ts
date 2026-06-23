const API_BASE_URL = "http://100.96.69.118";

export const searchMapObjects = async (query: string) => {
  const normalizedQuery = query.trim();

  if (!normalizedQuery) {
    return [];
  }

  const response = await fetch(
    `${API_BASE_URL}/api/v1/street/search?q=${encodeURIComponent(normalizedQuery)}&limit=100`,
  );

  if (!response.ok) {
    throw new Error(`Failed to search map objects. Status: ${response.status}`);
  }

  const data = await response.json();

  if (Array.isArray(data)) {
    return data;
  }

  if (Array.isArray(data.results)) {
    return data.results;
  }

  if (Array.isArray(data.features)) {
    return data.features;
  }

  return [];
};
