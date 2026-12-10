
export function validateEmail(email) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return emailPattern.test(email.trim());
}

export function capitalizeFirstLetter(text) {
  if (!text) return "";

  return text.charAt(0).toUpperCase() + text.slice(1);
}
