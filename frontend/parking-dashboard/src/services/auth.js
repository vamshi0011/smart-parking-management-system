export const setAuth = () => {
  localStorage.setItem("loggedIn", "true");
};

export const logout = () => {
  localStorage.removeItem("loggedIn");
};

export const isAuthenticated = () => {
  return localStorage.getItem("loggedIn") === "true";
};