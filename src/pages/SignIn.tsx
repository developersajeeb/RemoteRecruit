import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Mail, Lock, CheckCircle2 } from 'lucide-react';

const features = [
  'Access thousands of remote job listings',
  'Connect with global employers directly',
  'Zero fees — always free to use',
];

const stats = [
  { value: '50K+', label: 'Active Jobs' },
  { value: '120+', label: 'Countries' },
  { value: '200K+', label: 'Professionals' },
];

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.716v2.259h2.908C16.658 12.075 17.64 9.767 17.64 9.2z" fill="#4285F4" />
      <path d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z" fill="#34A853" />
      <path d="M3.964 10.706A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.706V4.962H.957A8.996 8.996 0 000 9c0 1.452.348 2.827.957 4.038l3.007-2.332z" fill="#FBBC05" />
      <path d="M9 3.583c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.962L3.964 7.294C4.672 5.167 6.656 3.583 9 3.583z" fill="#EA4335" />
    </svg>
  );
}

export default function SignIn() {
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ email: '', password: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="min-h-screen flex">

      {/* ── Left decorative panel ── */}
      <div
        className="hidden lg:flex lg:w-[48%] xl:w-[45%] relative flex-col justify-between p-10 xl:p-14 overflow-hidden"
        style={{ background: 'linear-gradient(145deg, #1E3E85 0%, #2B5FD9 55%, #336DA6 100%)' }}
      >
        {/* Background blobs */}
        <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-white/5" />
        <div className="absolute top-1/3 -left-16 w-56 h-56 rounded-full bg-[#52B4DA]/15" />
        <div className="absolute -bottom-20 -right-10 w-72 h-72 rounded-full bg-white/5" />
        <div className="absolute top-1/2 right-10 w-3 h-3 rounded-full bg-[#52B4DA]/60" />
        <div className="absolute top-1/4 right-1/4 w-2 h-2 rounded-full bg-white/40" />
        <div className="absolute bottom-1/3 left-1/4 w-2 h-2 rounded-full bg-white/30" />

        {/* Logo */}
        <div className="relative z-10">
          <Link to="/" aria-label="Go to homepage">
            <img src="/logo.svg" alt="RemoteRecruit" className="h-10 w-auto" />
          </Link>
        </div>

        {/* Main content */}
        <div className="relative z-10 flex-1 flex flex-col justify-center py-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
          >
            <span className="inline-block bg-white/15 text-white/90 text-[13px] font-medium px-4 py-1.5 rounded-full mb-5 backdrop-blur-sm border border-white/10">
              Welcome back
            </span>
            <h2 className="text-[34px] xl:text-[40px] font-bold text-white leading-[1.2] mb-4">
              Your next career<br />move starts here
            </h2>
            <p className="text-white/70 text-[15px] leading-relaxed mb-10 max-w-[320px]">
              Join thousands of professionals connecting with remote opportunities worldwide.
            </p>

            <div className="flex flex-col gap-4">
              {features.map((f, i) => (
                <motion.div
                  key={f}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.25 + i * 0.1, ease: 'easeOut' }}
                  className="flex items-center gap-3"
                >
                  <div className="w-6 h-6 rounded-full bg-[#52B4DA]/25 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 size={13} className="text-[#52B4DA]" />
                  </div>
                  <span className="text-white/80 text-[14px]">{f}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Stat cards */}
        <div className="relative z-10 grid grid-cols-3 gap-3">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.55 + i * 0.1 }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/12"
            >
              <div className="text-white font-bold text-[22px] xl:text-[24px]">{s.value}</div>
              <div className="text-white/60 text-[11px] xl:text-[12px] mt-0.5">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Right form panel ── */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 bg-white relative">

        {/* Mobile logo */}
        <div className="absolute top-6 left-6 lg:hidden">
          <Link to="/">
            <img src="/logo.svg" alt="RemoteRecruit" className="h-9 w-auto" />
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="w-full max-w-[420px]"
        >
          {/* Heading */}
          <div className="mb-7">
            <h1 className="text-[26px] sm:text-[30px] font-bold text-heading-navy mb-1.5">
              Welcome back
            </h1>
            <p className="text-body-gray text-[15px]">
              Sign in to continue to your account
            </p>
          </div>

          {/* Google button */}
          <button
            type="button"
            className="w-full flex items-center justify-center gap-3 border border-border-light rounded-xl px-5 py-3.5 text-heading-navy text-[14px] font-medium hover:bg-section-lavender hover:border-brand-blue/30 transition-all duration-200 mb-5"
          >
            <GoogleIcon />
            Continue with Google
          </button>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-5">
            <div className="flex-1 h-px bg-border-light" />
            <span className="text-body-gray text-[12px] font-medium">or sign in with email</span>
            <div className="flex-1 h-px bg-border-light" />
          </div>

          {/* Form */}
          <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>

            {/* Email */}
            <div>
              <label className="block text-[13px] font-semibold text-heading-navy mb-1.5" htmlFor="email">
                Email address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none">
                  <Mail size={15} className="text-body-gray" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3.5 rounded-xl border border-border-light text-[14px] text-heading-navy placeholder:text-x-gray focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/10 transition-all duration-200 bg-white"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-[13px] font-semibold text-heading-navy" htmlFor="password">
                  Password
                </label>
                <a href="#" className="text-[12px] text-brand-blue hover:text-brand-blue-dark font-medium transition-colors duration-200">
                  Forgot password?
                </a>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none">
                  <Lock size={15} className="text-body-gray" />
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={handleChange}
                  className="w-full pl-10 pr-11 py-3.5 rounded-xl border border-border-light text-[14px] text-heading-navy placeholder:text-x-gray focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/10 transition-all duration-200 bg-white"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(p => !p)}
                  className="absolute inset-y-0 right-3.5 flex items-center text-body-gray hover:text-heading-navy transition-colors duration-200"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-brand-blue hover:bg-brand-blue-dark text-white text-[15px] font-semibold py-4 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-brand-blue/30 hover:scale-[1.01] active:scale-100 mt-1"
            >
              Sign In
            </button>
          </form>

          <p className="text-center text-body-gray text-[13px] mt-6">
            Don&apos;t have an account?{' '}
            <Link to="/sign-up" className="text-brand-blue font-semibold hover:text-brand-blue-dark transition-colors duration-200">
              Create account
            </Link>
          </p>
        </motion.div>

        {/* Bottom decoration */}
        <p className="absolute bottom-5 text-x-gray text-[11px]">
          &copy; {new Date().getFullYear()} RemoteRecruit. All rights reserved.
        </p>
      </div>
    </div>
  );
}
