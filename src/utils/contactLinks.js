export const getPhoneUrl = (number) => `tel:${number.replace(/[^\d+]/g, '')}`;

export const getEmailUrl = (email) => `mailto:${email}`;
