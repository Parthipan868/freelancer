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
import IdeaGen from './pages/IdeaGen';
import IdeaGenPick from './pages/IdeaGenPick';
import IdeaGenBrainstorm from './pages/IdeaGenBrainstorm';
import IdeaGenRoadmap from './pages/IdeaGenRoadmap';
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
        <Route path="/ideagen" element={<MainLayout><IdeaGen /></MainLayout>} />
        <Route path="/ideagen/pick" element={<MainLayout><IdeaGenPick /></MainLayout>} />
        <Route path="/ideagen/brainstorm/:id" element={<IdeaGenBrainstorm />} />
        <Route path="/ideagen/roadmap/:id" element={<MainLayout><IdeaGenRoadmap /></MainLayout>} />
      </Routes>
    </Router>
  );
}

export default App;
