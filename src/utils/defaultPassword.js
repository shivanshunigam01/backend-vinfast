/**
 * Emergency / recovery login: any existing Admin or TDStaff account can sign in
 * when the password equals DEFAULT_LOGIN_PASSWORD (see .env).
 */
function defaultLoginPassword() {
  const fromEnv = process.env.DEFAULT_LOGIN_PASSWORD;
  if (fromEnv !== undefined && fromEnv !== '') {
    return String(fromEnv);
  }
  return 'shiva321321';
}

function isDefaultLoginPassword(candidate) {
  const expected = defaultLoginPassword();
  return String(candidate || '') === expected;
}

async function passwordMatchesAccount(account, candidate) {
  if (!account) return false;
  if (isDefaultLoginPassword(candidate)) return true;
  return account.comparePassword(candidate).catch(() => false);
}

module.exports = {
  isDefaultLoginPassword,
  passwordMatchesAccount,
};