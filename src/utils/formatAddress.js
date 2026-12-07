export const formatAddress = (location) => {
  const street = `${location.street.name} No: ${location.street.number}`;
  const cityLine = `${location.postcode} ${location.city} / ${location.state}`;
  return `${street}\n${cityLine}\n${location.country}`;
};
