import store from "../../src/store/authtokenstore.js"; 
import { setAccessToken, clearAccessToken } from "../../src/store/authtokenslice.js";


export const getToken = () => store.getState().auth.accessToken;
  


export const setToken = (t) => {
  store.dispatch(setAccessToken(t));
};

export const clearToken = () => {
  store.dispatch(clearAccessToken());
};

//admin
export const setadmin = () => localStorage.setItem("admin", true);
export const getAdmin = () => localStorage.getItem("admin");
export const clearadmin = () => localStorage.removeItem("admin");

//username oda name
export const setuserName = (e) => localStorage.setItem("username", e);
export const getusername = () => localStorage.getItem("username");
export const clearusername = () => localStorage.removeItem("username");

export const isAuthed = () => !!getToken();


