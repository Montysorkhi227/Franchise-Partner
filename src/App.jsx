import { Routes, Route, Navigate } from 'react-router-dom'
import LoginPhone from './pages/LoginPhone'
import LoginEmail from './pages/LoginEmail'
import VerifyOTP from './pages/VerifyOTP'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<LoginPhone />} />
      <Route path="/login-email" element={<LoginEmail />} />
      <Route path="/verify-otp" element={<VerifyOTP />} />
    </Routes>
  )
}
