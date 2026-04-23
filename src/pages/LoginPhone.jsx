import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import styles from './Auth.module.css'

export default function LoginPhone() {
  const [phone, setPhone] = useState('')
  const navigate = useNavigate()

  const handleContinue = () => {
    if (phone.length >= 10) navigate('/verify-otp', { state: { phone } })
  }

  return (
    <AuthLayout>
      <h2 className={styles.title}>Login with mobile number</h2>
      <p className={styles.subtitle}>Please fill your mobile number</p>

      <div className={styles.fieldGroup}>
        <label className={styles.label}>Enter Your Mobile Number</label>
        <div className={styles.phoneRow}>
          <div className={styles.countryCode}>
            <span>🇮🇳</span>
            <span>+91</span>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M3 4.5L6 7.5L9 4.5" stroke="#666" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <input
            className={styles.input}
            type="tel"
            placeholder="Enter Mobile Number"
            value={phone}
            onChange={e => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
          />
        </div>
      </div>

      <button className={styles.btnPrimary} onClick={handleContinue}>
        Continue
      </button>

      <div className={styles.divider}><span>Or</span></div>

      <button className={styles.btnSecondary} onClick={() => navigate('/login-email')}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
        </svg>
        Continue via Email
      </button>

      <p className={styles.terms}>
        By using Franchise Eats you agree to{' '}
        <a href="#">Terms Of Use</a> and <a href="#">Privacy Policy</a>
      </p>
    </AuthLayout>
  )
}
