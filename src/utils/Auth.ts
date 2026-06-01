// Basic utility functions for handling the JWT token

export const setToken = (token: string) => {
    localStorage.setItem('studentToken', token);
  };
  
  export const getToken = () => {
    return localStorage.getItem('studentToken');
  };
  
  export const removeToken = () => {
    localStorage.removeItem('studentToken');
  };
  
  // A simple function to check if a user is logged in
  export const isAuthenticated = () => {
    const token = getToken();
    return token !== null;
  };
  
