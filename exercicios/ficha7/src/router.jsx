import { createBrowserRouter } from 'react-router-dom'
import Layout from './Components/Layout'
import Home from './pages/Home'
import FilmesTable from './pages/FilmesTable'
import FilmesCard from './pages/FilmesCard'
import Contacts from './pages/Contacts'
import Login from './pages/Login'
import SignUp from './pages/SignUp'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'filmes-table', element: <FilmesTable /> },
      { path: 'filmes-card', element: <FilmesCard /> },
      { path: 'contacts', element: <Contacts /> },
      { path: 'login', element: <Login /> },
      { path: 'signup', element: <SignUp /> },
    ],
  },
])

export default router
