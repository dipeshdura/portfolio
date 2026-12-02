import { createBrowserRouter, Link, RouterProvider } from "react-router-dom";
import Layout from "./Layout/Layout";
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Projects from "./pages/Projects/Projects";
import Contact from "./pages/Contact/Contact";

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { index: true, element: <Home />, handle: { title: "Dipesh Dura | Full-Stack Developer" } },
      { path: "about", element: <About />, handle: { title: "About | Dipesh Dura", description: "Learn about Dipesh Dura and the technologies he uses to build full-stack web applications." } },
      { path: "projects", element: <Projects />, handle: { title: "Projects | Dipesh Dura", description: "Explore projects and source code by full-stack developer Dipesh Dura." } },
      { path: "contact", element: <Contact />, handle: { title: "Contact | Dipesh Dura", description: "Get in touch with Dipesh Dura about opportunities and collaborations." } },
      {
        path: "*",
        element: <section className="page-header"><h1>Page not found</h1><Link className="button" to="/">Back to home</Link></section>,
        handle: { title: "Page not found | Dipesh Dura" },
      },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
