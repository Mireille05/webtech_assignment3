import axios from "axios";

const BASE_URL = "http://localhost:5000/locations";

export function getAllLocations() {
  return axios.get(`${BASE_URL}/all`);
}

export function addLocation(data) {
  return axios.post(`${BASE_URL}/add`, data, {
    headers: {
      "Content-Type": "application/json",
    },
  });
}

export function updateLocation(id, data) {
  return axios.put(`${BASE_URL}/update/${id}`, data);
}

export function deleteLocation(id) {
  return axios.delete(`${BASE_URL}/delete/${id}`);
}
