'use strict';

function fetchData(url) {
  const state = {
    data: [],
    isLoading: true,
    error: null,
  };

  (async () => {
    try {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`Ошибка запроса: ${response.status} ${response.statusText}`);
      }

      state.data = await response.json();
    } catch (error) {
      state.error = error;
    } finally {
      state.isLoading = false;
    }
  })();

  return state;
}

module.exports = fetchData;
