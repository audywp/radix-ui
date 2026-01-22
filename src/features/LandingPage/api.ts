import { api } from '../../services/api';

export const getPopularMovie = async () => {
  const response = await api.get('/movie/popular');

  return response.data;
};

export const getNowPlaying = async () => {
  const response = await api.get('/movie/now_playing');

  return response.data;
};
