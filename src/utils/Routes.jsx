import { useRoutes } from "react-router-dom"
import Home from "../components/pages/home/Home"
import Blog from "../components/pages/blog/Blog";
import BlogDetail from "../components/blogdetaljer/Blogdetaljer";
import Questions from "../components/pages/questions/Questions";
import Kontakt from "../components/pages/kontakt/Kontakt";
import Backoffice from "../components/backoffice/Backoffice"

const Routes = () => {
    return useRoutes([
      { path: "/", element: <Home /> },
      { path: "/blog", element: <Blog /> },
      { path: "/blog/:id", element: <BlogDetail /> },
      { path: "/faq", element: <Questions /> },
      { path: "/kontakt", element: <Kontakt /> },
      { path: "/backoffice", element: <Backoffice /> },
    ]);
};

export default Routes;