import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Leaf, MessageSquareText, Image as ImageIcon, Home, Languages } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Navbar = () => {
    const location = useLocation();
    const { language, setLanguage, t } = useLanguage();

    const navItems = [
        { path: '/', label: t('navHome'), icon: Home },
        { path: '/text', label: t('navText'), icon: MessageSquareText },
        { path: '/image', label: t('navImage'), icon: ImageIcon },
    ];

    const toggleLanguage = (lang) => {
        setLanguage(lang);
    };

    return (
        <nav className="glass-card" style={{
            margin: '1rem',
            padding: '0.75rem 1.5rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            position: 'sticky',
            top: '1rem',
            zIndex: 100
        }}>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', textDecoration: 'none', color: 'var(--primary)' }}>
                <Leaf size={32} />
                <span style={{ fontWeight: 800, fontSize: '1.5rem', letterSpacing: '-0.5px' }}>
                    agrisunaps
                </span>
            </Link>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <div style={{ display: 'flex', gap: '1.2rem' }}>
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                textDecoration: 'none',
                                color: location.pathname === item.path ? 'var(--primary)' : 'var(--text-light)',
                                fontWeight: 600,
                                fontSize: '0.95rem',
                                transition: 'all 0.3s ease',
                                padding: '0.5rem 1rem',
                                borderRadius: '8px',
                                backgroundColor: location.pathname === item.path ? 'var(--accent)' : 'transparent'
                            }}
                        >
                            <item.icon size={18} />
                            {item.label}
                        </Link>
                    ))}
                </div>

                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.4rem 0.8rem',
                    backgroundColor: 'rgba(255,255,255,0.5)',
                    borderRadius: '20px',
                    border: '1px solid var(--accent)'
                }}>
                    <Languages size={16} color="var(--primary)" />
                    <select
                        value={language}
                        onChange={(e) => toggleLanguage(e.target.value)}
                        style={{
                            border: 'none',
                            background: 'transparent',
                            fontSize: '0.9rem',
                            fontWeight: 600,
                            color: 'var(--primary)',
                            cursor: 'pointer',
                            outline: 'none'
                        }}
                    >
                        <option value="en">English</option>
                        <option value="hi">हिंदी (Hindi)</option>
                        <option value="ta">தமிழ் (Tamil)</option>
                    </select>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
