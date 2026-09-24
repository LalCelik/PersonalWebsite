import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar.js";

import About from "./pages/About.js";
import Experience from "./pages/Experience.js";
import Projects from "./pages/Projects.js";
import ProjectDetail from "./pages/ProjectDetail.js";
import ContactPage from "./pages/ContactPage.js";

import "./App.css";
import "./styles/Home.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <NavBar />

        <main className="main">
          <Routes>
            <Route path="/" element={<Projects />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
