import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Basics from './pages/Basics';
import Encoding from './pages/Encoding';
import Decoding from './pages/Decoding';
import History from './pages/History';
import InteractiveDemo from './pages/InteractiveDemo';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="basics" element={<Basics />} />
        <Route path="encoding" element={<Encoding />} />
        <Route path="decoding" element={<Decoding />} />
        <Route path="history" element={<History />} />
        <Route path="interactive" element={<InteractiveDemo />} />
      </Route>
    </Routes>
  );
}

export default App;
