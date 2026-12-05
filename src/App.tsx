import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ProjectsProvider } from './context/ProjectsContext';
import { ScrollToTop } from './components/ScrollToTop';
import { AppLayout } from './components/AppLayout';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { GuidesLayout } from './pages/guides/GuidesLayout';
import { GuidesOverviewPage } from './pages/guides/GuidesOverviewPage';
import { GuidesRoutingPage } from './pages/guides/GuidesRoutingPage';
import { GuidesStylingPage } from './pages/guides/GuidesStylingPage';
import { GuidesTypeScriptPage } from './pages/guides/GuidesTypeScriptPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  return (
    <ProjectsProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<AppLayout />}>
            <Route index element={<HomePage />} />
            <Route path="projects" element={<ProjectsPage />} />
            <Route path="projects/:slug" element={<ProjectDetailPage />} />

            <Route path="guides" element={<GuidesLayout />}>
              <Route index element={<GuidesOverviewPage />} />
              <Route path="routing" element={<GuidesRoutingPage />} />
              <Route path="styling" element={<GuidesStylingPage />} />
              <Route path="typescript" element={<GuidesTypeScriptPage />} />
            </Route>

            <Route path="about" element={<AboutPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ProjectsProvider>
  );
}
