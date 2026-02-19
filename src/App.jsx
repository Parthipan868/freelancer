import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Landing from './pages/Landing';
import Generate from './pages/Generate';
import Saved from './pages/Saved';
import IdeaDetail from './pages/IdeaDetail';
import Login from './pages/Login';
import Signup from './pages/Signup';
import About from './pages/About';
import RoadmapCreate from './pages/RoadmapCreate';
import IdeaVault from './pages/IdeaVault';
import './styles/globals.css';

function MainLayout({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}

function App() {
  return (
    <Router>
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: 'var(--bg-card)',
            color: 'var(--text-primary)',
            border: '1px solid var(--border)',
            fontFamily: 'var(--font-body)',
          }
        }}
      />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/" element={<MainLayout><Landing /></MainLayout>} />
        <Route path="/generate" element={<MainLayout><Generate /></MainLayout>} />
        <Route path="/saved" element={<MainLayout><Saved /></MainLayout>} />
        <Route path="/idea/:id" element={<MainLayout><IdeaDetail /></MainLayout>} />
        <Route path="/about" element={<MainLayout><About /></MainLayout>} />
        <Route path="/ideavault" element={<MainLayout><IdeaVault /></MainLayout>} />
        <Route path="/roadmap/create" element={<MainLayout><RoadmapCreate /></MainLayout>} />
      </Routes>
    </Router>
  );
}

export default App;
