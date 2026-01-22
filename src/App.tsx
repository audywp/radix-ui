import { Route, Routes } from 'react-router';
import './App.css';
import { Box } from '@radix-ui/themes';
import LandingPage from './features/LandingPage/LandingPage';
import DetailPage from './features/detail/DetailPage';
import Navbar from './components/Navbar/Navbar';

function App() {
  return (
    <Box className=' bg-black text-white'>
      <Navbar />
      <Routes>
        <Route
          path='/'
          element={<LandingPage />}
        />

        <Route
          path='/detail'
          element={<DetailPage />}
        />
      </Routes>
    </Box>
  );
}

export default App;
