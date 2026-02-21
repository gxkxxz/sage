import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { MessageSquareText, Image as ImageIcon, ChevronRight, ShieldCheck, Zap, Heart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Home = () => {
    const navigate = useNavigate();
    const { t } = useLanguage();

    return (
        <div className="container" style={{ paddingBottom: '4rem' }}>
            {/* Hero Section */}
            <section style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                padding: '5rem 0 4rem',
                animation: 'fadeIn 1s ease-out'
            }}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 style={{ fontSize: '4rem', fontWeight: 900, marginBottom: '1.5rem', lineHeight: 1.1 }}>
                        {t('heroTitle').split(' ').map((word, i, arr) => (
                            i >= arr.length - 2 ? <span key={i} className="gradient-text">{word} </span> : word + ' '
                        ))}
                    </h1>
                    <p style={{ fontSize: '1.25rem', color: 'var(--text-light)', maxWidth: '700px', margin: '0 auto 2.5rem' }}>
                        {t('heroSub')}
                    </p>
                </motion.div>

                <div style={{ display: 'flex', gap: '1.5rem' }}>
                    <button onClick={() => navigate('/text')} className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                        {t('btnGetStarted')} <ChevronRight size={20} />
                    </button>
                    <button onClick={() => navigate('/image')} className="btn" style={{
                        padding: '1rem 2rem',
                        fontSize: '1.1rem',
                        border: '2px solid var(--primary)',
                        color: 'var(--primary)',
                        background: 'transparent'
                    }}>
                        {t('btnLearnMore')}
                    </button>
                </div>
            </section>

            {/* Feature Split Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '2rem' }}>
                <motion.div
                    whileHover={{ y: -10 }}
                    className="glass-card"
                    style={{ padding: '3rem', cursor: 'pointer' }}
                    onClick={() => navigate('/text')}
                >
                    <div style={{ backgroundColor: 'var(--accent)', width: '60px', height: '60px', borderRadius: '15px', display: 'flex', alignItems: 'center', justifyCenter: 'center', marginBottom: '1.5rem', color: 'var(--primary)', paddingLeft: '11px' }}>
                        <MessageSquareText size={36} />
                    </div>
                    <h3 style={{ fontSize: '1.75rem', marginBottom: '1rem' }}>{t('featureTextTitle')}</h3>
                    <p style={{ color: 'var(--text-light)', marginBottom: '1.5rem' }}>
                        {t('featureTextSub')}
                    </p>
                    <span style={{ fontWeight: 700, color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        {t('startChatting')} <ChevronRight size={18} />
                    </span>
                </motion.div>

                <motion.div
                    whileHover={{ y: -10 }}
                    className="glass-card"
                    style={{ padding: '3rem', cursor: 'pointer' }}
                    onClick={() => navigate('/image')}
                >
                    <div style={{ backgroundColor: 'var(--accent)', width: '60px', height: '60px', borderRadius: '15px', display: 'flex', alignItems: 'center', justifyCenter: 'center', marginBottom: '1.5rem', color: 'var(--primary)', paddingLeft: '11px' }}>
                        <ImageIcon size={36} />
                    </div>
                    <h3 style={{ fontSize: '1.75rem', marginBottom: '1rem' }}>{t('featureImageTitle')}</h3>
                    <p style={{ color: 'var(--text-light)', marginBottom: '1.5rem' }}>
                        {t('featureImageSub')}
                    </p>
                    <span style={{ fontWeight: 700, color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        {t('uploadImage')} <ChevronRight size={18} />
                    </span>
                </motion.div>
            </div>

            {/* Trust Stats */}
            <section style={{ marginTop: '6rem', display: 'flex', justifyContent: 'space-around', padding: '3rem', backgroundColor: 'var(--white)', borderRadius: '30px', boxShadow: 'var(--shadow)' }}>
                <div style={{ textAlign: 'center' }}>
                    <ShieldCheck size={40} color="var(--primary)" style={{ marginBottom: '1rem' }} />
                    <h4 style={{ fontSize: '1.5rem' }}>{t('statAccuracy')}</h4>
                    <p style={{ color: 'var(--text-light)' }}>{t('statAccuracySub')}</p>
                </div>
                <div style={{ textAlign: 'center' }}>
                    <Zap size={40} color="var(--primary)" style={{ marginBottom: '1rem' }} />
                    <h4 style={{ fontSize: '1.5rem' }}>{t('statInstant')}</h4>
                    <p style={{ color: 'var(--text-light)' }}>{t('statInstantSub')}</p>
                </div>
                <div style={{ textAlign: 'center' }}>
                    <Heart size={40} color="var(--primary)" style={{ marginBottom: '1rem' }} />
                    <h4 style={{ fontSize: '1.5rem' }}>{t('statEco')}</h4>
                    <p style={{ color: 'var(--text-light)' }}>{t('statEcoSub')}</p>
                </div>
            </section>
        </div>
    );
};

export default Home;
