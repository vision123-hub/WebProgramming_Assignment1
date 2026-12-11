import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Projects from './pages/Projects.jsx';
import ProjectDetail from './pages/ProjectDetail.jsx';
import CodeChallenge from './pages/CodeChallenge.jsx';
import NotFound from './pages/NotFound.jsx';
import Exercises from './pages/Exercises.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="projects" element={<Projects />} />
        <Route path="projects/:name" element={<ProjectDetail />} />
        <Route path="code-challenge" element={<CodeChallenge />} />
        <Route
          path="code-challenge/projects/:name"
          element={
            <ProjectDetail
              commitCount={5}
              backTo="/code-challenge/"
              backLabel="Code Challenge"
            />
          }
        />
        <Route path="exercises" element={<Exercises />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
