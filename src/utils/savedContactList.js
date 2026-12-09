export const isContactInList = (list, uuid) => list.some((item) => item.login.uuid === uuid);

export const toggleContactInList = (list, contact) => {
  const uuid = contact.login.uuid;
  if (isContactInList(list, uuid)) {
    return list.filter((item) => item.login.uuid !== uuid);
  }
  return [...list, contact];
};
