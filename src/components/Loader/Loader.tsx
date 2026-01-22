import { Box } from '@radix-ui/themes';
import { ImSpinner } from 'react-icons/im';

export default function Loader() {
  return (
    <Box className='animate-spin'>
      <ImSpinner className='text-white text-4xl' />
    </Box>
  );
}
