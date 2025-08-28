import { Routes, Route, Navigate, Link } from 'react-router-dom'
import { MsalProvider } from '@azure/msal-react'
import { PublicClientApplication } from '@azure/msal-browser'
import Dashboard from './pages/Dashboard'
import RegisterProject from './pages/RegisterProject'
import Admin from './pages/Admin'

const msalInstance = new PublicClientApplication({
  auth: {
    clientId: import.meta.env.VITE_B2C_CLIENT_ID || 'YOUR_B2C_CLIENT_ID',
    authority: `https://${import.meta.env.VITE_B2C_TENANT || 'yourtenant'}.b2clogin.com/${import.meta.env.VITE_B2C_TENANT || 'yourtenant'}.onmicrosoft.com/${import.meta.env.VITE_B2C_POLICY || 'B2C_1_signupsignin'}`,
    knownAuthorities: [
      `${import.meta.env.VITE_B2C_TENANT || 'yourtenant'}.b2clogin.com`
    ],
    redirectUri: '/'
  }
})

export default function App() {
  return (
    <MsalProvider instance={msalInstance}>
      <div className="min-h-screen flex flex-col">
        <header className="border-b bg-ecowhite">
          <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src="/logo.png" alt="Ecopetrol" className="h-8" />
              <span className="font-semibold text-ecogreen">Project Approvals</span>
            </div>
            <nav className="flex items-center gap-4">
              <Link to="/" className="hover:text-ecogreen">Dashboard</Link>
              <Link to="/register" className="hover:text-ecogreen">Register Project</Link>
              <Link to="/admin" className="hover:text-ecogreen">Admin</Link>
            </nav>
          </div>
        </header>
        <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-6">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/register" element={<RegisterProject />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <footer className="border-t text-sm text-gray-500 p-4 text-center">© Ecopetrol</footer>
      </div>
    </MsalProvider>
  )
}


