import { BrowserRouter, Routes, Route } from "react-router-dom";
import Character from "./components/Character.js";
import NavBar from "./components/NavBar.js";

import Home from "./pages/Home.js";
import About from "./pages/About.js";
import Projects from "./pages/Projects.js";
import ContactPage from "./pages/ContactPage.js";

import "./App.css";
import "./styles/Home.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Character />
        <NavBar />

        <main className="main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>

        <footer className="footer">
          <small>© {new Date().getFullYear()} Lal Celikbilek</small>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
