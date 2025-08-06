import { Routes, Route } from 'react-router-dom';
import NicknamePage from './pages/NicknamePage';
import PresentationsPage from './pages/PresentationsPage';
import PresentationRoom from './pages/PresentationRoom';

function App() {
  return (
    <Routes>
      <Route path="/" element={<NicknamePage />} />
      <Route path="/presentations" element={<PresentationsPage />} />
      <Route path="/presentations/:id" element={<PresentationRoom />} />
    </Routes>
  );
}

export default App;
