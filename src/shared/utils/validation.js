// Form validation helpers. They return an object of error messages (empty object = valid).
export const isValidEmail = (email) => /^\S+@\S+\.\S+$/.test(email);

export function validateAuth({name = '', email = '', pw = ''}, isRegister = false) {
  const errors = {};
  if (isRegister && name.trim().length < 2) errors.name = 'Enter your name (2+ letters).';
  if (!isValidEmail(email)) errors.email = 'Enter a valid email.';
  if (pw.length < 6) errors.pw = 'Password needs 6+ characters.';
  return errors;
}

export function validateContact({name = '', email = '', msg = ''}) {
  const errors = {};
  if (name.trim().length < 2) errors.name = 'Enter your name.';
  if (!isValidEmail(email)) errors.email = 'Enter a valid email.';
  if (msg.trim().length < 10) errors.msg = 'Message needs 10+ characters.';
  return errors;
}
