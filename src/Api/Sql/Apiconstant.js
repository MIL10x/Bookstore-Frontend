export const BASE_URL = "http://localhost:2028";
export const API = {
  SIGNUP: "/user/signup",
  LOGIN: "/user/login",
  BOOKS: "/book",
  ADD_BOOK: "/book/add",
  GET_BOOK: (id) => `/book/id/${id}`,
  UPDATE_BOOK: (id) => `/book/update/${id}`,
  DELETE_BOOK: (id) => `/book/delete/${id}`,
};