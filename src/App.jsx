import {lazy, Suspense} from 'react';
import {Routes, Route} from 'react-router-dom';
import PublicLayout from '@/app/layouts/PublicLayout.jsx';
import AppLayout from '@/app/layouts/AppLayout.jsx';
import Guard from '@/app/Guard.jsx';
import PopupHost from '@/app/popups/PopupHost.jsx';
import {Loading} from '@/shared/components/PageStates.jsx';

// Every page is lazy-loaded: its code is downloaded only when the route is first opened.

// Public pages (Member 1)
const Home = lazy(() => import('@/features/public-auth-admin/public/Home.jsx'));
const About = lazy(() => import('@/features/public-auth-admin/public/About.jsx'));
const Resources = lazy(() => import('@/features/public-auth-admin/public/Resources.jsx'));
const NotFound = lazy(() => import('@/features/public-auth-admin/public/NotFound.jsx'));
const FAQPage = lazy(() => import('@/features/public-auth-admin/public/FAQPage.jsx'));
const Contact = lazy(() => import('@/features/public-auth-admin/public/Contact.jsx'));

// Login and registration (Member 1)
const Login = lazy(() => import('@/features/public-auth-admin/auth/Login.jsx'));
const Register = lazy(() => import('@/features/public-auth-admin/auth/Register.jsx'));

// Admin panel (Member 1)
const AdminLayout = lazy(() => import('@/features/public-auth-admin/admin/AdminLayout.jsx'));
const AdminHome = lazy(() => import('@/features/public-auth-admin/admin/AdminHome.jsx'));
const AdminSection = lazy(() => import('@/features/public-auth-admin/admin/AdminSection.jsx'));

// Learning content (Member 2)
const LearnHub = lazy(() => import('@/features/learning/lessons/LearnHub.jsx'));
const TrackHub = lazy(() => import('@/features/learning/lessons/TrackHub.jsx'));
const Categories = lazy(() => import('@/features/learning/lessons/Categories.jsx'));
const Topic = lazy(() => import('@/features/learning/lessons/Topic.jsx'));
const Lesson = lazy(() => import('@/features/learning/lessons/Lesson.jsx'));

// Communication tools (Member 2)
const Translator = lazy(() => import('@/features/learning/tools/Translator.jsx'));
const Dictionary = lazy(() => import('@/features/learning/tools/Dictionary.jsx'));
const Communicate = lazy(() => import('@/features/learning/tools/Communicate.jsx'));
const Emergency = lazy(() => import('@/features/learning/tools/Emergency.jsx'));
const Scenarios = lazy(() => import('@/features/learning/tools/Scenarios.jsx'));
const Scenario = lazy(() => import('@/features/learning/tools/Scenario.jsx'));

// Dashboard and account (Member 2)
const Dashboard = lazy(() => import('@/features/learning/account/Dashboard.jsx'));
const Library = lazy(() => import('@/features/learning/account/Library.jsx'));
const Notifications = lazy(() => import('@/features/learning/account/Notifications.jsx'));
const Profile = lazy(() => import('@/features/learning/account/Profile.jsx'));
const Settings = lazy(() => import('@/features/learning/account/Settings.jsx'));

// Practice and tests (Member 3)
const Practice = lazy(() => import('@/features/practice-progress/practice/Practice.jsx'));
const Match = lazy(() => import('@/features/practice-progress/practice/Match.jsx'));
const Instructions = lazy(() => import('@/features/practice-progress/practice/Instructions.jsx'));
const DailyTest = lazy(() => import('@/features/practice-progress/practice/DailyTest.jsx'));
const Result = lazy(() => import('@/features/practice-progress/practice/Result.jsx'));
const Review = lazy(() => import('@/features/practice-progress/practice/Review.jsx'));
const Revision = lazy(() => import('@/features/practice-progress/practice/Revision.jsx'));
const Flashcards = lazy(() => import('@/features/practice-progress/practice/Flashcards.jsx'));
const Challenge = lazy(() => import('@/features/practice-progress/practice/Challenge.jsx'));

// Progress and gamification (Member 3)
const Progress = lazy(() => import('@/features/practice-progress/progress/Progress.jsx'));
const Planner = lazy(() => import('@/features/practice-progress/progress/Planner.jsx'));
const Stats = lazy(() => import('@/features/practice-progress/progress/Stats.jsx'));
const Leaderboard = lazy(() => import('@/features/practice-progress/progress/Leaderboard.jsx'));
const Certificate = lazy(() => import('@/features/practice-progress/progress/Certificate.jsx'));
const Checkin = lazy(() => import('@/features/practice-progress/progress/Checkin.jsx'));
const Feedback = lazy(() => import('@/features/practice-progress/progress/Feedback.jsx'));

// Explore (Member 3)
const Explore = lazy(() => import('@/features/practice-progress/explore/Explore.jsx'));
const Stories = lazy(() => import('@/features/practice-progress/explore/Stories.jsx'));

const R = (p, e) => <Route path={p} element={e} />;
export default function App() {
  return (
    <>
      <PopupHost />
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route index element={<Home />} />
            {R('about', <About />)}
            {R('awareness', <Resources />)}
            {R('resources', <Resources />)}
            {R('faq', <FAQPage />)}
            {R('contact', <Contact />)}
            {R('login', <Login />)}
            {R('register', <Register />)}
          </Route>
          <Route
            path="app"
            element={
              <Guard>
                <AppLayout />
              </Guard>
            }
          >
            <Route index element={<Dashboard />} />
            {R('learn', <LearnHub />)}
            {R('learn/:id', <Lesson />)}
            {R('track/:track', <TrackHub />)}
            {R('topic/:key', <Topic />)}
            {R('categories', <Categories />)}
            {R('translator', <Translator />)}
            {R('translator/text-to-braille', <Translator start="t2b" />)}
            {R('translator/braille-to-text', <Translator start="b2t" />)}
            {R('dictionary', <Dictionary />)}
            {R('accessibility-dictionary', <Dictionary />)}
            {R('communicate', <Communicate />)}
            {R('text-to-speech', <Communicate />)}
            {R('translation-history', <Library start="History" />)}
            {R('favorite-translations', <Library start="Favorites" />)}
            {R('emergency', <Emergency />)}
            {R('scenarios', <Scenarios />)}
            {R('scenarios/:id', <Scenario />)}
            {R('practice', <Practice />)}
            {R('practice/matching', <Match />)}
            {R('practice/:mode', <Practice />)}
            {R('test/instructions', <Instructions />)}
            {R('test', <DailyTest />)}
            {R('result', <Result />)}
            {R('review', <Review />)}
            {R('revision', <Revision />)}
            {R('recommended-revision', <Revision />)}
            {R('progress', <Progress />)}
            {R('stats/:view', <Stats />)}
            {R('planner', <Planner />)}
            {R('goals', <Planner />)}
            {R('library', <Library />)}
            {R('favorites', <Library start="Favorites" />)}
            {R('activity', <Library start="History" />)}
            {R('notifications', <Notifications />)}
            {R('explore', <Explore />)}
            {R('challenge', <Challenge />)}
            {R('leaderboard', <Leaderboard />)}
            {R('flashcards', <Flashcards />)}
            {R('feedback', <Feedback />)}
            {R('checkin', <Checkin />)}
            {R('certificate', <Certificate />)}
            {R('stories', <Stories />)}
            {R('profile', <Profile />)}
            {R('settings', <Settings />)}
            {R('accessibility-settings', <Settings />)}
          </Route>
          <Route
            path="admin"
            element={
              <Guard role="admin">
                <AdminLayout />
              </Guard>
            }
          >
            <Route index element={<AdminHome />} />
            {R(':section', <AdminSection />)}
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </>
  );
}
