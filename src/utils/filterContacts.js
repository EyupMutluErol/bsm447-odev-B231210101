export const normalizeText = (text) =>
  text.replace(/I/g, 'ı').replace(/İ/g, 'i').toLowerCase().trim();

const getFullName = (contact) => `${contact.name.first} ${contact.name.last}`;

export const filterContacts = (contacts, query) => {
  const search = normalizeText(query);
  if (!search) {
    return contacts;
  }
  return contacts.filter((contact) => normalizeText(getFullName(contact)).includes(search));
};
