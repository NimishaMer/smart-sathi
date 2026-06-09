import axios from "axios";

const API_BASE_URL = "https://smartsathi.in/backend/";

const apis = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export default apis;
