import { api } from "../api";
import type {
  PokemonDetailsResponse,
  PokemonListResponse,
} from "../types/pokemon";

export const getPokemonList = async (
  limit: number = 10,
  offSet: number = 0,
): Promise<PokemonListResponse> => {
  const response = await api.get(`/pokemon?limit=${limit}&offset=${offSet}`);
  return response.data;
};

export const getPokemonDetails = async (
  name: string,
): Promise<PokemonDetailsResponse> => {
  const response = await api.get(`/pokemon/${name}`);
  return response.data;
};
