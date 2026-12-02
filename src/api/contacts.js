const API_URL = 'https://randomuser.me/api/?results=30&nat=tr&seed=bsm447d';

export const fetchContacts = async () => {
  const response = await fetch(API_URL);
  const data = await response.json();
  return data.results;
};
