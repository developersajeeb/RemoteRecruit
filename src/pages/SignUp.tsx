import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, Mail, Lock, User, Briefcase, CheckCircle2, Building2 } from 'lucide-react';

type Role = 'job-seeker' | 'employer';

const leftFeatures = [
  'Post or find jobs with zero commission',
  'Verified profiles for trust & credibility',
  'Real-time messaging with candidates',
];

const stats = [
  { value: '10K+', label: 'Companies' },
  { value: '98%', label: 'Satisfaction' },
  { value: 'Free', label: 'Forever' },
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

function PasswordStrength({ password }: { password: string }) {
  const getScore = (pw: string) => {
    if (!pw) return 0;
    let s = 0;
    if (pw.length >= 8) s++;
    if (/[A-Z]/.test(pw)) s++;
    if (/[0-9]/.test(pw)) s++;
    if (/[^A-Za-z0-9]/.test(pw)) s++;
    return s;
  };

  const score = getScore(password);
  if (!password) return null;

  const labels = ['', 'Weak', 'Fair', 'Good', 'Strong'];
  const colors = ['', 'bg-red-400', 'bg-yellow-400', 'bg-blue-400', 'bg-green-500'];
  const textColors = ['', 'text-red-500', 'text-yellow-600', 'text-blue-600', 'text-green-600'];

  return (
    <div className="mt-2 flex items-center gap-3">
      <div className="flex gap-1 flex-1">
        {[1, 2, 3, 4].map(i => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-all duration-300 ${i <= score ? colors[score] : 'bg-border-light'}`}
          />
        ))}
      </div>
      <span className={`text-[11px] font-semibold ${textColors[score]}`}>{labels[score]}</span>
    </div>
  );
}

export default function SignUp() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [role, setRole] = useState<Role>('job-seeker');
  const [agreed, setAgreed] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="min-h-screen flex">

      {/* ── Left decorative panel ── */}
      <div
        className="hidden lg:flex lg:w-[48%] xl:w-[45%] relative flex-col justify-between p-10 xl:p-14 overflow-hidden"
        style={{ background: 'linear-gradient(145deg, #1A3A7C 0%, #2B5FD9 50%, #3A7BC8 100%)' }}
      >
        {/* Background shapes */}
        <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-white/5" />
        <div className="absolute top-1/2 -right-14 w-56 h-56 rounded-full bg-[#52B4DA]/15" />
        <div className="absolute -bottom-16 left-1/4 w-64 h-64 rounded-full bg-white/5" />
        <div className="absolute top-1/4 left-1/2 w-2 h-2 rounded-full bg-white/35" />
        <div className="absolute top-2/3 right-1/3 w-3 h-3 rounded-full bg-[#52B4DA]/50" />
        <div className="absolute bottom-1/4 left-1/3 w-2 h-2 rounded-full bg-white/25" />

        {/* Decorative grid dots */}
        <div className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />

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
              Join for free
            </span>
            <h2 className="text-[34px] xl:text-[40px] font-bold text-white leading-[1.2] mb-4">
              Hire globally.<br />Work remotely.
            </h2>
            <p className="text-white/70 text-[15px] leading-relaxed mb-10 max-w-[320px]">
              Whether you&apos;re hiring top talent or seeking your dream role, RemoteRecruit makes it effortless.
            </p>

            <div className="flex flex-col gap-4">
              {leftFeatures.map((f, i) => (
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
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 bg-white relative overflow-y-auto">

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
          className="w-full max-w-[440px] pt-12 lg:pt-0"
        >
          {/* Heading */}
          <div className="mb-6">
            <h1 className="text-[26px] sm:text-[30px] font-bold text-heading-navy mb-1.5">
              Create your account
            </h1>
            <p className="text-body-gray text-[15px]">
              Start your journey — it&apos;s completely free
            </p>
          </div>

          {/* Role selector */}
          <div className="flex rounded-xl border border-border-light p-1 mb-6 bg-section-lavender/50">
            {([
              { id: 'job-seeker', label: 'Job Seeker', icon: User },
              { id: 'employer', label: 'Employer', icon: Building2 },
            ] as { id: Role; label: string; icon: typeof User }[]).map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setRole(id)}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-[13px] font-semibold transition-all duration-250 ${
                  role === id
                    ? 'bg-white text-brand-blue shadow-sm shadow-black/8'
                    : 'text-body-gray hover:text-heading-navy'
                }`}
              >
                <Icon size={14} />
                {label}
              </button>
            ))}
          </div>

          {/* Google button */}
          <button
            type="button"
            className="w-full flex items-center justify-center gap-3 border border-border-light rounded-xl px-5 py-3.5 text-heading-navy text-[14px] font-medium hover:bg-section-lavender hover:border-brand-blue/30 transition-all duration-200 mb-5"
          >
            <GoogleIcon />
            Sign up with Google
          </button>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-5">
            <div className="flex-1 h-px bg-border-light" />
            <span className="text-body-gray text-[12px] font-medium">or fill in the form</span>
            <div className="flex-1 h-px bg-border-light" />
          </div>

          {/* Form */}
          <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>

            {/* Full Name */}
            <div>
              <label className="block text-[13px] font-semibold text-heading-navy mb-1.5" htmlFor="name">
                Full name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none">
                  <User size={15} className="text-body-gray" />
                </div>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="John Doe"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3.5 rounded-xl border border-border-light text-[14px] text-heading-navy placeholder:text-x-gray focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/10 transition-all duration-200 bg-white"
                />
              </div>
            </div>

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
              <label className="block text-[13px] font-semibold text-heading-navy mb-1.5" htmlFor="password">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none">
                  <Lock size={15} className="text-body-gray" />
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  placeholder="Min. 8 characters"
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
              <PasswordStrength password={form.password} />
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-[13px] font-semibold text-heading-navy mb-1.5" htmlFor="confirm">
                Confirm password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none">
                  <Lock size={15} className="text-body-gray" />
                </div>
                <input
                  id="confirm"
                  name="confirm"
                  type={showConfirm ? 'text' : 'password'}
                  autoComplete="new-password"
                  placeholder="••••••••"
                  value={form.confirm}
                  onChange={handleChange}
                  className={`w-full pl-10 pr-11 py-3.5 rounded-xl border text-[14px] text-heading-navy placeholder:text-x-gray focus:outline-none focus:ring-2 transition-all duration-200 bg-white ${
                    form.confirm && form.confirm !== form.password
                      ? 'border-red-300 focus:border-red-400 focus:ring-red-100'
                      : 'border-border-light focus:border-brand-blue focus:ring-brand-blue/10'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm(p => !p)}
                  className="absolute inset-y-0 right-3.5 flex items-center text-body-gray hover:text-heading-navy transition-colors duration-200"
                  aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
                >
                  {showConfirm ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              <AnimatePresence>
                {form.confirm && form.confirm !== form.password && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    className="text-red-500 text-[11px] mt-1.5 font-medium"
                  >
                    Passwords do not match
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            {/* Terms checkbox */}
            <label className="flex items-start gap-3 cursor-pointer group mt-1">
              <div className="relative flex-shrink-0 mt-0.5">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="peer sr-only"
                />
                <div className={`w-4.5 h-4.5 w-[18px] h-[18px] rounded-[5px] border-2 flex items-center justify-center transition-all duration-200 ${agreed ? 'bg-brand-blue border-brand-blue' : 'border-x-gray group-hover:border-brand-blue/60'}`}>
                  {agreed && (
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </div>
              </div>
              <span className="text-[13px] text-body-gray leading-snug">
                I agree to RemoteRecruit&apos;s{' '}
                <a href="#" className="text-brand-blue hover:underline font-medium">Terms of Service</a>
                {' '}and{' '}
                <a href="#" className="text-brand-blue hover:underline font-medium">Privacy Policy</a>
              </span>
            </label>

            {/* Submit */}
            <button
              type="submit"
              disabled={!agreed}
              className="w-full bg-brand-blue hover:bg-brand-blue-dark disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-brand-blue disabled:hover:scale-100 text-white text-[15px] font-semibold py-4 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-brand-blue/30 hover:scale-[1.01] active:scale-100 mt-1"
            >
              Create Free Account
            </button>
          </form>

          <p className="text-center text-body-gray text-[13px] mt-5 mb-8 lg:mb-0">
            Already have an account?{' '}
            <Link to="/sign-in" className="text-brand-blue font-semibold hover:text-brand-blue-dark transition-colors duration-200">
              Sign in
            </Link>
          </p>
        </motion.div>

        <p className="absolute bottom-5 text-x-gray text-[11px]">
          &copy; {new Date().getFullYear()} RemoteRecruit. All rights reserved.
        </p>
      </div>
    </div>
  );
}
