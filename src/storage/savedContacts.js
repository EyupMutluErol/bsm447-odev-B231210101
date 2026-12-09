import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'savedContacts';

export const loadSavedContacts = async () => {
  const json = await AsyncStorage.getItem(STORAGE_KEY);
  return json ? JSON.parse(json) : [];
};

export const persistSavedContacts = async (contacts) => {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
};
