import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router';
import './styles/reset.css'
import App from './App.jsx'
import Archive from './pages/Archive.jsx'

const router = createBrowserRouter([
	{
		path: '/',
		element: <App />
	},
	{
		path: '/archive',
		element: <Archive />
	},
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
