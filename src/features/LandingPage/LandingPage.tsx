import { Box, Flex, Heading, Text, ScrollArea } from '@radix-ui/themes';
import { useGetNowPlayingMovie, useGetPopularMovie } from './hooks';
import Loader from '../../components/Loader/Loader';
import { imageUrl } from '../../libs/imageUrl';
import ButtonComponent from '../../components/Button/Button';
import { MdPlayCircleFilled } from 'react-icons/md';
import Card from '../../components/Card/Card';

const randomIndex = Math.floor(Math.random() * 10);

export default function LandingPage() {
  const { data: dataPopular, isLoading, isError } = useGetPopularMovie();

  const { data: nowPlaying } = useGetNowPlayingMovie();

  const listPopularMovie = dataPopular?.results;
  const listNowPlayingMovie = nowPlaying?.results;
  const exampleMovie = dataPopular?.results[randomIndex];
  const exampleImage = `${imageUrl}${exampleMovie?.backdrop_path}`;

  if (isLoading) {
    return (
      <Flex
        justify={'center'}
        align={'center'}
        className='h-screen'
      >
        <Loader />
      </Flex>
    );
  }

  if (isError) {
    return (
      <Flex
        justify={'center'}
        align={'center'}
        className='h-screen'
      >
        <Text>Gagal memuat Movie</Text>
      </Flex>
    );
  }

  return (
    <Box>
      <Box className='relative bg-red-900'>
        <Box className='absolute bottom-2 p-4 bg-black/50'>
          <Box>
            <Heading mb={'4'}>{exampleMovie?.title}</Heading>
            <Text>{exampleMovie?.overview}</Text>
          </Box>

          <Flex
            direction={'column'}
            gap={'4'}
            mt={'4'}
          >
            <ButtonComponent
              withIcon
              Icon={<MdPlayCircleFilled />}
              title='Watch Trailer'
              background='red'
            />

            <ButtonComponent title='See Detail' />
          </Flex>
        </Box>
        <Box className='rounded-md'>
          <img
            src={exampleImage}
            className='h-[600px] object-cover rounded-md'
          />
        </Box>
      </Box>

      <Box
        mt='8'
        className='p-4'
      >
        <Box className='mb-4'>
          <Heading>Trending Now</Heading>
        </Box>

        <ScrollArea
          scrollbars='horizontal'
          type='scroll'
        >
          <Flex
            gap={'4'}
            overflowX={'scroll'}
          >
            {listPopularMovie?.map((movie) => {
              return <Card movie={movie} />;
            })}
          </Flex>
        </ScrollArea>
      </Box>

      <Box className='p-4'>
        <Box className='mb-4'>
          <Heading>New Release</Heading>
        </Box>

        <Flex
          gap={'4'}
          wrap={'wrap'}
        >
          {listNowPlayingMovie?.map((movie) => {
            return <Card movie={movie} />;
          })}
        </Flex>
      </Box>
    </Box>
  );
}
