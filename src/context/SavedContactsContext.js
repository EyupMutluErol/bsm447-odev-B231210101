import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Alert } from 'react-native';
import { loadSavedContacts, persistSavedContacts } from '../storage/savedContacts';
import { isContactInList, toggleContactInList } from '../utils/savedContactList';

const SavedContactsContext = createContext(null);

export const SavedContactsProvider = ({ children }) => {
  const [savedContacts, setSavedContacts] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    loadSavedContacts()
      .then(setSavedContacts)
      .catch(() => {
        Alert.alert('Kaydedilenler okunamadı', 'Kaydettiğiniz kişiler şu an gösterilemiyor.');
      })
      .finally(() => setLoaded(true));
  }, []);

  const isSaved = useCallback((uuid) => isContactInList(savedContacts, uuid), [savedContacts]);

  const toggleSaved = useCallback(
    async (contact) => {
      const previous = savedContacts;
      const next = toggleContactInList(previous, contact);
      setSavedContacts(next);
      try {
        await persistSavedContacts(next);
      } catch {
        setSavedContacts(previous);
        Alert.alert('Değişiklik kaydedilemedi', 'Lütfen tekrar deneyin.');
      }
    },
    [savedContacts]
  );

  const value = useMemo(
    () => ({ savedContacts, loaded, isSaved, toggleSaved }),
    [savedContacts, loaded, isSaved, toggleSaved]
  );

  return <SavedContactsContext.Provider value={value}>{children}</SavedContactsContext.Provider>;
};

export const useSavedContacts = () => {
  const context = useContext(SavedContactsContext);
  if (!context) {
    throw new Error('useSavedContacts, SavedContactsProvider içinde kullanılmalı.');
  }
  return context;
};
