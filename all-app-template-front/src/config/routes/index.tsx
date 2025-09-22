import HomePage from "@pages/home/HomePage";
import AboutPage from "@pages/about/AboutPage";
import TestUsecasePage from "@pages/testUsecase/TestUsecasePage";

const routes = [
  { path: "/", component: HomePage },
  { path: "/test-usecase", component: TestUsecasePage },
  { path: "/about", component: AboutPage },
];

export default routes;
