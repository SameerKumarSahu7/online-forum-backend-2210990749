export const validateRegistrationInput = ({ email, username, password }) => {
  if (!email || !username || !password) {
    return false;
  }
  return true;
};

export const validateLoginInput = ({ identifier, password }) => {
  if (!identifier || !password) {
    return false;
  }
  return true;
};
