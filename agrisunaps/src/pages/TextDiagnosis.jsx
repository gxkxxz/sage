import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquareText, Search, Sparkles, AlertCircle, Mic, MicOff } from 'lucide-react';
import { svmAnalyzeText } from '../data/diseaseDatabase';
import DiagnosisResult from '../components/DiagnosisResult';
import { useLanguage } from '../context/LanguageContext';

const TextDiagnosis = () => {
    const { t, language } = useLanguage();
    const [inputText, setInputText] = useState('');
    const [result, setResult] = useState(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [error, setError] = useState('');
    const [isListening, setIsListening] = useState(false);
    const recognitionRef = React.useRef(null);

    const handleAnalyze = () => {
        if (!inputText.trim()) {
            setError(t('errorEmpty'));
            return;
        }
        setError('');
        setResult(null); // Clear previous result instantly
        setIsAnalyzing(true);

        // Simulate AI analysis time
        setTimeout(() => {
            const match = svmAnalyzeText(inputText);
            setResult(match);
            setIsAnalyzing(false);
        }, 1500);
    };

    const toggleListening = () => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

        if (!SpeechRecognition) {
            setError(t('errorSpeech'));
            return;
        }

        if (isListening) {
            recognitionRef.current.stop();
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = false;

        // Match speech recognition language to current app language
        const langMap = {
            en: 'en-US',
            hi: 'hi-IN',
            ta: 'ta-IN'
        };
        recognition.lang = langMap[language] || 'en-US';

        recognition.onstart = () => {
            setIsListening(true);
            setError('');
        };

        recognition.onresult = (event) => {
            const transcript = Array.from(event.results)
                .map(result => result[0])
                .map(result => result.transcript)
                .join('');

            setInputText(transcript);
        };

        recognition.onerror = (event) => {
            console.error('Speech recognition error:', event.error);
            if (event.error === 'not-allowed') {
                setError(t('errorMic'));
            } else {
                setError(t('errorGeneral') + event.error);
            }
            setIsListening(false);
        };

        recognition.onend = () => {
            setIsListening(false);
        };

        recognitionRef.current = recognition;
        recognition.start();
    };

    return (
        <div className="container" style={{ paddingTop: '3rem', paddingBottom: '5rem' }}>
            <header style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h1 style={{ fontSize: '3rem', fontWeight: 900, marginBottom: '1rem' }}>
                    {language === 'en' ? (
                        <>Text <span className="gradient-text">Wise</span> Diagnosis</>
                    ) : (
                        <span className="gradient-text">{t('headerTitle')}</span>
                    )}
                </h1>
                <p style={{ color: 'var(--text-light)', fontSize: '1.2rem' }}>
                    {t('headerSub')}
                </p>
            </header>

            <div className="glass-card" style={{ maxWidth: '800px', margin: '0 auto', padding: '2.5rem' }}>
                <div style={{ marginBottom: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem' }}>
                        <label style={{ fontWeight: 700, color: 'var(--primary)', margin: 0 }}>
                            {t('labelSymptoms')}
                        </label>
                        <motion.button
                            onClick={toggleListening}
                            animate={isListening ? { scale: [1, 1.05, 1], backgroundColor: ['#2e7d32', '#ff4081', '#2e7d32'] } : {}}
                            transition={isListening ? { repeat: Infinity, duration: 2 } : {}}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                padding: '0.5rem 1rem',
                                borderRadius: '20px',
                                border: 'none',
                                backgroundColor: isListening ? '#ff4081' : 'var(--primary)',
                                color: 'white',
                                cursor: 'pointer',
                                fontSize: '0.9rem',
                                fontWeight: 600,
                                transition: 'all 0.3s ease',
                                boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
                            }}
                            type="button"
                        >
                            {isListening ? (
                                <> {t('btnStop')} <MicOff size={16} /></>
                            ) : (
                                <> {t('btnSpeak')} <Mic size={16} /></>
                            )}
                        </motion.button>
                    </div>
                    <textarea
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        placeholder={t('placeholderSymptoms')}
                        style={{
                            width: '100%',
                            minHeight: '150px',
                            padding: '1.5rem',
                            borderRadius: '15px',
                            border: '2px solid var(--accent)',
                            backgroundColor: 'rgba(255,255,255,0.5)',
                            fontSize: '1rem',
                            fontFamily: 'inherit',
                            outline: 'none',
                            transition: 'border-color 0.3s ease'
                        }}
                        onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                        onBlur={(e) => e.target.style.borderColor = 'var(--accent)'}
                    />
                </div>

                {error && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#d32f2f', marginBottom: '1rem' }}>
                        <AlertCircle size={18} /> {error}
                    </div>
                )}

                <button
                    onClick={handleAnalyze}
                    disabled={isAnalyzing}
                    className="btn btn-primary"
                    style={{ width: '100%', padding: '1.2rem', fontSize: '1.1rem', justifyContent: 'center' }}
                >
                    {isAnalyzing ? (
                        <> {t('btnAnalyzing')} <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}><Sparkles size={20} /></motion.div></>
                    ) : (
                        <> {t('btnAnalyze')} <Search size={20} /></>
                    )}
                </button>
            </div>

            {result === null && !isAnalyzing && inputText.length > 0 && !error && (
                <div style={{ textAlign: 'center', marginTop: '3rem', color: 'var(--text-light)' }}>
                    <p>{t('noResult')}</p>
                </div>
            )}

            {result && <DiagnosisResult result={result} />}
        </div>
    );
};

export default TextDiagnosis;
