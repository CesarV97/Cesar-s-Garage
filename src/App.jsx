import Home from './Pages/home.jsx';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Gallery from './Pages/gallery.jsx';

function App() {
  return (
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
        </Routes>
      </Router>

  )
}

export default App

