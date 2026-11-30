// src\App.jsx
import { lazy, Suspense } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Layout'
import PermissionRoute from './pages/PermissionRoute'
import ProtectedRoute from './pages/ProtectedRoute'
import { AdminProvider } from './context/AdminContext'
import { ContactsProvider } from './context/Contacts/ContactsContext'

// ==========================================
// Lazy Loading - Pages
// ==========================================
const Settings = lazy(() => import('./pages/Settings'))
const NotFound = lazy(() => import('./pages/NotFound'))
const Dashboard = lazy(() => import('./pages/Dashboard'))
const Login = lazy(() => import('./pages/Login'))
const ExhibitionsProvider = lazy(() => import("./context/Exhibitions/allExhibitionsContext").then((module) => ({ default: module.AllExhibitionsProvider, })));

// Exhibitions
const Exhibitions = lazy(() => import('./pages/Exhibitions'))
const ExhibitionsLayout = lazy(() => import("./layouts/ExhibitionsLayout"));
const AddExhibition = lazy(() => import('./components/Exhibitions/AddExhibition'))
const ManageExhibitions = lazy(() => import('./components/Exhibitions/ManageExhibitions'))
const ExhibitionCategories = lazy(() => import('./components/Exhibitions/ExhibitionCategories'))
const ExhibitionSectors = lazy(() => import('./components/Exhibitions/ExhibitionSectors'))
const EditExhibition = lazy(() => import('./components/Exhibitions/EditExhibition'))
const ExhibitionsHero = lazy(() => import('./components/Exhibitions/ExhibitionsHero'))
const ExhibitionsSEO = lazy(() => import('./components/Exhibitions/ExhibitionsSEO'))

// About
const About = lazy(() => import('./pages/About'))
const AboutsLayout = lazy(() => import('./layouts/AboutsLayout'))
const AboutHero = lazy(() => import('./components/Abouts/AboutHero'))
const Content = lazy(() => import('./components/Abouts/Content'))
const AboutStats = lazy(() => import('./components/Abouts/AboutStats'))
const WhyUs = lazy(() => import('./components/Abouts/WhyUs'))
const Team = lazy(() => import('./components/Abouts/Team'))
const Partners = lazy(() => import('./components/Abouts/partners'))
const AboutSEO = lazy(() => import('./components/Abouts/AboutSEO'))

// Services
const ServicesLayout = lazy(() => import('./layouts/ServicesLayout'))
const Services = lazy(() => import('./pages/Services'))
const ServicesHero = lazy(() => import('./components/Services/ServicesHero'))
const Itroduction = lazy(() => import('./components/Services/Itroduction'))
const Lists = lazy(() => import('./components/Services/Lists'))
const AddServices = lazy(() => import('./components/Services/AddServices'))
const EditServices = lazy(() => import('./components/Services/EditServices'))
const ServicesWhyUs = lazy(() => import('./components/Services/ServicesWhyUs'))
const ServiceSEO = lazy(() => import('./components/Services/ServiceSEO'))

// Blog
const BlogLayout = lazy(() => import('./layouts/BlogLayout'))
const Blog = lazy(() => import('./pages/Blog'))
const BlogHero = lazy(() => import('./components/Blog/BlogHero'))
const BlogSEO = lazy(() => import('./components/Blog/BlogSEO'))
const BlogCategories = lazy(() => import('./components/Blog/BlogCategories'))
const AddPost = lazy(() => import('./components/Blog/AddPost'))
const EditBlogPost = lazy(() => import('./components/Blog/EditBlogPost'))
const ManageBlogPosts = lazy(() => import('./components/Blog/ManageBlogPosts'))

// Sessions
const SessionsLayout = lazy(() => import('./layouts/SessionsLayout'))
const Sessions = lazy(() => import('./pages/Sessions'))
const AddSession = lazy(() => import('./components/Sessions/AddSession'))
const EditSession = lazy(() => import('./components/Sessions/EditSession'))

// Settings
const SettingsLayout = lazy(() => import('./layouts/SettingsLayout'))
const ManageAdmins = lazy(() => import('./components/Admins/ManageAdmins'))
const ThemeSettings = lazy(() => import('./components/Settings/ThemeSettings'))
const HomepageSettings = lazy(() => import('./components/Settings/HomepageSettings'))

// Home
const Home = lazy(() => import('./pages/Home'))
const HomeLayout = lazy(() => import('./layouts/HomeLayout'))
const MainHero = lazy(() => import('./components/Home/MainHero'))
const HomeSeo = lazy(() => import('./components/Home/HomeSeo'))

// Contacts
const Contacts = lazy(() => import('./pages/Contacts'))

// ==========================================
// Loading Fallback
// ==========================================
function PageLoader() {
  return (
    <div
      className="flex min-h-[40vh] items-center justify-center"
      dir="rtl"
      role="status"
      aria-live="polite"
    >
      <div className="flex flex-col items-center gap-3">
        <div className="h-9 w-9 animate-spin rounded-full border-4 border-gray-200 border-t-amber-500" />
        <p className="text-sm text-gray-500">
          جاري تحميل الصفحة...
        </p>
      </div>
    </div>
  )
}

// Wrap lazy components with Suspense
function renderLazy(Component) {
  return (
    <Suspense fallback={<PageLoader />}>
      <Component />
    </Suspense>
  )
}

// ==========================================
// Router
// ==========================================
const route = createBrowserRouter([
  {
    path: '/adminPanel',
    element: (
      <ProtectedRoute>
        <Layout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: renderLazy(Dashboard),
      },

      // Exhibitions
      {
        path: "exhibitions",
        element: (
          <PermissionRoute permission="exhibitions">
            <Suspense fallback={<PageLoader />}>
              <ExhibitionsProvider>
                {renderLazy(ExhibitionsLayout)}
              </ExhibitionsProvider>
            </Suspense>
          </PermissionRoute>
        ),
        children: [
          { index: true, element: renderLazy(Exhibitions) },
          { path: "add", element: renderLazy(AddExhibition) },
          { path: "manage", element: renderLazy(ManageExhibitions) },
          { path: "hero", element: renderLazy(ExhibitionsHero) },
          { path: "categories", element: renderLazy(ExhibitionCategories) },
          { path: "sectors", element: renderLazy(ExhibitionSectors) },
          { path: "edit/:id", element: renderLazy(EditExhibition) },
          { path: "seo", element: renderLazy(ExhibitionsSEO) },
        ],
      },

      // About
      {
        path: 'about',
        element: (
          <PermissionRoute permission="about">
            {renderLazy(AboutsLayout)}
          </PermissionRoute>
        ),
        children: [
          { index: true, element: renderLazy(About) },
          { path: 'hero', element: renderLazy(AboutHero) },
          { path: 'content', element: renderLazy(Content) },
          { path: 'stats', element: renderLazy(AboutStats) },
          { path: 'why-us', element: renderLazy(WhyUs) },
          { path: 'team', element: renderLazy(Team) },
          { path: 'partners', element: renderLazy(Partners) },
          { path: 'seo', element: renderLazy(AboutSEO) },
        ],
      },

      // Services
      {
        path: 'services',
        element: (
          <PermissionRoute permission="services">
            {renderLazy(ServicesLayout)}
          </PermissionRoute>
        ),
        children: [
          { index: true, element: renderLazy(Services) },
          { path: 'hero', element: renderLazy(ServicesHero) },
          { path: 'content', element: renderLazy(Itroduction) },
          { path: 'lists', element: renderLazy(Lists) },
          { path: 'add', element: renderLazy(AddServices) },
          { path: 'edit/:id', element: renderLazy(EditServices) },
          { path: 'why-us', element: renderLazy(ServicesWhyUs) },
          { path: 'seo', element: renderLazy(ServiceSEO) },
        ],
      },

      // Blog
      {
        path: 'blog',
        element: (
          <PermissionRoute permission="blog">
            {renderLazy(BlogLayout)}
          </PermissionRoute>
        ),
        children: [
          { index: true, element: renderLazy(Blog) },
          { path: 'hero', element: renderLazy(BlogHero) },
          { path: 'categories', element: renderLazy(BlogCategories) },
          { path: 'manage', element: renderLazy(ManageBlogPosts) },
          { path: 'add', element: renderLazy(AddPost) },
          { path: 'edit/:id', element: renderLazy(EditBlogPost) },
          { path: 'seo', element: renderLazy(BlogSEO) },
        ],
      },

      // Sessions
      {
        path: 'sessions',
        element: (
          <PermissionRoute permission="sessions">
            {renderLazy(SessionsLayout)}
          </PermissionRoute>
        ),
        children: [
          { index: true, element: renderLazy(Sessions) },
          { path: 'add', element: renderLazy(AddSession) },
          { path: 'edit/:id', element: renderLazy(EditSession) },
        ],
      },

      // Settings
      {
        path: 'setting',
        element: (
          <PermissionRoute permission="setting">
            {renderLazy(SettingsLayout)}
          </PermissionRoute>
        ),
        children: [
          { index: true, element: renderLazy(Settings) },
          { path: 'theme', element: renderLazy(ThemeSettings) },
          { path: 'homepage', element: renderLazy(HomepageSettings) },
        ],
      },

      // Home
      {
        path: 'home',
        element: (
          <PermissionRoute permission="setting">
            {renderLazy(HomeLayout)}
          </PermissionRoute>
        ),
        children: [
          { index: true, element: renderLazy(Home) },
          { path: 'hero', element: renderLazy(MainHero) },
          { path: 'seo', element: renderLazy(HomeSeo) },
        ],
      },

      // Contacts
      {
        path: 'contacts',
        element: (
          <PermissionRoute permission="contacts">
            <ContactsProvider>
              {renderLazy(Contacts)}
            </ContactsProvider>
          </PermissionRoute>
        ),
      },

      // Admins
      {
        path: 'admins',
        element: (
          <PermissionRoute permission="admins">
            {renderLazy(ManageAdmins)}
          </PermissionRoute>
        ),
      },
    ],
  },

  // Login
  {
    path: '/adminPanel/login',
    element: renderLazy(Login),
  },

  // Not Found
  {
    path: '/adminPanel/*',
    element: renderLazy(NotFound),
  },
])

// ==========================================
// App
// ==========================================
export default function App() {
  return (
    <AdminProvider>
      <RouterProvider router={route} />
    </AdminProvider>
  )
}
