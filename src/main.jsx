import React from "react";
import ReactDOM from "react-dom/client";
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import 'swiper/css/effect-cube';
import 'swiper/css/effect-cards';
import 'swiper/css/zoom';
import 'swiper/css/effect-fade';
import "swiper/css/free-mode";
import 'swiper/css/effect-flip';

import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import "./index.scss";

//components
import Sales from "./component/dashboards/sales/sales";
import Error404 from "./component/Authentication/errorpage/error404/error404";

import App from "./layout/App";
import About from "./component/pagecomponent/about/about";
import Sustainability from "./component/pagecomponent/sustainability/sustainability";
import Application from "./component/pagecomponent/Common/Application";
import AddApplication from "./component/pagecomponent/Common/AddApplication";
import EditApplication from "./component/pagecomponent/Common/EditApplication";
import Service from "./component/pagecomponent/Common/Service";
import AddService from "./component/pagecomponent/Common/AddService";
import EditService from "./component/pagecomponent/Common/EditService";
import SustainabilityGeneral from "./component/pagecomponent/Common/Sustainability";
import AddSustainabilityGeneral from "./component/pagecomponent/Common/AddSustainability";
import EditSustainabilityGeneral from "./component/pagecomponent/Common/EditSustainability";
import Verticles from "./component/pagecomponent/verticles/Verticles";
import AddVerticles from "./component/pagecomponent/verticles/AddVerticles";
import EditVerticles from "./component/pagecomponent/verticles/EditVerticles";
import Partners from "./component/pagecomponent/Common/Partners";
import Home from "./component/pagecomponent/home/home";
import Blog from "./component/pagecomponent/blog/Blog";
import Contact from "./component/pagecomponent/contacts/contacts";
import Career from "./component/pagecomponent/career/Career";
import Associates from "./component/pagecomponent/Common/Associates";
// import Awards from "./component/pagecomponent/Common/Awards";
import Footer from "./component/pagecomponent/Common/Footer";
import Management from "./component/pagecomponent/Common/Management";
import SocialLinks from "./component/pagecomponent/Common/SocialLinks";
import AddSlider from "./component/pagecomponent/home/Slider";
import AssocLists from "./component/pagecomponent/Common/AssocLists";
import SocialEdit from "./component/pagecomponent/Common/SocialEdit";
import Filemanagermain from "./component/pagecomponent/fileManager/filemanagermain";
import ManagementList from "./component/pagecomponent/Common/ManagementList";
import SliderEdit from "./component/pagecomponent/home/SliderEdit";
import CreatorTeam from "./component/pagecomponent/Common/CreatorTeam";
import ProjectConfigs from "./component/Projects/ProjectConfigs";
import ProjectsCatEdits from "./component/Projects/ProjectsCatEdits";
import ProjectsAmenEdits from "./component/Projects/ProjectAmenEdits";
import ProjectsLocEdits from "./component/Projects/ProjectsLocEdits";
import ProjectsStatusEdits from "./component/Projects/ProjectsStatusEdits";
import Projects from "./component/Projects/Projects";
import ProjectEdit from "./component/Projects/ProjectEdit";
import ProjectCreate from "./component/Projects/ProjectCreate";
import StoreSetting from "./component/pagecomponent/store-setting/store-setting";
import Testimonials from "./component/pagecomponent/testimonals/testimonals";
import Addtestimonals from "./component/pagecomponent/testimonals/addtestimonals";
import EditTestimonals from "./component/pagecomponent/testimonals/edittestimonals";
import Enquiry from "./component/pagecomponent/enquiry/enquiry";
import FactsAndFig from "./component/pagecomponent/fact_n_fig/factsFig";
import AddFactAndFigure from "./component/pagecomponent/fact_n_fig/addFactFig";
import EditFactFig from "./component/pagecomponent/fact_n_fig/editfactfig";
import JobApplicant from "./component/pagecomponent/job-career/job_applicant";
import DCareer from "./component/pagecomponent/job-career/career";
import AddCareer from "./component/pagecomponent/job-career/addcareer";

import Blogs from "./component/pagecomponent/blog/blogs";
import BlogAdd from "./component/pagecomponent/blog/addblog";
import BlogEdit from "./component/pagecomponent/blog/editblog";
import BlogCategory from "./component/pagecomponent/blog/blogcategories";
import SignInCover1 from "./component/Authentication/signin/cover1/signincover1";
import { AuthProvider, useAuth } from "./layout/AuthContext";
import BuyersGuide from "./component/pagecomponent/BuyersGuide/BuyersGuide";
import BuyersAdd from "./component/pagecomponent/BuyersGuide/AddBuyers";
import BuyersEdit from "./component/pagecomponent/BuyersGuide/EditBuyers";
import Addresses from "./component/pagecomponent/Common/Addresses";
import WebPreProjects from "./component/pagecomponent/WebPreProjects/WebPreProjects";
import PreProjects from "./component/PreProjects/PreProjects";
import EditPreProjects from "./component/PreProjects/EditPreProjects";
import AddPreProjects from "./component/PreProjects/AddPreProjects";
import WhyFRP from "./component/pagecomponent/whyfrp/whyfrp";
import Services from "./component/pagecomponent/services/services";
import Applications from "./component/pagecomponent/applications/applications";
import Whyfrp from "./component/pagecomponent/Common/Whyfrp";
// New WhyFRP components
import AddWhyFrp from "./component/pagecomponent/Common/AddWhyFrp";
import EditWhyFrp from "./component/pagecomponent/Common/EditWhyFrp";
import Partner from "./component/pagecomponent/partner/partner";
import JoinTeam from "./component/pagecomponent/team/JoinTeam";
// Form List Components
import ContactFormList from "./component/pagecomponent/Forms/ContactFormList";
import PartnerFormList from "./component/pagecomponent/Forms/PartnerFormList";
import TeamFormList from "./component/pagecomponent/Forms/TeamFormList";




const ProtectedRoute = ({ element }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? element : <Navigate to="login" />;
};

const router = createBrowserRouter([
  {
    path: "/cms/login",
    element: <SignInCover1 />,
  },
  {
    path: `${import.meta.env.BASE_URL}/cms`,
    element: <App />,
    children: [
      { index: true, element: <Sales /> },
      {
        path: `projects`,
        children: [
          {
            path: `configs`,
            element: <ProjectConfigs />,
          },
          {
            path: `category-edit/:id`,
            element: <ProjectsCatEdits />,
          },
          {
            path: `amenities-edit/:id`,
            element: <ProjectsAmenEdits />,
          },
          {
            path: `location-edit/:id`,
            element: <ProjectsLocEdits />,
          },
          {
            path: `status-edit/:id`,
            element: <ProjectsStatusEdits />,
          },
          {
            path: `project-edit/:id`,
            element: <ProjectEdit />,
          },
          {
            path: `project-create`,
            element: <ProjectCreate />,
          },
          { path: `list`, element: <Projects /> },
          {
            path: `pre-projects`,
            element: <PreProjects />,
          },
          {
            path: `pre-projects/edit/:id`,
            element: <EditPreProjects />,
          },
          {
            path: `pre-projects/add-new`,
            element: <AddPreProjects />,
          },
        ],
      },
      {
        path: `applicants`,
        element: <Career />,
      },
      {
        path: `general`,
        children: [
          {
            path: `managerList`,
            element: <Filemanagermain />,
          },
          {
            path: `assoc/`,
            element: <AssocLists />,
          },
          {
            path: `assoc/:id`,
            element: <Associates />,
          },
          // {
          //   path: `awards`,
          //   element: <Awards />,
          // },
          {
            path: `application`,
            element: <Application />,
          },
          {
            path: `application/add`,
            element: <AddApplication />,
          },
          {
            path: `application/edit/:id`,
            element: <EditApplication />,
          },
          {
            path: `service`,
            element: <Service />,
          },
          {
            path: `service/add`,
            element: <AddService />,
          },
          {
            path: `service/edit/:id`,
            element: <EditService />,
          },
          {
            path: `sustainability`,
            element: <SustainabilityGeneral />,
          },
          {
            path: `sustainability/add`,
            element: <AddSustainabilityGeneral />,
          },
          {
            path: `sustainability/edit/:id`,
            element: <EditSustainabilityGeneral />,
          },
          {
            path: `verticles`,
            element: <Verticles />,
          },
          {
            path: `verticles/add`,
            element: <AddVerticles />,
          },
          {
            path: `verticles/edit/:id`,
            element: <EditVerticles />,
          },
          {
            path: `Whyfrp`,
            element: <Whyfrp />,
          },
          {
            path: `Whyfrp/add`,
            element: <AddWhyFrp />,
          },
          {
            path: `Whyfrp/edit/:id`,
            element: <EditWhyFrp />,
          },
          {
            path: `partners`,
            element: <Partners />,
          },
          {
            path: `team`,
            element: <ManagementList />,
          },
          {
            path: `create-team`,
            element: <CreatorTeam />,
          },
          {
            path: `team/:id`,
            element: <Management />,
          },
          {
            path: `social`,
            element: <SocialLinks />,
          },
          {
            path: `social/:id`,
            element: <SocialEdit />,
          },
          {
            path: `addresses`,
            element: <Addresses />,
          },
          {
            path: `contact-form`,
            element: <ContactFormList />,
          },
          {
            path: `partner-form`,
            element: <PartnerFormList />,
          },
          {
            path: `team-form`,
            element: <TeamFormList />,
          },
        ],
      },
      {
        path: `pages`,
        children: [
          {
            path: `home`,
            element: <Home />,
          },
          {
            path: `web-pre-projects`,
            element: <WebPreProjects />,
          },
          {
            path: `slider`,
            element: <AddSlider />,
          },
          {
            path: `slideredit/:id`,
            element: <SliderEdit />,
          },
          {
            path: `about`,
            element: <About />,
          },
          {
            path: `sustainability`,
            element: <Sustainability />,
          },
          {
            path: `whyfrp`,
            element: <WhyFRP />,
          },
          {
            path: `services`,
            element: <Services />,
          },
          {
            path: `applications`,
            element: <Applications />,
          },
            {
            path: `partner`,
            element: <Partner />,
          },
          {
            path: `join-team`,
            element: <JoinTeam />,
          },
          {
            path: `blog`,
            element: <Blog />,
          },
          {
            path: `contact`,
            element: <Contact />,
          },
          {
            path: `web-career`,
            element: <Career />,
          },
          {
            path: `footer`,
            element: <Footer />,
          },
          {
            path: `store-setting`,
            element: <StoreSetting />,
          },
          {
            path: `testimonials`,
            element: <Testimonials />,
          },
          {
            path: `testimonals/addtestimonals`,
            element: <Addtestimonals />,
          },
          {
            path: `testimonals/edittestimonals/:id`,
            element: <EditTestimonals />,
          },
          {
            path: `enquiry`,
            element: <Enquiry />,
          },
          {
            path: `blogs`,
            element: <Blogs />,
          },
          {
            path: `blogs/addblog`,
            element: <BlogAdd />,
          },
          {
            path: `blogs/editblog/:id`,
            element: <BlogEdit />,
          },
          {
            path: `blogs/category`,
            element: <BlogCategory />,
          },
         
          {
            path: `fact&figure`,
            element: <FactsAndFig />,
          },
          {
            path: `fact&figure/addfact&figure`,
            element: <AddFactAndFigure />,
          },
          {
            path: `fact&figure/editfact&figure/:id`,
            element: <EditFactFig />,
          },
          {
            path: `job_applicant`,
            element: <JobApplicant />,
          },
          {
            path: `career`,
            element: <DCareer />,
          },
          {
            path: `career/addcareer`,
            element: <AddCareer />,
          },
          {
            path: `buyers-guide`,
            element: <BuyersGuide />,
          },
          {
            path: `buyers-guide/add-buyers-guide`,
            element: <BuyersAdd />,
          },
          {
            path: `buyers-guide/edit-buyers-guide/:id`,
            element: <BuyersEdit />,
          },
        
        ],
      },
    ],
    errorElement: <Error404 />,
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <AuthProvider>
    <RouterProvider router={router} />
  </AuthProvider>
);
