import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import styles from './Auth.module.css'

export default function LoginEmail() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const navigate = useNavigate()

  return (
    <AuthLayout>
      <h2 className={styles.title}>Login with Email Address</h2>
      <p className={styles.subtitle}>Please fill your Email Address</p>

      <div className={styles.fieldGroup}>
        <label className={styles.label}>Email Address</label>
        <input
          className={styles.inputFull}
          type="email"
          placeholder="Enter Email Address"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
      </div>

      <div className={styles.fieldGroup}>
        <div className={styles.labelRow}>
          <label className={styles.label}>Password</label>
          <a href="#" className={styles.forgotLink}>Forgot Password?</a>
        </div>
        <div className={styles.passRow}>
          <input
            className={styles.input}
            type={showPass ? 'text' : 'password'}
            placeholder="Enter Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
          <button className={styles.eyeBtn} onClick={() => setShowPass(!showPass)}>
            {showPass ? '🙈' : '👁️'}
          </button>
        </div>
      </div>

      <button className={styles.btnPrimary} onClick={() => navigate('/')}>
        Continue
      </button>

      <div className={styles.divider}><span>Or</span></div>

      <button className={styles.btnSecondary} onClick={() => navigate('/login')}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
        </svg>
        Continue via Phone Number
      </button>

      <p className={styles.terms}>
        By using Franchise Eats you agree to{' '}
        <a href="#">Terms Of Use</a> and <a href="#">Privacy Policy</a>
      </p>
    </AuthLayout>
  )
}
