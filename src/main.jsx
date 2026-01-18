import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import AddCoffe from './Components/AddCoffe.jsx';
import UpdateCoffe from './Components/UpdateCoffe.jsx';
import Home from './Components/Home.jsx';
import SignUp from './Components/SignUp.jsx';
import AuthProvider from './Provider/AuthProvider.jsx';
import User from './Components/User.jsx';
import SignIn from './Components/SignIn.jsx';



const router = createBrowserRouter([
  {
    path: "/",
    element: <App></App>,
    children: [
      {
        path: '/',
        element: <Home></Home>,
        loader: () => fetch('http://localhost:5000/coffe'),
        hydrateFallbackElement: <p>Loading</p>,
      },
      {
        path: '/coffe',
        element: <AddCoffe></AddCoffe>
      },
      {
        path: '/updatecoffe/:id',
        element: <UpdateCoffe></UpdateCoffe>,
        loader: ({ params }) => fetch(`http://localhost:5000/coffe/${params.id}`)
      },
      {
        path: '/signup',
        element: <SignUp></SignUp>
      },
      {
        path: '/users',
        element: <User></User>,
        loader: () => fetch('http://localhost:5000/users')
      },
      {
        path: '/signin',
        element: <SignIn></SignIn>
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
)
