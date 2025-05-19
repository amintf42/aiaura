import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import PropTypes from "prop-types";

// Layout Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import DashboardLayout from "./layouts/DashboardLayout";

// Auth Components
import AuthLayout from "./pages/Authentication/AuthLayout";
import Login from "./components/AuthComponents/Login";
import SignUp from "./components/AuthComponents/Signup";
import ForgotPass from "./components/AuthComponents/ForgotPass";
import Verification from "./components/AuthComponents/Verfication";
import SetPass from "./components/AuthComponents/SetPass";
import Create from "./components/AuthComponents/Create";

// Page Components
import Home from "./pages/Home";
import Fund from "./pages/Fund";
import About from "./pages/About";
import Features from "./pages/Features";
import Resources from "./pages/Resources";
import Contact from "./pages/Contact";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Terms from "./pages/Terms";
import Partner from "./pages/Partner";
import Cookies from "./pages/Cookies";
import BlogPost from "./pages/BlogPost";
import Pricing from "./pages/Pricing";
import Dashboard from "./pages/Dashboard";
import Jobs from "./pages/Jobs";
import CreateJob from "./pages/CreateJob";
import Calender from "./pages/Calender";
import HiringPipeline from "./pages/HiringPipeline";
import Calender2 from "./pages/Calender2";
import AiAnalysis from "./pages/AiAnalysis";
import Chat from "./pages/Chat";
// import CondidateChat from "./pages/CondidateChat";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Support from "./pages/Support";
// import ChatLayout from "./pages/ChatLayout";
import CandidateEmails from "./pages/CandidateEmails";
import CandidateChat from "./pages/CandidateChat";
import Notfication from "./pages/Notfication";
import JobDescription from "./pages/JobDescription";
import SalaryJob from "./pages/SalaryJob";
import HiringJob from "./pages/HiringJob";
import EditJob from "./pages/EditJob";
import { CandidateProfile } from "./pages/CandidateProfile";
// candidate components
import CandidateDashboardLayout from "./layouts/CandidateDashboardLayout";
import CandidateDashboard from "./components/candidate/CandidateDashboard";
import CandidateJobs from "./components/candidate/CandidateJobs";
import CandidateJobsDetails from "./components/candidate/CandidateJobsDetails";
import CandidateAppliedJobs from "./components/candidate/CandidateAppliedJobs";
import CandidateAppliedDetails from "./components/candidate/CandidateAppliedDetails";
import CandidateUserProfile from "./components/candidate/profile/CandidateUserProfile";
import CandidateEditProfileMain from "./components/candidate/profile/CandidateEditProfileMain";
import CompanyProfile from "./components/candidate/company/CompanyProfile";
import CandidateCalender from "./components/candidate/CandidateCalender";
// manager components
import Managerdashboard from "./components/manager/Managerdashboard";
import ManagerJobs from "./components/manager/jobs/ManagerJobs";
import MnagerUserProfileMain from "./components/manager/profile/MnagerUserProfileMain";
import ManagerEditJobs from "./components/manager/jobs/ManagerEditJobs";
import UserManagement from "./components/manager/userManagement/UserManagement";
import ManagerCalander from "./components/manager/calender/ManagerCalender";
import ManagerChat from "./components/manager/chat/ManagerChat";
import ManagerAiAnalysis from "./components/manager/AiAnalysis/ManagerAiAnalysis";
import ManagerCandidate from "./components/manager/candidate/ManagerCandidate";
import ManagerRecruiters from "./components/manager/Recruiters/ManagerRecruiters";
import ManagerUserManagement from "./components/manager/Recruiters/ManagerUserManagement";
import ManagerReports from "./components/manager/reports/ManagerReports";
import AddUserManagement from "./components/manager/userManagement/AddUserManagement";

// Protected routes that should not show navbar and footer
const PROTECTED_ROUTES = [
  "/auth",
  "/dashboard",
  "/jobs",
  "/edit_job",
  "/create_jobs",
  "/job_description",
  "/salary_job",
  "/hiring_job",
  "/HiringPipeline",
  "/calender2",
  "/ai_analysis",
  "/chat",
  "/candidate_emails",
  "/candidate_chat",
  "/profile",
  "/candidate_profile",
  "/calender",
  "/settings",
  "/support",
  "/notfications",
  "/candidate/dashboard",
  "/candidate/jobs",
  "/candidate/job-details",
  "/candidate/jobs/appliedjobs",
  "/candidate/jobs/applied-details",
  "/candidate/userprofile",
  "/candidate/editprofile",
  "/candidate/companyprofile",
  "/candidate/chat",
  "/candidate/calender",
  "/manager/dashboard",
  "/manager/jobs",
  "/manager/userprofile",
  "/manager/editjob",
  "/manager/usermanagement",
  "/manager/addusermanagement",
  "/manager/user",
  "/manager/calender",
  "/manager/chat",
  "/manager/ai_insights",
  "/manager/candidate",
  "/manager/recruiters",
  "/manager/recruiters/usermanagement",
  "/manager/reports",
];

// Create a layout that conditionally renders Navbar and Footer
const Layout = ({ children }) => {
  const location = useLocation();
  const hideNavbarFooter = PROTECTED_ROUTES.some((route) =>
    location.pathname.startsWith(route)
  );

  return (
    <>
      {!hideNavbarFooter && <Navbar />}
      {children}
      {!hideNavbarFooter && <Footer />}
    </>
  );
};

Layout.propTypes = {
  children: PropTypes.node.isRequired,
};

const AppRoutes = () => {
  return (
    <Router>
      <ScrollToTop />
      <Layout>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/features" element={<Features />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacypolicy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/cookies" element={<Cookies />} />
          <Route path="/partner" element={<Partner />} />
          <Route path="/blog/:id" element={<BlogPost />} />
          <Route path="/fund" element={<Fund />} />
          <Route path="/pricing" element={<Pricing />} />

          {/* Auth Routes */}
          <Route path="/auth/*" element={<AuthLayout />}>
            <Route path="login/:type" element={<Login />} />
            <Route path="signup/:type" element={<SignUp />} />
            <Route path="forgot-password/:type" element={<ForgotPass />} />
            <Route path="verify/:id" element={<Verification />} />
            <Route path="set-password/:type" element={<SetPass />} />
            <Route path="create/:type" element={<Create />} />
          </Route>

          {/* Protected Routes */}
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/edit_job" element={<EditJob />} />
            <Route path="/create_jobs" element={<CreateJob />} />
            <Route path="/job_description" element={<JobDescription />} />
            <Route path="/salary_job" element={<SalaryJob />} />
            <Route path="/hiring_job" element={<HiringJob />} />
            <Route path="/candidate_profile" element={<CandidateProfile />} />

            <Route path="/HiringPipeline" element={<HiringPipeline />} />
            <Route path="/calender" element={<Calender />} />
            <Route path="/calender2" element={<Calender2 />} />
            <Route path="/ai_analysis" element={<AiAnalysis />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/candidate_chat" element={<CandidateChat />} />
            <Route path="/candidate_emails" element={<CandidateEmails />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/support" element={<Support />} />
            <Route path="/notfications" element={<Notfication />} />
          </Route>

          {/* candidate routes */}
          <Route element={<CandidateDashboardLayout />}>
            <Route
              path="/candidate/dashboard"
              element={<CandidateDashboard />}
            />
            <Route path="/candidate/jobs" element={<CandidateJobs />} />
            <Route
              path="/candidate/job-details/:id"
              element={<CandidateJobsDetails />}
            />
            <Route
              path="/candidate/jobs/appliedjobs"
              element={<CandidateAppliedJobs />}
            />
            <Route
              path="/candidate/jobs/applied-details/:id"
              element={<CandidateAppliedDetails />}
            />
            <Route
              path="/candidate/userprofile"
              element={<CandidateUserProfile />}
            />
            <Route
              path="/candidate/editprofile"
              element={<CandidateEditProfileMain />}
            />
            <Route
              path="/candidate/companyprofile"
              element={<CompanyProfile />}
            />
            <Route path="/candidate/chat" element={<CandidateChat />} />
            <Route path="/candidate/calender" element={<Calender />} />
          </Route>

          {/* manager routes */}

          <Route element={<CandidateDashboardLayout />}>
            <Route path="/manager/dashboard" element={<Managerdashboard />} />
            <Route path="/manager/jobs" element={<ManagerJobs />} />
            <Route
              path="/manager/userprofile"
              element={<MnagerUserProfileMain />}
            />{" "}
            <Route path="/manager/jobs" element={<ManagerJobs />} />
            <Route path="/manager/editjob" element={<ManagerEditJobs />} />
            <Route
              path="/manager/usermanagement"
              element={<UserManagement />}
            />
            <Route path="/manager/calender" element={<ManagerCalander />} />
            <Route path="/manager/chat" element={<ManagerChat />} />
            <Route
              path="/manager/ai_insights"
              element={<ManagerAiAnalysis />}
            />
            <Route path="/manager/candidate" element={<ManagerCandidate />} />
            <Route path="/manager/recruiters" element={<ManagerRecruiters />} />
            <Route
              path="/manager/recruiters/usermanagement"
              element={<ManagerUserManagement />}
            />{" "}
            <Route
              path="/manager/usermanagement/addusermanagement"
              element={<AddUserManagement />}
            />
            <Route path="/manager/reports" element={<ManagerReports />} />
          </Route>
        </Routes>
      </Layout>
    </Router>
  );
};

export default AppRoutes;
