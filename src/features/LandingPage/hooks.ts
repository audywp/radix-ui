import { useQuery } from '@tanstack/react-query';
import { getNowPlaying, getPopularMovie } from './api';
import type { IResponseMovie } from './type';
import { AxiosError } from 'axios';

export const useGetPopularMovie = () => {
  return useQuery<IResponseMovie, AxiosError>({
    queryKey: ['POPULAR'],
    queryFn: () => getPopularMovie(),
  });
};

export const useGetNowPlayingMovie = () => {
  return useQuery<IResponseMovie, AxiosError>({
    queryKey: ['NOW-PLAYING'],
    queryFn: () => getNowPlaying(),
  });
};
