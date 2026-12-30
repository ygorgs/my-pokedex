import axios from "axios";

const BASE_PATH = "https://pokeapi.co/api/v2";

export const api = axios.create({
  baseURL: BASE_PATH,
  timeout: 10000,
});
