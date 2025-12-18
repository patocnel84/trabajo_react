import { RouterProvider } from 'react-router-dom'
import router from './router/index.jsx'
import './styles/globals.css'
import './styles/cards.css'

export default function App() {
  return <RouterProvider router={router} />
}

