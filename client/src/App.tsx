import { useEffect } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { initializeSecurity } from "@/lib/security";
import HomePage from "@/pages/HomePage";
import AcademicsPage from "@/pages/AcademicsPage";
import FacultyPage from "@/pages/FacultyPage";
import AdmissionsPage from "@/pages/AdmissionsPage";
import GalleryPage from "@/pages/GalleryPage";
import ContactPage from "@/pages/ContactPage";
import NewsPage from "@/pages/NewsPage";
import PlacementsPage from "@/pages/PlacementsPage";
import StudentLifeClubsPage from "@/pages/StudentLifeClubsPage";
import StudentLifeEventsPage from "@/pages/StudentLifeEventsPage";
import StudentLifeHostelPage from "@/pages/StudentLifeHostelPage";
import StudentLifeSportsPage from "@/pages/StudentLifeSportsPage";
import AdmissionsFeesPage from "@/pages/AdmissionsFeesPage";
import AdmissionsApplyPage from "@/pages/AdmissionsApplyPage";
import AcademicsCoursesPage from "@/pages/AcademicsCoursesPage";
import ResearchPage from "@/pages/ResearchPage";
import AdminPage from "@/pages/AdminPage";
import LoginPage from "@/pages/LoginPage";
import RegisterPage from "@/pages/RegisterPage";
import StudentDashboardPage from "@/pages/StudentDashboardPage";
import FacultyDashboardPage from "@/pages/FacultyDashboardPage";
import CoursesPage from "@/pages/CoursesPage";
import NotFound from "@/pages/not-found";
import AboutHistoryPage from "@/pages/AboutHistoryPage";
import AboutMissionPage from "@/pages/AboutMissionPage";
import LibraryPage from "@/pages/LibraryPage";
import AlumniPage from "@/pages/AlumniPage";
import DepartmentsPage from "@/pages/DepartmentsPage";
import SocialSciencesPage from "@/pages/SocialSciencesPage";
import ComputerSciencePage from "@/pages/ComputerSciencePage";
import EngineeringPage from "@/pages/EngineeringPage";
import MathematicsPage from "@/pages/MathematicsPage";
import BusinessPage from "@/pages/BusinessPage";
import MedicalPage from "@/pages/MedicalPage";
import ArchitecturePage from "@/pages/ArchitecturePage";
import ITPage from "@/pages/ITPage";
import LawPage from "@/pages/LawPage";
import FineArtsPage from "@/pages/FineArtsPage";
import PerformingArtsPage from "@/pages/PerformingArtsPage";
import NaturalSciencesPage from "@/pages/NaturalSciencesPage";
import NewsLibraryPage from "@/pages/NewsLibraryPage";
import NewsResearchGrantPage from "@/pages/NewsResearchGrantPage";
import NewsChampionshipPage from "@/pages/NewsChampionshipPage";
import PrivacyPage from "@/pages/PrivacyPage";
import TermsPage from "@/pages/TermsPage";
import DigitalResourcesPage from "@/pages/DigitalResourcesPage";
import ProgramDetailPage from "@/pages/ProgramDetailPage";
import LibraryAdminPage from "@/pages/LibraryAdminPage";
import NewsAdminPage from "@/pages/NewsAdminPage";
import EventsAdminPage from "@/pages/EventsAdminPage";
import ManagementAdminPage from "@/pages/ManagementAdminPage";
import NewsListPage from "@/pages/NewsListPage";
import NewsDetailPage from "@/pages/NewsDetailPage";
import EventsListPage from "@/pages/EventsListPage";
import LeadershipPage from "@/pages/LeadershipPage";

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/about" component={HomePage} />
      <Route path="/about/history" component={AboutHistoryPage} />
      <Route path="/about/mission" component={AboutMissionPage} />
      <Route path="/about/leadership" component={LeadershipPage} />
      <Route path="/leadership" component={LeadershipPage} />
      <Route path="/library" component={LibraryPage} />
      <Route path="/library/digital-resources" component={DigitalResourcesPage} />
      <Route path="/alumni" component={AlumniPage} />
      <Route path="/academics" component={AcademicsPage} />
      <Route path="/academics/departments" component={DepartmentsPage} />
      <Route path="/academics/departments/social" component={SocialSciencesPage} />
      <Route path="/academics/departments/cs" component={ComputerSciencePage} />
      <Route path="/academics/departments/engineering" component={EngineeringPage} />
      <Route path="/academics/departments/math" component={MathematicsPage} />
      <Route path="/academics/departments/business" component={BusinessPage} />
      <Route path="/academics/departments/medical" component={MedicalPage} />
      <Route path="/academics/departments/architecture" component={ArchitecturePage} />
      <Route path="/academics/departments/it" component={ITPage} />
      <Route path="/academics/departments/law" component={LawPage} />
      <Route path="/academics/departments/arts" component={FineArtsPage} />
      <Route path="/academics/departments/performing" component={PerformingArtsPage} />
      <Route path="/academics/departments/sciences" component={NaturalSciencesPage} />
      <Route path="/academics/faculty" component={FacultyPage} />
      <Route path="/academics/courses" component={AcademicsCoursesPage} />
      <Route path="/admissions" component={AdmissionsPage} />
      <Route path="/admissions/undergraduate" component={AdmissionsPage} />
      <Route path="/admissions/postgraduate" component={AdmissionsPage} />
      <Route path="/admissions/fees" component={AdmissionsFeesPage} />
      <Route path="/admissions/apply" component={AdmissionsApplyPage} />
      <Route path="/research" component={ResearchPage} />
      <Route path="/student-life/clubs" component={StudentLifeClubsPage} />
      <Route path="/student-life/events" component={EventsListPage} />
      <Route path="/events" component={EventsListPage} />
      <Route path="/student-life/hostel" component={StudentLifeHostelPage} />
      <Route path="/student-life/sports" component={StudentLifeSportsPage} />
      <Route path="/gallery" component={GalleryPage} />
      <Route path="/placements" component={PlacementsPage} />
      <Route path="/news" component={NewsListPage} />
      <Route path="/news/:slug" component={NewsDetailPage} />
      <Route path="/news/library" component={NewsLibraryPage} />
      <Route path="/news/research-grant" component={NewsResearchGrantPage} />
      <Route path="/news/championship" component={NewsChampionshipPage} />
      <Route path="/privacy" component={PrivacyPage} />
      <Route path="/terms" component={TermsPage} />
      <Route path="/contact" component={ContactPage} />
      <Route path="/admin" component={AdminPage} />
      <Route path="/admin/library" component={LibraryAdminPage} />
      <Route path="/admin/news" component={NewsAdminPage} />
      <Route path="/admin/events" component={EventsAdminPage} />
      <Route path="/admin/management" component={ManagementAdminPage} />
      <Route path="/login" component={LoginPage} />
      <Route path="/register" component={RegisterPage} />
      <Route path="/student/dashboard" component={StudentDashboardPage} />
      <Route path="/faculty/dashboard" component={FacultyDashboardPage} />
      <Route path="/courses" component={CoursesPage} />
      <Route path="/program/:id" component={ProgramDetailPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  useEffect(() => {
    // Initialize security features on app load
    initializeSecurity();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;