export const isLoggedIn = () => {
  return localStorage.getItem("username") !== null;
};

export const logout = () => {
  localStorage.clear();

  localStorage.setItem("logout", Date.now());

  window.location.href = "/";
};