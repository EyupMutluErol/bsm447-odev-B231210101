const API_URL = 'https://randomuser.me/api/?results=30&nat=tr&seed=bsm447d';

export const fetchContacts = async () => {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error(`Sunucu hatası: ${response.status}`);
  }
  const data = await response.json();
  return data.results;
};
