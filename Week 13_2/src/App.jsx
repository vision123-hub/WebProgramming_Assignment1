import { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import {
  CourseAbout,
  CourseCatalogHome,
  CourseCatalogLayout,
  CourseDetail,
  CourseList,
  PracticeLogin,
  PracticePrivate,
  PracticeReplaceSuccess,
  ProductReviewExercise,
  ReplaceNavigationExercise,
} from './pages/Practice.jsx';
import PracticeExercises from './pages/PracticeExercises.jsx';
import Home from './pages/Home.jsx';
import NotFound from './pages/NotFound.jsx';
import ProjectDetail from './pages/ProjectDetail.jsx';
import Projects from './pages/Projects.jsx';

export default function App() {
  const [practiceAuthenticated, setPracticeAuthenticated] = useState(false);

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="projects">
          <Route index element={<Projects />} />
          <Route path=":id" element={<ProjectDetail />} />
        </Route>
        <Route path="contact" element={<Contact />} />
        <Route path="practice">
          <Route index element={<PracticeExercises />} />
          <Route
            path="products/:productId/reviews/:reviewId"
            element={<ProductReviewExercise />}
          />
          <Route path="replace" element={<ReplaceNavigationExercise />} />
          <Route path="success" element={<PracticeReplaceSuccess />} />
          <Route
            path="login"
            element={
              <PracticeLogin
                onAuthenticate={() => setPracticeAuthenticated(true)}
              />
            }
          />
          <Route
            element={
              <ProtectedRoute isAuthenticated={practiceAuthenticated} />
            }
          >
            <Route
              path="private"
              element={
                <PracticePrivate
                  onSignOut={() => setPracticeAuthenticated(false)}
                />
              }
            />
          </Route>
          <Route path="catalog" element={<CourseCatalogLayout />}>
            <Route index element={<CourseCatalogHome />} />
            <Route path="courses" element={<CourseList />} />
            <Route path="courses/:id" element={<CourseDetail />} />
            <Route path="about" element={<CourseAbout />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
