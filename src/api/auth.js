import axios from "axios";

const BASE_URL = "http://localhost:5000/users";

export function register(data) {
  return axios.post(`${BASE_URL}/register`, data, {
    headers: {
      "Content-Type": "application/json",
    },
  });
}

export function login(email, password) {
  return axios.post(`${BASE_URL}/login?email=${email}&password=${password}`);
}

export function getAll() {
  return axios.get(`${BASE_URL}/all`);
}

export function updateUser(id, data) {
  return axios.put(`${BASE_URL}/update/${id}`, data);
}

export function deleteUser(id) {
  return axios.delete(`${BASE_URL}/delete/${id}`);
}


