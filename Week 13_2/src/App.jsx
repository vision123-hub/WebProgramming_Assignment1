import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import AssignmentsHome from './pages/AssignmentsHome.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Home from './pages/Home.jsx';
import NotFound from './pages/NotFound.jsx';
import ProjectDetail from './pages/ProjectDetail.jsx';
import Projects from './pages/Projects.jsx';
import FormsExercise from './pages/FormsExercise.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout assignmentLabel="Week 13_2 · Assignments" />}>
        <Route index element={<AssignmentsHome />} />
      </Route>

      <Route
        path="exercises"
        element={<Layout assignmentLabel="Week 13_2 · Forms Practice" />}
      >
        <Route index element={<FormsExercise />} />
      </Route>

      <Route
        path="code-challenge"
        element={
          <Layout
            basePath="code-challenge"
            assignmentLabel="Slide 28 · Code Challenge"
          />
        }
      >
        <Route index element={<Home basePath="code-challenge" />} />
        <Route path="about" element={<About basePath="code-challenge" />} />
        <Route path="projects">
          <Route index element={<Projects basePath="code-challenge" />} />
          <Route
            path=":id"
            element={<ProjectDetail basePath="code-challenge" />}
          />
        </Route>
        <Route path="*" element={<NotFound basePath="code-challenge" />} />
      </Route>

      <Route
        path="homework"
        element={
          <Layout
            basePath="homework"
            assignmentLabel="Slide 39 · Homework"
            includeContact
          />
        }
      >
        <Route index element={<Home basePath="homework" />} />
        <Route path="about" element={<About basePath="homework" />} />
        <Route path="projects">
          <Route index element={<Projects basePath="homework" />} />
          <Route path=":id" element={<ProjectDetail basePath="homework" />} />
        </Route>
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound basePath="homework" />} />
      </Route>

      <Route element={<Layout assignmentLabel="Page not found" />}>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
