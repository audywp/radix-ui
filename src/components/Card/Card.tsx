import { Box, Flex, Text } from '@radix-ui/themes';

import type { IMovie } from '../../features/LandingPage/type';
import { imageUrl } from '../../libs/imageUrl';
import { IoStar } from 'react-icons/io5';

export default function Card({ movie }: { movie: IMovie }) {
  return (
    <Box width='160px'>
      <img
        alt={movie.title}
        src={`${imageUrl}${movie.poster_path}`}
        className='h-60 w-fit'
      />
      <Box mt={'4'}>
        <Text
          size={'4'}
          weight={'bold'}
          as='p'
        >
          {movie.title}
        </Text>
        <Flex
          gap={'2'}
          align={'center'}
        >
          <IoStar className='text-yellow-300 text-2xl' />
          <Text as='p'>{movie.vote_average.toFixed(1)} / 10</Text>
        </Flex>
      </Box>
    </Box>
  );
}
