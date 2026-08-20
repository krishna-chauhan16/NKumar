'use client'

import { useState, useEffect } from 'react'
import { Dialog } from '@base-ui/react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { apiUrls } from '@/app/utils/apiUrl'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import {
  AuthUser,
  DEMO_ADMIN,
  DEMO_BUYER,
  setActiveUser,
  UserRole,
} from '@/lib/auth-store'
import { LogIn, UserPlus, Eye, EyeOff, KeyRound, Smartphone, ArrowLeft, RotateCcw, ShieldCheck } from 'lucide-react'

interface AuthButtonsProps {
  open: boolean
  setOpen: (open: boolean) => void
  mode: 'login' | 'signup' | 'forgot'
  setMode?: (mode: 'login' | 'signup' | 'forgot') => void
}

export const AuthButtons: React.FC<AuthButtonsProps> = ({
  mode: initialMode,
  open,
  setOpen,
  setMode: setParentMode,
}) => {
  const [currentMode, setCurrentMode] = useState<'login' | 'signup' | 'forgot'>(initialMode)

  useEffect(() => {
    setCurrentMode(initialMode)
  }, [initialMode, open])

  const switchToSignup = () => {
    setCurrentMode('signup')
    setParentMode?.('signup')
  }

  const switchToLogin = () => {
    setCurrentMode('login')
    setParentMode?.('login')
  }

  const switchToForgot = () => {
    setCurrentMode('forgot')
    setParentMode?.('forgot')
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150" />

        <Dialog.Popup
          className="
            fixed left-1/2 top-1/2 z-50
            w-[calc(100%-2rem)] max-w-md
            -translate-x-1/2 -translate-y-1/2
            rounded-2xl border border-border bg-card
            p-5 sm:p-6 shadow-2xl outline-none duration-150
            max-h-[90vh] overflow-y-auto
            data-[starting-style]:scale-95
            data-[starting-style]:opacity-0
          "
        >
          <Dialog.Close
            className="
              absolute right-4 top-4 rounded-lg p-1.5
              text-muted-foreground transition-colors
              hover:bg-muted hover:text-foreground cursor-pointer
            "
            aria-label="Close"
          >
            ✕
          </Dialog.Close>

          {currentMode === 'login' && (
            <LoginForm
              onSignup={switchToSignup}
              onForgotPassword={switchToForgot}
              onClose={() => setOpen(false)}
            />
          )}

          {currentMode === 'signup' && (
            <SignupForm
              onLogin={switchToLogin}
              onClose={() => setOpen(false)}
            />
          )}

          {currentMode === 'forgot' && (
            <ForgotPasswordForm
              onLogin={switchToLogin}
              onClose={() => setOpen(false)}
            />
          )}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

/* =========================================================
   LOGIN FORM
========================================================= */

function LoginForm({
  onSignup,
  onForgotPassword,
  onClose,
}: {
  onSignup: () => void
  onForgotPassword: () => void
  onClose?: () => void
}) {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handlelogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')

    const trimmedInput = email.trim()

    if (!trimmedInput) {
      setError('Please enter your email, mobile number, or username.')
      return
    }

    // ── 3-in-1 Validation ──
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedInput)
    const isMobile = /^[1-9]\d{9}$/.test(trimmedInput) || /^\+91[1-9]\d{9}$/.test(trimmedInput)
    const isUsername = /^[a-zA-Z0-9_]{3,30}$/.test(trimmedInput)

    if (!isEmail && !isMobile && !isUsername) {
      setError('Please enter a valid email address, 10-digit mobile number, or username.')
      return
    }

    if (!password) {
      setError('Please enter your password.')
      return
    }

    setLoading(true)

    const payload = {
      username: trimmedInput,
      password: password,
    }

    try {
      const response = await fetch(apiUrls.login, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })
      const res = await response.json()
      if (!response.ok) {
        const errorMsg = res?.message || 'Invalid credentials. Please check and try again.'
        setError(errorMsg)
        toast.error(errorMsg)
        return
      }

      const userObj = res?.data || res?.user || res
      const rawRole = (userObj?.role || 'buyer').toLowerCase()
      const role: UserRole =
        rawRole === 'admin' || rawRole === 'seller' ? 'admin' : 'buyer'

      const activeUser: AuthUser = {
        id: userObj?.id || `usr-${Date.now()}`,
        firstname: userObj?.firstname || userObj?.name?.split(' ')[0] || 'User',
        lastname: userObj?.lastname || userObj?.name?.split(' ')[1] || '',
        name:
          userObj?.name ||
          `${userObj?.firstname || ''} ${userObj?.lastname || ''}`.trim() ||
          email.split('@')[0],
        username: userObj?.username || email,
        email: userObj?.email || email,
        mobile: userObj?.mobile || '',
        role: role,
        token: res?.token || userObj?.token || 'jwt-sample-token',
        city: 'Nadiad',
        rewardPoints: role === 'buyer' ? 340 : undefined,
        membershipTier: role === 'buyer' ? 'Gold' : undefined,
      }

      setActiveUser(activeUser)
      toast.success(`Welcome back, ${activeUser.firstname || activeUser.name}!`)

      setTimeout(() => {
        onClose?.()
        if (role === 'admin') {
          router.push('/dashboard')
        } else {
          router.push('/buyer')
        }
      }, 400)
    } catch (error) {
      const errorMsg = 'Unable to connect to server. Please try again.'
      setError(errorMsg)
      toast.error(errorMsg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-5">
      <div className="space-y-1.5 pr-8">
        <div className="flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary font-serif text-sm font-bold text-primary-foreground">
            NK
          </span>
          <Dialog.Title className="text-xl font-bold font-serif tracking-tight text-foreground">
            Welcome Back
          </Dialog.Title>
        </div>
        <Dialog.Description className="text-xs text-muted-foreground">
          Log in to your account with your email, mobile number, or username.
        </Dialog.Description>
      </div>

      <form className="space-y-3.5 text-xs" onSubmit={handlelogin}>
        {/* Email / Mobile / Username */}
        <div className="space-y-1.5">
          <label htmlFor="login-email" className="font-semibold text-foreground">
            Email, Mobile Number, or Username
          </label>
          <Input
            id="login-email"
            type="text"
            placeholder="you@example.com / 9825099887 / username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-9.5 text-xs"
            required
          />
        </div>

        {/* Password */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label htmlFor="login-password" className="font-semibold text-foreground">
              Password
            </label>
            <button
              type="button"
              onClick={onForgotPassword}
              className="text-[11px] text-primary hover:underline cursor-pointer"
            >
              Forgot password?
            </button>
          </div>
          <div className="relative">
            <Input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-9.5 text-xs pr-9"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors p-1 cursor-pointer"
              tabIndex={-1}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? (
                <EyeOff className="size-4" />
              ) : (
                <Eye className="size-4" />
              )}
            </button>
          </div>
        </div>

        {error && <p className="text-xs font-medium text-destructive">{error}</p>}

        <Button type="submit" className="w-full h-10 text-xs font-semibold gap-1.5" disabled={loading}>
          <LogIn className="size-4" />
          {loading ? 'Signing in...' : 'Sign In'}
        </Button>
      </form>

      <p className="text-center text-xs text-muted-foreground pt-1">
        Don&apos;t have an account?{' '}
        <button
          type="button"
          onClick={onSignup}
          className="font-semibold text-primary hover:underline cursor-pointer"
        >
          Sign up now
        </button>
      </p>
    </div>
  )
}

/* =========================================================
   SIGNUP FORM
========================================================= */

function SignupForm({
  onLogin,
  onClose,
}: {
  onLogin: () => void
  onClose?: () => void
}) {
  const router = useRouter()
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [mobileNumber, setMobileNumber] = useState('')
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleSignup = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!firstName.trim()) {
      setError('First name is required.')
      return
    }

    if (!/^[1-9]\d{9}$/.test(mobileNumber)) {
      setError('Please enter a valid 10-digit mobile number.')
      return
    }

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.')
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    const payload = {
      firstname: firstName.trim(),
      lastname: lastName.trim(),
      mobile: mobileNumber,
      username: username.trim() || email.split('@')[0],
      email: email.trim(),
      password,
      role: 'buyer',
    }

    setLoading(true)

    try {
      const response = await fetch(apiUrls.signup, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const res = await response.json()
      if (!response.ok) {
        const errorMsg = res?.message || 'Signup failed. Please try again.'
        setError(errorMsg)
        toast.error(errorMsg)
        return
      }

      const userObj = res?.data || res?.user || res
      const activeUser: AuthUser = {
        id: userObj?.id || `usr-${Date.now()}`,
        firstname: userObj?.firstname || firstName.trim(),
        lastname: userObj?.lastname || lastName.trim(),
        name: userObj?.name || `${firstName.trim()} ${lastName.trim()}`,
        username: userObj?.username || username.trim() || email.split('@')[0],
        email: userObj?.email || email.trim(),
        mobile: userObj?.mobile || mobileNumber,
        role: 'buyer',
        token: res?.token || userObj?.token || 'jwt-sample-token-new',
        city: 'Nadiad',
        rewardPoints: 100,
        membershipTier: 'Silver',
      }

      setActiveUser(activeUser)
      setSuccess('Account created successfully!')
      toast.success(`Welcome to N. Kumar, ${activeUser.firstname}!`)

      setTimeout(() => {
        onClose?.()
        router.push('/buyer')
      }, 400)
    } catch (err: any) {
      const errorMsg = 'Unable to connect to server. Please try again.'
      setError(errorMsg)
      toast.error(errorMsg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-4">
      <div className="space-y-1 pr-8">
        <Dialog.Title className="text-xl font-bold font-serif tracking-tight text-foreground">
          Create an Account
        </Dialog.Title>
        <Dialog.Description className="text-xs text-muted-foreground">
          Register to track your orders, save delivery addresses, and manage warranty.
        </Dialog.Description>
      </div>

      <form className="space-y-3 text-xs" onSubmit={handleSignup}>
        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-1">
            <label className="font-semibold text-foreground">First Name *</label>
            <Input
              required
              placeholder="e.g. Rahul"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="h-9 text-xs"
            />
          </div>
          <div className="space-y-1">
            <label className="font-semibold text-foreground">Last Name</label>
            <Input
              placeholder="e.g. Patel"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="h-9 text-xs"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-1">
            <label className="font-semibold text-foreground">Mobile (10 Digits) *</label>
            <Input
              required
              type="tel"
              maxLength={10}
              placeholder="9825099887"
              value={mobileNumber}
              onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, ''))}
              className="h-9 text-xs"
            />
          </div>
          <div className="space-y-1">
            <label className="font-semibold text-foreground">Username</label>
            <Input
              placeholder="rahul_patel"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="h-9 text-xs"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="font-semibold text-foreground">Email Address *</label>
          <Input
            required
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-9 text-xs"
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-1">
            <label className="font-semibold text-foreground">Password *</label>
            <div className="relative">
              <Input
                required
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-9 text-xs pr-8"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors p-1 cursor-pointer"
                tabIndex={-1}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? (
                  <EyeOff className="size-3.5" />
                ) : (
                  <Eye className="size-3.5" />
                )}
              </button>
            </div>
          </div>
          <div className="space-y-1">
            <label className="font-semibold text-foreground">Confirm Password *</label>
            <div className="relative">
              <Input
                required
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="h-9 text-xs pr-8"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors p-1 cursor-pointer"
                tabIndex={-1}
                aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
              >
                {showConfirmPassword ? (
                  <EyeOff className="size-3.5" />
                ) : (
                  <Eye className="size-3.5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {error && <p className="text-xs text-destructive font-medium">{error}</p>}
        {success && <p className="text-xs text-emerald-600 font-medium">{success}</p>}

        <Button type="submit" className="w-full h-9.5 text-xs font-semibold gap-1.5" disabled={loading}>
          <UserPlus className="size-4" />
          {loading ? 'Creating account...' : 'Create Account'}
        </Button>
      </form>

      <p className="text-center text-xs text-muted-foreground">
        Already have an account?{' '}
        <button
          type="button"
          onClick={onLogin}
          className="font-semibold text-primary hover:underline cursor-pointer"
        >
          Sign in
        </button>
      </p>
    </div>
  )
}

/* =========================================================
   FORGOT PASSWORD FORM (Mobile Number + OTP Verification)
========================================================= */

function ForgotPasswordForm({
  onLogin,
  onClose,
}: {
  onLogin: () => void
  onClose?: () => void
}) {
  const [step, setStep] = useState<1 | 2>(1)
  const [mobile, setMobile] = useState('')
  const [otp, setOtp] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [countdown, setCountdown] = useState(0)

  useEffect(() => {
    let timer: NodeJS.Timeout
    if (countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000)
    }
    return () => clearTimeout(timer)
  }, [countdown])

  // Step 1: Send OTP to Mobile Number
  const handleSendOtp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    const cleanMobile = mobile.replace(/\D/g, '')
    if (cleanMobile.length !== 10) {
      setError('Please enter a valid 10-digit mobile number.')
      return
    }

    setLoading(true)
    try {
      const response = await fetch(apiUrls.sendOtp, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mobile: cleanMobile }),
      })
      const res = await response.json()
      if (!response.ok) {
        const errorMsg = res?.message || 'Failed to send OTP. Please check your mobile number.'
        setError(errorMsg)
        toast.error(errorMsg)
        return
      }

      setStep(2)
      setCountdown(30)
      const successMsg = `OTP sent to +91 ${cleanMobile}`
      setSuccess(successMsg)
      toast.success(successMsg)

      if (res?.data?.otp) {
        toast.info(`🔑 Verification Code (Test/Demo): ${res.data.otp}`, { duration: 10000 })
      }
    } catch (err) {
      const errorMsg = 'Unable to connect to server. Please try again.'
      setError(errorMsg)
      toast.error(errorMsg)
    } finally {
      setLoading(false)
    }
  }

  // Resend OTP
  const handleResendOtp = async () => {
    if (countdown > 0 || loading) return
    setError('')
    setSuccess('')
    setLoading(true)

    try {
      const response = await fetch(apiUrls.sendOtp, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mobile: mobile.replace(/\D/g, '') }),
      })
      const res = await response.json()
      if (!response.ok) {
        const errorMsg = res?.message || 'Failed to resend OTP.'
        setError(errorMsg)
        toast.error(errorMsg)
        return
      }

      setCountdown(30)
      setSuccess('A new OTP has been sent to your mobile number.')
      toast.success('New OTP sent!')
      if (res?.data?.otp) {
        toast.info(`🔑 Verification Code (Test/Demo): ${res.data.otp}`, { duration: 10000 })
      }
    } catch (err) {
      toast.error('Unable to resend OTP. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  // Step 2: Verify OTP and Reset Password
  const handleResetPassword = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    const cleanOtp = otp.trim()
    if (cleanOtp.length !== 6) {
      setError('Please enter the 6-digit verification code.')
      return
    }

    if (newPassword.length < 6) {
      setError('New password must be at least 6 characters long.')
      return
    }

    if (newPassword !== confirmPassword) {
      setError('New passwords do not match.')
      return
    }

    setLoading(true)
    try {
      const response = await fetch(apiUrls.resetPassword, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mobile: mobile.replace(/\D/g, ''),
          otp: cleanOtp,
          newPassword: newPassword,
        }),
      })
      const res = await response.json()
      if (!response.ok) {
        const errorMsg = res?.message || 'Invalid or expired OTP. Please try again.'
        setError(errorMsg)
        toast.error(errorMsg)
        return
      }

      toast.success('Password changed successfully! You can now log in.')
      setSuccess('Password updated successfully! Redirecting to login...')

      setTimeout(() => {
        onLogin()
      }, 900)
    } catch (err) {
      const errorMsg = 'Unable to reset password. Please try again.'
      setError(errorMsg)
      toast.error(errorMsg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-5">
      <div className="space-y-1.5 pr-8">
        <div className="flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary font-serif text-sm font-bold">
            <KeyRound className="size-4" />
          </span>
          <Dialog.Title className="text-xl font-bold font-serif tracking-tight text-foreground">
            {step === 1 ? 'Forgot Password' : 'Reset Password'}
          </Dialog.Title>
        </div>
        <Dialog.Description className="text-xs text-muted-foreground">
          {step === 1
            ? 'Enter your registered mobile number to receive a 6-digit OTP.'
            : `Enter the OTP sent to +91 ${mobile} and your new password.`}
        </Dialog.Description>
      </div>

      {step === 1 ? (
        /* STEP 1: MOBILE NUMBER */
        <form className="space-y-4 text-xs" onSubmit={handleSendOtp}>
          <div className="space-y-1.5">
            <label htmlFor="forgot-mobile" className="font-semibold text-foreground">
              Registered Mobile Number
            </label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-medium text-xs">
                +91
              </div>
              <Input
                id="forgot-mobile"
                type="tel"
                maxLength={10}
                required
                placeholder="9825099887"
                value={mobile}
                onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
                className="h-10 text-xs pl-11"
              />
            </div>
            <p className="text-[11px] text-muted-foreground">
              We will send a 6-digit verification code to this mobile number.
            </p>
          </div>

          {error && <p className="text-xs font-medium text-destructive">{error}</p>}
          {success && <p className="text-xs font-medium text-emerald-600">{success}</p>}

          <Button type="submit" className="w-full h-10 text-xs font-semibold gap-1.5" disabled={loading}>
            <Smartphone className="size-4" />
            {loading ? 'Sending OTP...' : 'Send Verification OTP'}
          </Button>
        </form>
      ) : (
        /* STEP 2: OTP + NEW PASSWORD */
        <form className="space-y-3.5 text-xs" onSubmit={handleResetPassword}>
          <div className="flex items-center justify-between rounded-lg bg-muted/60 p-2.5 text-xs">
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Smartphone className="size-3.5 text-primary" />
              <span>Mobile: <strong className="text-foreground">+91 {mobile}</strong></span>
            </div>
            <button
              type="button"
              onClick={() => {
                setStep(1)
                setOtp('')
                setError('')
                setSuccess('')
              }}
              className="text-[11px] font-semibold text-primary hover:underline cursor-pointer"
            >
              Change
            </button>
          </div>

          {/* 6-Digit OTP */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label htmlFor="forgot-otp" className="font-semibold text-foreground">
                6-Digit Verification OTP *
              </label>
              <button
                type="button"
                onClick={handleResendOtp}
                disabled={countdown > 0 || loading}
                className="text-[11px] text-primary hover:underline cursor-pointer disabled:text-muted-foreground disabled:no-underline flex items-center gap-1"
              >
                <RotateCcw className="size-3" />
                {countdown > 0 ? `Resend in ${countdown}s` : 'Resend OTP'}
              </button>
            </div>
            <Input
              id="forgot-otp"
              type="text"
              maxLength={6}
              required
              placeholder="123456"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
              className="h-10 text-sm tracking-widest text-center font-mono font-bold"
            />
          </div>

          {/* New Password */}
          <div className="space-y-1.5">
            <label htmlFor="forgot-new-password" className="font-semibold text-foreground">
              New Password *
            </label>
            <div className="relative">
              <Input
                id="forgot-new-password"
                type={showNewPassword ? 'text' : 'password'}
                required
                placeholder="At least 6 characters"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="h-9.5 text-xs pr-9"
              />
              <button
                type="button"
                onClick={() => setShowNewPassword(!showNewPassword)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors p-1 cursor-pointer"
                tabIndex={-1}
                aria-label={showNewPassword ? 'Hide password' : 'Show password'}
              >
                {showNewPassword ? (
                  <EyeOff className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div className="space-y-1.5">
            <label htmlFor="forgot-confirm-password" className="font-semibold text-foreground">
              Confirm New Password *
            </label>
            <div className="relative">
              <Input
                id="forgot-confirm-password"
                type={showConfirmPassword ? 'text' : 'password'}
                required
                placeholder="Re-enter new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="h-9.5 text-xs pr-9"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors p-1 cursor-pointer"
                tabIndex={-1}
                aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
              >
                {showConfirmPassword ? (
                  <EyeOff className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
              </button>
            </div>
          </div>

          {error && <p className="text-xs font-medium text-destructive">{error}</p>}
          {success && <p className="text-xs font-medium text-emerald-600">{success}</p>}

          <Button type="submit" className="w-full h-10 text-xs font-semibold gap-1.5" disabled={loading}>
            <ShieldCheck className="size-4" />
            {loading ? 'Verifying & Updating...' : 'Reset Password'}
          </Button>
        </form>
      )}

      <div className="pt-1 text-center">
        <button
          type="button"
          onClick={onLogin}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
        >
          <ArrowLeft className="size-3.5" />
          Back to Sign In
        </button>
      </div>
    </div>
  )
}
