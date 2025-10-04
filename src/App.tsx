import { QueryClient, QueryClientProvider,} from '@tanstack/react-query'
import { BrowserRouter as Router, Routes, Route } from "react-router";
import SignIn from "./pages/AuthPages/SignIn";
import SignUp from "./pages/AuthPages/SignUp";
import NotFound from "./pages/OtherPage/NotFound";
import UserProfiles from "./pages/UserProfiles";
import Videos from "./pages/UiElements/Videos";
import Images from "./pages/UiElements/Images";
import Alerts from "./pages/UiElements/Alerts";
import Badges from "./pages/UiElements/Badges";
import Avatars from "./pages/UiElements/Avatars";
import Buttons from "./pages/UiElements/Buttons";
import LineChart from "./pages/Charts/LineChart";
import BarChart from "./pages/Charts/BarChart";
import Calendar from "./pages/Calendar";

import FormElements from "./pages/Forms/FormElements";
import Blank from "./pages/Blank";
import AppLayout from "./layout/AppLayout";
import { ScrollToTop } from "./components/common/ScrollToTop";
import Home from "./pages/Dashboard/Home";
import ProtectedRoute from "./components/protectedRoutes";

import Stakeholder from './pages/Stakeholders/Stakeholder';
import { ToastContainer } from 'react-toastify';
import ItemRegistrationForm from './components/Stakeholder/ItemRegistrationForm';
import StakeholderRegistrationForm from './components/Stakeholder/StakeholderRegistrationForm';
import Itemdetail from './pages/Stakeholders/Itemdetail';
import DetailLayout from './layout/DetailLayout';
import JournalEntry from './pages/Accounting/JournalEntry';
import ExamPage from './pages/OtherPage/ExamPage';
import ExamResult from './pages/OtherPage/ExamResult';
import ExamList from './pages/Dashboard/ExamList';

export default function App() {
  // Create a client
const queryClient = new QueryClient()
  return (
    <>
     <QueryClientProvider client={queryClient}>
      <Router>
        <ScrollToTop />
        <ToastContainer 
         position="bottom-right"
         
         autoClose={1000} />
        <Routes>
        
          {/* Dashboard Layout */}
          <Route element={<ProtectedRoute />} >
            <Route element={<AppLayout />}>          
              <Route index path="/" element={<Home />} />
              {/* Others Page */}
              <Route path="/profile" element={<UserProfiles />} />
              <Route path="/calendar" element={<Calendar />} />
              <Route path="/blank" element={<Blank />} />
              <Route path="/exam/lists" element={<ExamList />} />

              {/* Forms */}
              <Route path="/form-elements" element={<FormElements />} />

              {/* Tables */}
    

              {/* Ui Elements */}
              <Route path="/alerts" element={<Alerts />} />
              <Route path="/avatars" element={<Avatars />} />
              <Route path="/badge" element={<Badges />} />
              <Route path="/buttons" element={<Buttons />} />
              <Route path="/images" element={<Images />} />
              <Route path="/videos" element={<Videos />} />
              
              {/*User registration*/}
              <Route path="/stakeholder" element={<Stakeholder />} />
             
              {/* Charts */}
              <Route path="/line-chart" element={<LineChart />} />
              <Route path="/bar-chart" element={<BarChart />} />
            </Route>
           <Route element={<DetailLayout />}>           
              <Route path="/stakeholder/detail" element={<Itemdetail />} />
              <Route path="/accounting/journal-entry" element={<JournalEntry />} />
             
            </Route>
             <Route path="/stakeholder/exam" element={<ExamPage />} />
             <Route path="/exam/exam-result" element={<ExamResult />} />
            
          </Route>
          {/* Auth Layout */}
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          
          {/* Fallback Route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
      </QueryClientProvider>
    </>
  );
}
