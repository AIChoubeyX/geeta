import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
// eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const GoogleIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
);

const SignupPage = () => {
    const navigate = useNavigate();
    const { signUp, signInWithGoogle } = useAuth();
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [successMsg, setSuccessMsg] = useState('');
    const [loading, setLoading] = useState(false);
    const [googleLoading, setGoogleLoading] = useState(false);

    const handleGoogleSignUp = async () => {
        setError('');
        setGoogleLoading(true);
        try {
            await signInWithGoogle();
            // Browser redirects — Supabase handles everything
        } catch (err) {
            setError(err.message || 'Google sign-up failed. Try again.');
            setGoogleLoading(false);
        }
    };

    const handleEmailSignUp = async (e) => {
        e.preventDefault();
        setError('');
        setSuccessMsg('');
        if (!fullName || !email || !password || !confirmPassword) {
            setError('Please fill in all fields.'); return;
        }
        if (password.length < 6) {
            setError('Password must be at least 6 characters.'); return;
        }
        if (password !== confirmPassword) {
            setError('Passwords do not match.'); return;
        }
        setLoading(true);
        try {
            const { user } = await signUp(email, password, fullName);
            // Supabase may require email confirmation
            if (user && !user.confirmed_at) {
                setSuccessMsg('✓ Account created! Check your email to confirm your address, then sign in.');
            } else {
                navigate('/home', { replace: true });
            }
        } catch (err) {
            setError(err.message || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    // Password strength
    const strength = password.length === 0 ? 0 : password.length < 6 ? 1 : password.length < 10 ? 2 : 3;
    const strengthColors = ['', 'bg-[#c25b3f]', 'bg-[var(--color-brass-warm)]', 'bg-[var(--color-spirit-green)]'];
    const strengthLabels = ['', 'Weak', 'Good', 'Strong'];

    return (
        <div className="min-h-screen bg-[var(--color-sacred-dark)] flex items-center justify-center px-4 py-12 relative overflow-hidden">
            {/* Ambient glows */}
            <div className="absolute top-1/4 right-1/3 w-[500px] h-[500px] bg-[var(--color-saffron-muted)] rounded-full blur-[220px] opacity-[0.04] pointer-events-none" />
            <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-[var(--color-spirit-purple)] rounded-full blur-[200px] opacity-[0.04] pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                className="w-full max-w-md"
            >
                {/* Logo */}
                <div className="text-center mb-10">
                    <Link to="/" className="inline-flex flex-col items-center gap-2 group">
                        <span className="text-4xl opacity-80 group-hover:opacity-100 transition-opacity duration-500">🕉️</span>
                        <span className="font-heading text-2xl text-[var(--color-text-sanskrit)] tracking-wide">
                            Geeta for GenZ
                        </span>
                    </Link>
                    <p className="font-body text-[var(--color-text-tertiary)] mt-2 text-sm tracking-wide">
                        Begin your sacred journey today
                    </p>
                </div>

                {/* Card */}
                <div className="bg-[var(--color-sacred-dark-sec)] border border-[rgba(196,113,59,0.08)] rounded-2xl p-8 shadow-[0_8px_40px_rgba(0,0,0,0.4)]">
                    <h1 className="font-heading text-3xl text-[var(--color-text-sanskrit)] mb-1">Create an account</h1>
                    <p className="font-body text-[var(--color-text-tertiary)] text-sm mb-7">Join thousands of seekers</p>

                    {/* Messages */}
                    <AnimatePresence>
                        {error && (
                            <motion.div
                                key="error"
                                initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                                animate={{ opacity: 1, height: 'auto', marginBottom: 20 }}
                                exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                                className="px-4 py-3 rounded-lg bg-[rgba(194,91,63,0.12)] border border-[rgba(194,91,63,0.25)] text-[#e07f72] font-ui text-sm"
                            >
                                {error}
                            </motion.div>
                        )}
                        {successMsg && (
                            <motion.div
                                key="success"
                                initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                                animate={{ opacity: 1, height: 'auto', marginBottom: 20 }}
                                exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                                className="px-4 py-3 rounded-lg bg-[rgba(74,103,65,0.15)] border border-[rgba(74,103,65,0.3)] text-[#8fbb86] font-ui text-sm leading-relaxed"
                            >
                                {successMsg}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* ─── Google Sign Up ─── */}
                    <button
                        onClick={handleGoogleSignUp}
                        disabled={googleLoading}
                        className="w-full flex items-center justify-center gap-3 bg-white hover:bg-gray-50 text-gray-800 font-ui font-medium py-3.5 px-4 rounded-xl transition-all duration-300 shadow-sm disabled:opacity-60 disabled:cursor-not-allowed mb-6"
                    >
                        {googleLoading ? (
                            <svg className="animate-spin w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                            </svg>
                        ) : <GoogleIcon />}
                        <span>{googleLoading ? 'Redirecting...' : 'Sign up with Google'}</span>
                    </button>

                    {/* Divider */}
                    <div className="flex items-center gap-4 mb-6">
                        <div className="flex-1 h-px bg-[rgba(196,113,59,0.08)]" />
                        <span className="font-ui text-xs text-[var(--color-text-tertiary)] uppercase tracking-widest">or email</span>
                        <div className="flex-1 h-px bg-[rgba(196,113,59,0.08)]" />
                    </div>

                    {/* ─── Email Form ─── */}
                    <form onSubmit={handleEmailSignUp} className="space-y-4">
                        <div>
                            <label className="block font-ui text-xs uppercase tracking-widest text-[var(--color-text-tertiary)] mb-2">Full Name</label>
                            <input
                                type="text"
                                value={fullName}
                                onChange={e => setFullName(e.target.value)}
                                placeholder="Arjuna Kumar"
                                autoComplete="name"
                                className="w-full bg-[var(--color-sacred-dark)] border border-[rgba(196,113,59,0.12)] rounded-lg px-4 py-3 font-body text-[var(--color-text-primary)] placeholder-[var(--color-text-tertiary)] focus:outline-none focus:border-[rgba(196,113,59,0.5)] transition-colors duration-300 text-base"
                            />
                        </div>

                        <div>
                            <label className="block font-ui text-xs uppercase tracking-widest text-[var(--color-text-tertiary)] mb-2">Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                placeholder="you@example.com"
                                autoComplete="email"
                                className="w-full bg-[var(--color-sacred-dark)] border border-[rgba(196,113,59,0.12)] rounded-lg px-4 py-3 font-body text-[var(--color-text-primary)] placeholder-[var(--color-text-tertiary)] focus:outline-none focus:border-[rgba(196,113,59,0.5)] transition-colors duration-300 text-base"
                            />
                        </div>

                        <div>
                            <label className="block font-ui text-xs uppercase tracking-widest text-[var(--color-text-tertiary)] mb-2">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                placeholder="Min. 6 characters"
                                autoComplete="new-password"
                                className="w-full bg-[var(--color-sacred-dark)] border border-[rgba(196,113,59,0.12)] rounded-lg px-4 py-3 font-body text-[var(--color-text-primary)] placeholder-[var(--color-text-tertiary)] focus:outline-none focus:border-[rgba(196,113,59,0.5)] transition-colors duration-300 text-base"
                            />
                            {password.length > 0 && (
                                <div className="mt-2 flex items-center gap-2">
                                    <div className="flex gap-1 flex-1">
                                        {[1, 2, 3].map(i => (
                                            <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-400 ${i <= strength ? strengthColors[strength] : 'bg-[rgba(255,255,255,0.06)]'}`} />
                                        ))}
                                    </div>
                                    <span className="font-ui text-xs text-[var(--color-text-tertiary)]">{strengthLabels[strength]}</span>
                                </div>
                            )}
                        </div>

                        <div>
                            <label className="block font-ui text-xs uppercase tracking-widest text-[var(--color-text-tertiary)] mb-2">Confirm Password</label>
                            <input
                                type="password"
                                value={confirmPassword}
                                onChange={e => setConfirmPassword(e.target.value)}
                                placeholder="Re-enter password"
                                autoComplete="new-password"
                                className="w-full bg-[var(--color-sacred-dark)] border border-[rgba(196,113,59,0.12)] rounded-lg px-4 py-3 font-body text-[var(--color-text-primary)] placeholder-[var(--color-text-tertiary)] focus:outline-none focus:border-[rgba(196,113,59,0.5)] transition-colors duration-300 text-base"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-[var(--color-saffron-muted)] text-[var(--color-sacred-dark)] font-ui font-semibold uppercase tracking-wider py-3.5 rounded-xl transition-all duration-400 ease-out hover:bg-[#A85E30] disabled:opacity-50 disabled:cursor-not-allowed mt-2"
                        >
                            {loading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                                    </svg>
                                    Creating account...
                                </span>
                            ) : 'Create Account'}
                        </button>
                    </form>

                    <div className="mt-8 pt-6 border-t border-[rgba(196,113,59,0.08)] text-center">
                        <p className="font-body text-[var(--color-text-tertiary)] text-sm">
                            Already a seeker?{' '}
                            <Link to="/login" className="text-[var(--color-saffron-light)] hover:text-[var(--color-text-primary)] transition-colors duration-300 font-medium">
                                Sign in
                            </Link>
                        </p>
                    </div>
                </div>

                <p className="text-center font-sanskrit text-[var(--color-text-tertiary)] opacity-40 mt-8 text-sm leading-relaxed px-4">
                    "सर्वधर्मान्परित्यज्य मामेकं शरणं व्रज"
                </p>
            </motion.div>
        </div>
    );
};

export default SignupPage;
