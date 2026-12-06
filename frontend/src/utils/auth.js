const USER_KEY = "user";
const DOCTOR_KEY = "doctor";
const TOKEN_KEY = "token";

/* ================= USER (PATIENT) ================= */
export const saveUser = (user) => {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
};

export const getUser = () => {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY));
  } catch {
    return null;
  }
};

/* ================= TOKEN ================= */
export const saveToken = (token) => {
  localStorage.setItem(TOKEN_KEY, token);
};

export const getToken = () => {
  return localStorage.getItem(TOKEN_KEY);
};

/* ================= DOCTOR AUTH ================= */
export const saveAuth = (data) => {
  localStorage.setItem(TOKEN_KEY, data.token);
  localStorage.setItem(DOCTOR_KEY, JSON.stringify(data.doctor));
};

export const getDoctor = () => {
  try {
    return JSON.parse(localStorage.getItem(DOCTOR_KEY));
  } catch {
    return null;
  }
};

/* ================= LOGOUT ================= */
export const logout = () => {
  localStorage.removeItem(USER_KEY);
  localStorage.removeItem(DOCTOR_KEY);
  localStorage.removeItem(TOKEN_KEY);
};