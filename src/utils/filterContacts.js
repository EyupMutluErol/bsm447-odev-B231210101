export const AGE_GROUPS = [
  { key: 'all', label: 'Tümü' },
  { key: '18-30', label: '18–30', min: 18, max: 30 },
  { key: '31-50', label: '31–50', min: 31, max: 50 },
  { key: '51+', label: '51+', min: 51, max: Infinity },
];

export const normalizeText = (text) =>
  text.replace(/I/g, 'ı').replace(/İ/g, 'i').toLowerCase().trim();

const getFullName = (contact) => `${contact.name.first} ${contact.name.last}`;

const matchesQuery = (contact, search) =>
  !search || normalizeText(getFullName(contact)).includes(search);

const matchesAgeGroup = (contact, ageGroup) => {
  if (ageGroup.key === 'all') {
    return true;
  }
  const age = contact.dob.age;
  return age >= ageGroup.min && age <= ageGroup.max;
};

export const filterContacts = (contacts, query, ageGroupKey) => {
  const search = normalizeText(query);
  const ageGroup = AGE_GROUPS.find((group) => group.key === ageGroupKey);
  return contacts.filter(
    (contact) => matchesQuery(contact, search) && matchesAgeGroup(contact, ageGroup)
  );
};
