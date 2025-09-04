import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen relative overflow-hidden">
        {/* Background Elements */}
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-indigo-50 via-white to-blue-50" />
          <div className="floating-shape top-20 left-10 w-72 h-72 bg-gradient-to-tr from-blue-400/20 to-purple-400/20 rounded-full animate-float" />
          <div className="floating-shape bottom-20 right-10 w-96 h-96 bg-gradient-to-tr from-teal-400/20 to-indigo-400/20 rounded-full animate-float-delayed" />
          <div className="floating-shape top-1/2 left-1/3 w-64 h-64 bg-gradient-to-tr from-yellow-400/20 to-pink-400/20 rounded-full animate-float" />
        </div>
        
        <Navbar />
        <main className="flex-1 pt-20 relative z-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
