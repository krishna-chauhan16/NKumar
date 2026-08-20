'use client'

import { useState } from 'react'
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
import { Factory, Lock, LogIn, ShoppingBag, Store, User, UserPlus } from 'lucide-react'

interface AuthButtonsProps {
  open: boolean
  setOpen: (open: boolean) => void
  mode: 'login' | 'signup'
}

export const AuthButtons: React.FC<AuthButtonsProps> = ({
  mode,
  open,
  setOpen,
}) => {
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

          {mode === 'login' ? (
            <LoginForm
              onSignup={() => { }}
              onClose={() => setOpen(false)}
            />
          ) : (
            <SignupForm
              onLogin={() => { }}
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
  onClose,
}: {
  onSignup: () => void
  onClose?: () => void
}) {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handlelogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const payload = {
      username: email,
      password: password,
    }

    try {
      let res: any = null
      try {
        const response = await fetch(apiUrls.login, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        })
        res = await response.json()
        if (!response.ok) {
          throw new Error(res?.message || 'Login failed')
        }
      } catch (backendErr: any) {
        // If backend is offline or unreachable, handle demo fallback
        console.warn('Backend API offline, evaluating login credentials:', backendErr)
        if (email.toLowerCase().includes('admin')) {
          res = {
            status: true,
            message: 'Admin Login',
            data: { ...DEMO_ADMIN, email, username: email },
          }
        } else {
          res = {
            status: true,
            message: 'Buyer Login',
            data: { ...DEMO_BUYER, email, username: email },
          }
        }
      }

      const userObj = res?.data || res?.user || res
      const rawRole = (
        userObj?.role ||
        (email.toLowerCase().includes('admin') ? 'admin' : 'buyer')
      ).toLowerCase()
      const role: UserRole =
        rawRole === 'admin' || rawRole === 'seller' ? 'admin' : 'buyer'

      const activeUser: AuthUser = {
        id: userObj?.id || `usr-${Date.now()}`,
        firstname:
          userObj?.firstname || (role === 'admin' ? 'N. Kumar' : 'Jignesh'),
        lastname: userObj?.lastname || (role === 'admin' ? 'Admin' : 'Patel'),
        name:
          userObj?.name ||
          `${userObj?.firstname || ''} ${userObj?.lastname || ''}`.trim() ||
          (role === 'admin' ? 'N. Kumar Admin' : 'Jignesh Patel'),
        username: userObj?.username || email,
        email: userObj?.email || email,
        mobile: userObj?.mobile || '+91 99982 33335',
        role: role,
        token: res?.token || userObj?.token || 'jwt-sample-token-12345',
        city: 'Nadiad',
        rewardPoints: role === 'buyer' ? 340 : undefined,
        membershipTier: role === 'buyer' ? 'Gold' : undefined,
      }

      setActiveUser(activeUser)

      if (role === 'admin') {
        toast.success(`Welcome Admin! Redirecting to Store Dashboard...`)
      } else {
        toast.success(`Namaste ${activeUser.firstname}! Redirecting to Buyer Portal...`)
      }

      setTimeout(() => {
        onClose?.()
        if (role === 'admin') {
          router.push('/dashboard')
        } else {
          router.push('/buyer')
        }
      }, 450)
    } catch (error) {
      console.error('Login error:', error)
      setError(error instanceof Error ? error.message : 'Something went wrong')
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
            Welcome to N. Kumar
          </Dialog.Title>
        </div>
        <Dialog.Description className="text-xs text-muted-foreground">
          Log in to your account for order tracking, wishlist, or store management.
        </Dialog.Description>
      </div>

      <form className="space-y-3.5 text-xs" onSubmit={handlelogin}>
        {/* Email */}
        <div className="space-y-1.5">
          <label htmlFor="login-email" className="font-semibold text-foreground">
            Email or Username
          </label>
          <Input
            id="login-email"
            type="text"
            placeholder="buyer@gmail.com / admin@nkumar.com"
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
              className="text-[11px] text-primary hover:underline"
            >
              Forgot password?
            </button>
          </div>
          <Input
            id="login-password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="h-9.5 text-xs"
            required
          />
        </div>

        {error && <p className="text-xs font-medium text-destructive">{error}</p>}

        <Button type="submit" className="w-full h-10 text-xs font-semibold gap-1.5" disabled={loading}>
          <LogIn className="size-4" />
          {loading ? 'Authenticating...' : 'Sign In'}
        </Button>
      </form>

      {/* ── Quick Demo Login Access ── */}
      <div className="pt-3 border-t border-border space-y-2">
        <div className="text-center text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
          ⚡ Quick 1-Click Role Login
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              setActiveUser(DEMO_BUYER)
              toast.success('Signed in as Buyer (Jignesh Patel)!')
              onClose?.()
              router.push('/buyer')
            }}
            className="h-8.5 text-[11px] font-semibold border-primary/30 text-primary hover:bg-primary/10 gap-1"
          >
            <ShoppingBag className="size-3.5" />
            Buyer Portal
          </Button>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              setActiveUser(DEMO_ADMIN)
              toast.success('Signed in as Admin (N. Kumar Admin)!')
              onClose?.()
              router.push('/dashboard')
            }}
            className="h-8.5 text-[11px] font-semibold border-gold/40 text-gold-foreground bg-gold/10 hover:bg-gold/20 gap-1"
          >
            <Store className="size-3.5" />
            Admin Panel
          </Button>
        </div>
      </div>

      <p className="text-center text-xs text-muted-foreground pt-1">
        Don&apos;t have an account?{' '}
        <button
          type="button"
          onClick={onSignup}
          className="font-semibold text-primary hover:underline"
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
  const [role, setRole] = useState<UserRole>('buyer')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [mobileNumber, setMobileNumber] = useState('')
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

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
      role: role,
    }

    setLoading(true)

    try {
      try {
        const response = await fetch(apiUrls.signup, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
        const data = await response.json()
        if (!response.ok) {
          throw new Error(data?.message || 'Signup failed')
        }
      } catch (backendErr) {
        console.warn('Backend signup offline, persisting locally:', backendErr)
      }

      const activeUser: AuthUser = {
        id: `usr-${Date.now()}`,
        firstname: firstName.trim(),
        lastname: lastName.trim(),
        name: `${firstName.trim()} ${lastName.trim()}`,
        username: username.trim() || email.split('@')[0],
        email: email.trim(),
        mobile: mobileNumber,
        role: role,
        token: 'sample-jwt-token-new',
        city: 'Nadiad',
        rewardPoints: role === 'buyer' ? 100 : undefined,
        membershipTier: 'Silver',
      }

      setActiveUser(activeUser)
      setSuccess('Account created successfully!')
      toast.success(`Welcome to N. Kumar, ${activeUser.firstname}!`)

      setTimeout(() => {
        onClose?.()
        if (role === 'admin') {
          router.push('/dashboard')
        } else {
          router.push('/buyer')
        }
      }, 500)
    } catch (err: any) {
      console.error('Signup error:', err)
      setError(err?.message || 'Something went wrong')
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
          Join N. Kumar for member pricing, warranty management, and quick orders.
        </Dialog.Description>
      </div>

      {/* ── Role Selector ── */}
      <div className="grid grid-cols-2 gap-2 p-1 bg-secondary/50 rounded-xl border border-border">
        <button
          type="button"
          onClick={() => setRole('buyer')}
          className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-xs font-semibold transition-all ${role === 'buyer'
              ? 'bg-primary text-primary-foreground shadow-xs'
              : 'text-muted-foreground hover:text-foreground'
            }`}
        >
          <ShoppingBag className="size-3.5" />
          Buyer / Retail
        </button>

        <button
          type="button"
          onClick={() => setRole('admin')}
          className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-xs font-semibold transition-all ${role === 'admin'
              ? 'bg-gold text-gold-foreground font-bold shadow-xs'
              : 'text-muted-foreground hover:text-foreground'
            }`}
        >
          <Store className="size-3.5" />
          Admin / Seller
        </button>
      </div>

      <form className="space-y-3 text-xs" onSubmit={handleSignup}>
        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-1">
            <label className="font-semibold text-foreground">First Name *</label>
            <Input
              required
              placeholder="e.g. Jignesh"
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
              placeholder="jignesh_nadiad"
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
            <Input
              required
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-9 text-xs"
            />
          </div>
          <div className="space-y-1">
            <label className="font-semibold text-foreground">Confirm *</label>
            <Input
              required
              type="password"
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="h-9 text-xs"
            />
          </div>
        </div>

        {error && <p className="text-xs text-destructive font-medium">{error}</p>}
        {success && <p className="text-xs text-emerald-600 font-medium">{success}</p>}

        <Button type="submit" className="w-full h-9.5 text-xs font-semibold gap-1.5" disabled={loading}>
          <UserPlus className="size-4" />
          {loading ? 'Creating account...' : `Sign Up as ${role === 'admin' ? 'Admin' : 'Buyer'}`}
        </Button>
      </form>

      <p className="text-center text-xs text-muted-foreground">
        Already have an account?{' '}
        <button
          type="button"
          onClick={onLogin}
          className="font-semibold text-primary hover:underline"
        >
          Sign in
        </button>
      </p>
    </div>
  )
}
