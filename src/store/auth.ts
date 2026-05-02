export const ADMIN_USER = {
  username: 'whetron',
  // default password — change after first login
  password: 'ehs2026',
};

export function checkAuth(username: string, password: string): boolean {
  return username === ADMIN_USER.username && password === ADMIN_USER.password;
}
