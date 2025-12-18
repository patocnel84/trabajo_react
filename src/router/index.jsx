import { createBrowserRouter } from 'react-router-dom'
import Layout from '../layout/Layout.jsx'
import Home from '../pages/Home.jsx'
import ResourceDetail from '../Pages/ResourceDetail.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    errorElement: <ErrorMessage message="Página no encontrada." />,
    children: [
      { index: true, element: <Home /> },
      { path: 'pokemon/:name', element: <ResourceDetail /> }
    ]
  }
])

export default router
