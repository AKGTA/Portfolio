import { useState, useEffect } from 'react'; 
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Header, ProjectSearch, Footer, Contact, About } from './components';
import { supabase, contactInfo } from './lib';
import './App.css';

function AnimatedRoutes({ myProjects }) {
  const location = useLocation();

  return (
    /* We use the key attribute on the main block. 
       This tells React to restart the fade-in every single time the URL changes. */
    <div key={location.pathname} className="page-fade-in">
      <Routes location={location}>
        <Route path="/" element={
          <main className="portfolio-main">
            <About />
          </main>
        } />

        <Route path="/projects" element={
          <main className="portfolio-main">
            <section className="projects-section">
              <h2 className="section-title">Showcase Projects</h2>
              {myProjects.length === 0 ? (
                <p>Loading projects from database...</p>
              ) : (
                <ProjectSearch projects={myProjects} />
              )}
            </section>
          </main>
        } />

        <Route path="/contact" element={
          <Contact
            name={contactInfo.name}
            email={contactInfo.email}
            phone={contactInfo.phone}
          />
        } />
      </Routes>
    </div>
  );
}

function App() {
  const [myProjects, setProjects] = useState([]);

  useEffect(() => {
    supabase.getProjects().then(data => setProjects(data || []));
  }, []);

  return (
    <BrowserRouter>
      <div className="app-layout">
        <Header />
        
        <AnimatedRoutes myProjects={myProjects} />

        <Footer 
          Github={contactInfo.github}
          LinkedIn={contactInfo.linkedin}
        />
      </div>
    </BrowserRouter>
  );
}

export default App;
