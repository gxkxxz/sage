import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, CheckCircle, Info, ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const DiagnosisResult = ({ result }) => {
    const { language, t } = useLanguage();
    if (!result) return null;

    const isArtificial = result.id === 'artificial-plant';

    // Get localized content or fallback to English
    const localized = (language !== 'en' && result.translations && result.translations[language])
        ? result.translations[language]
        : result;

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card"
            style={{
                padding: '2.5rem',
                marginTop: '2.5rem',
                border: isArtificial ? '2px solid #546e7a' : '2px solid var(--secondary)'
            }}
        >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                {isArtificial ? (
                    <Info color="#546e7a" size={32} />
                ) : (
                    <CheckCircle color="var(--primary)" size={32} />
                )}
                <h2 style={{ fontSize: '2.25rem', fontWeight: 800 }}>
                    {isArtificial
                        ? (language === 'en' ? "Non-Living Object Identification" : localized.name)
                        : (language === 'en' ? `${result.name} Detected` : `${localized.name} पाया गया`) // For Hindi/Tamil, name is already localized
                    }
                </h2>
            </div>

            <p style={{ fontSize: '1.1rem', color: 'var(--text-light)', marginBottom: '2rem' }}>
                {localized.description}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: isArtificial ? '1fr' : '1fr 1fr', gap: '2rem' }}>
                {/* Remedies Section */}
                <div>
                    <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: isArtificial ? '#455a64' : 'var(--primary)' }}>
                        {isArtificial ? <Info size={20} /> : <Info size={20} />}
                        {isArtificial ? t('handlingCare') || "Handling & Care" : t('remediesTitle')}
                    </h3>
                    <ul style={{ listStyle: 'none' }}>
                        {localized.remedies.map((remedy, index) => (
                            <li key={index} style={{ marginBottom: '0.8rem', display: 'flex', gap: '0.5rem' }}>
                                <div style={{
                                    minWidth: '8px',
                                    height: '8px',
                                    borderRadius: '50%',
                                    backgroundColor: isArtificial ? '#90a4ae' : 'var(--secondary)',
                                    marginTop: '8px'
                                }} />
                                {remedy}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Medicines Section - Only show for living plants */}
                {!isArtificial && (
                    <div>
                        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--primary)' }}>
                            <ShoppingCart size={20} /> {t('medicinesTitle')}
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {result.medicines.map((med, index) => (
                                <div key={index} className="glass-card" style={{ padding: '1rem', border: '1px solid var(--accent)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <div style={{ fontWeight: 700 }}>{med.name}</div>
                                        <div style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>{med.brand}</div>
                                    </div>
                                    <a
                                        href={med.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn btn-primary"
                                        style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}
                                    >
                                        {t('buyNow')} <ExternalLink size={14} />
                                    </a>
                                </div>
                            ))}
                        </div>
                        <p style={{ marginTop: '1rem', fontSize: '0.85rem', color: 'var(--text-light)', textAlign: 'center' }}>
                            {t('linkAdvice')}
                        </p>
                    </div>
                )}
            </div>
        </motion.div>
    );
};

export default DiagnosisResult;
