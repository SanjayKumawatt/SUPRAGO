import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import AppLayout from './Layout/AppLayout'
import ErrorPage from './Components/ErrorPage'
import Home from './Pages/Home'
import About from './Pages/About'
import Services from './Pages/Services'
import Training from './Pages/Training'
import Programs from './Pages/Program'
import Career from './Pages/Career'
import Pricing from './Pages/Pricing'
import Contact from './Pages/Contact'
import PrivacyPolicy from './Pages/Privacy'
import Terms from './Pages/Terms'

const App = () => {

  const router = createBrowserRouter([
    {
      path: "/",
      element: <AppLayout />,
      errorElement: <ErrorPage />,
      children: [
        {
          path: "/",
          element: <Home />
        },
        {
          path: "/about",
          element: <About />
        },
        {
          path: "/services",
          element: <Services />
        },
        {
          path: "/training",
          element: <Training />
        },
        {
          path: "/programs",
          element: <Programs />
        },
        {
          path: "/career",
          element: <Career />
        },
        {
          path: "/pricing",
          element: <Pricing />
        },
        {
          path: "/contact",
          element: <Contact />
        },
        {
          path: "/privacy-policy",
          element: <PrivacyPolicy/>
        },
        {
          path: "/terms-conditions",
          element: <Terms/>
        },
      ]
    }
  ])

  return (
    <div>
      <RouterProvider router={router}></RouterProvider>
    </div>
  )
}

export default App