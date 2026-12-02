import { useEffect, useState } from 'react';
import { fetchContacts } from '../api/contacts';

export const useContacts = () => {
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    fetchContacts().then(setContacts);
  }, []);

  return { contacts };
};
