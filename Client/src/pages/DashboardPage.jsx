import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';

const DashboardPage = () => {
    const { user, signOut } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await signOut();
        navigate('/login', { replace: true });
    };

    const displayName =
        user?.user_metadata?.full_name ||
        user?.email?.split('@')[0] ||
        'Seeker';

    return (
        <div className="min-h-screen bg-[var(--color-sacred-dark)] flex flex-col items-center justify-center text-center px-6 relative overflow-hidden">
            {/* Ambient background */}
            <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-[var(--color-saffron-muted)] rounded-full blur-[250px] opacity-[0.03] pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="max-w-2xl w-full"
            >
                <div className="text-5xl mb-6 opacity-70">🕉️</div>
                <h1 className="font-heading text-4xl md:text-5xl text-[var(--color-text-sanskrit)] mb-4">
                    Jai Shri Krishna, {displayName}
                </h1>
                <p className="font-body text-xl text-[var(--color-text-secondary)] mb-2 leading-relaxed">
                    Your sacred journey begins here.
                </p>
                <p className="font-sanskrit text-[var(--color-text-tertiary)] opacity-60 text-lg mb-16">
                    "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन"
                </p>

                <div className="inline-flex flex-col sm:flex-row items-center gap-4">
                    <div className="px-6 py-3 rounded-xl bg-[var(--color-sacred-dark-sec)] border border-[rgba(196,113,59,0.08)] font-ui text-sm text-[var(--color-text-tertiary)]">
                        Signed in as <span className="text-[var(--color-saffron-light)] ml-1">{user?.email}</span>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="px-6 py-3 rounded-xl font-ui text-sm font-medium tracking-wider uppercase text-[var(--color-text-tertiary)] border border-[rgba(196,113,59,0.12)] hover:border-[rgba(196,113,59,0.3)] hover:text-[var(--color-text-primary)] transition-all duration-400 ease-out"
                    >
                        Sign Out
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default DashboardPage;
