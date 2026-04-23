import { useState, useRef } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import styles from './Auth.module.css'

export default function VerifyOTP() {
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [timer, setTimer] = useState(59)
  const refs = useRef([])
  const navigate = useNavigate()
  const location = useLocation()
  const phone = location.state?.phone || 'XXXXXXXXXX'

  const handleChange = (val, i) => {
    if (!/^\d?$/.test(val)) return
    const next = [...otp]
    next[i] = val
    setOtp(next)
    if (val && i < 5) refs.current[i + 1]?.focus()
  }

  const handleKeyDown = (e, i) => {
    if (e.key === 'Backspace' && !otp[i] && i > 0) refs.current[i - 1]?.focus()
  }

  return (
    <AuthLayout>
      <h2 className={styles.title}>Verify Mobile Number</h2>
      <p className={styles.subtitle}>We have sent a 6 digit OTP code on</p>
      <p className={styles.phoneDisplay}>
        +91-99872XXX{phone.slice(-2) || '83'}
        <button className={styles.editBtn}>✏️</button>
      </p>

      <div className={styles.fieldGroup}>
        <label className={styles.label}>Enter the OTP</label>
        <div className={styles.otpRow}>
          {otp.map((digit, i) => (
            <input
              key={i}
              ref={el => refs.current[i] = el}
              className={`${styles.otpBox} ${digit ? styles.otpFilled : ''}`}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={e => handleChange(e.target.value, i)}
              onKeyDown={e => handleKeyDown(e, i)}
            />
          ))}
        </div>
      </div>

      <button className={styles.btnPrimary} onClick={() => navigate('/')}>
        Verify
      </button>

      <div className={styles.resendRow}>
        <p className={styles.resendText}>Didn't receive OTP?</p>
        <p className={styles.resendTimer}>
          {timer > 0
            ? <span>Get new code in <strong>{timer} sec</strong></span>
            : <button className={styles.resendLink} onClick={() => setTimer(59)}>Resend OTP</button>
          }
        </p>
      </div>
    </AuthLayout>
  )
}
