import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Image as ImageIcon, Upload, RefreshCcw, Sparkles, ShieldCheck } from 'lucide-react';
import { svmAnalyzeImage } from '../data/diseaseDatabase';
import DiagnosisResult from '../components/DiagnosisResult';
import { useLanguage } from '../context/LanguageContext';

const ImageDiagnosis = () => {
    const { t, language } = useLanguage();
    const [selectedImage, setSelectedImage] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [result, setResult] = useState(null);
    const fileInputRef = useRef(null);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedImage(file);
            setPreviewUrl(URL.createObjectURL(file));
            setResult(null);
        }
    };

    const handleAnalyze = () => {
        if (!selectedImage) return;
        setIsAnalyzing(true);

        // Simulate complex AI scanning process
        setTimeout(() => {
            const match = svmAnalyzeImage(selectedImage.name);
            setResult(match);
            setIsAnalyzing(false);
        }, 3000);
    };

    const reset = () => {
        setSelectedImage(null);
        setPreviewUrl(null);
        setResult(null);
    };

    return (
        <div className="container" style={{ paddingTop: '3rem', paddingBottom: '5rem' }}>
            <header style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h1 style={{ fontSize: '3rem', fontWeight: 900, marginBottom: '1rem' }}>
                    {language === 'en' ? (
                        <>Picture <span className="gradient-text">Wise</span> Diagnosis</>
                    ) : (
                        <span className="gradient-text">{t('imageHeaderTitle1')} {t('imageHeaderTitle2')} {t('imageHeaderTitle3')}</span>
                    )}
                </h1>
                <p style={{ color: 'var(--text-light)', fontSize: '1.2rem' }}>
                    {t('imageHeaderSub')}
                </p>
            </header>

            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                {!previewUrl ? (
                    <motion.div
                        whileHover={{ scale: 1.01 }}
                        className="glass-card"
                        style={{
                            padding: '5rem 2rem',
                            border: '3px dashed var(--accent)',
                            textAlign: 'center',
                            cursor: 'pointer',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '1.5rem'
                        }}
                        onClick={() => fileInputRef.current.click()}
                    >
                        <div style={{ backgroundColor: 'var(--accent)', p: '2rem', borderRadius: '50%', color: 'var(--primary)', padding: '20px' }}>
                            <Upload size={48} />
                        </div>
                        <div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{t('uploadTitle')}</h3>
                            <p style={{ color: 'var(--text-light)' }}>{t('uploadSub')}</p>
                        </div>
                        <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleImageChange}
                            accept="image/*"
                            style={{ display: 'none' }}
                        />
                    </motion.div>
                ) : (
                    <div className="glass-card" style={{ padding: '2rem', textAlign: 'center' }}>
                        <div style={{ position: 'relative', width: '100%', maxHeight: '400px', borderRadius: '15px', overflow: 'hidden', marginBottom: '2rem', display: 'flex', justifyContent: 'center' }}>
                            <img src={previewUrl} alt="Plant Preview" style={{ maxWidth: '100%', maxHeight: '400px', objectFit: 'contain' }} />

                            <AnimatePresence>
                                {isAnalyzing && (
                                    <motion.div
                                        initial={{ top: '0%' }}
                                        animate={{ top: '100%' }}
                                        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                                        style={{
                                            position: 'absolute',
                                            left: 0,
                                            right: 0,
                                            height: '4px',
                                            backgroundColor: 'var(--secondary)',
                                            boxShadow: '0 0 15px var(--secondary)',
                                            zIndex: 10
                                        }}
                                    />
                                )}
                            </AnimatePresence>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                            <button onClick={reset} className="btn" style={{ border: '2px solid var(--primary)', color: 'var(--primary)', background: 'transparent' }}>
                                <RefreshCcw size={20} /> {t('btnRetake')}
                            </button>
                            <button
                                onClick={handleAnalyze}
                                disabled={isAnalyzing}
                                className="btn btn-primary"
                                style={{ padding: '1rem 3rem' }}
                            >
                                {isAnalyzing ? t('scanning') : t('btnStartAnalysis')}
                            </button>
                        </div>
                    </div>
                )}

                <AnimatePresence>
                    {isAnalyzing && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            style={{ textAlign: 'center', marginTop: '2rem', color: 'var(--primary)', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
                        >
                            <Sparkles className="animate-pulse" /> {t('identifying')}
                        </motion.div>
                    )}
                </AnimatePresence>

                {result && <DiagnosisResult result={result} />}

                {result && (
                    <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-light)', fontSize: '0.9rem' }}>
                            <ShieldCheck size={16} /> {t('verifiedBy')}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ImageDiagnosis;
