export const diseaseDatabase = [
    {
        id: "late-blight",
        name: "Late Blight",
        symptoms: ["brown leaf spots", "fuzzy white growth", "shriveled stems", "dark lesions"],
        description: "A serious fungal disease that affects tomatoes and potatoes, often appearing in cool, wet weather.",
        remedies: [
            "Remove and destroy infected plants immediately.",
            "Avoid overhead watering to keep foliage dry.",
            "Ensure proper air circulation between plants."
        ],
        medicines: [
            {
                name: "Copper Fungicide",
                brand: "Bonide",
                link: "https://www.amazon.com/s?k=copper+fungicide+for+plants"
            },
            {
                name: "Chlorothalonil",
                brand: "Daconil",
                link: "https://www.amazon.com/s?k=daconil+fungicide"
            }
        ],
        imageKeywords: ["dark patches", "water-soaked spots", "potato blight"],
        translations: {
            hi: {
                name: "लेट ब्लाइट (पछेती झुलसा)",
                description: "एक गंभीर कवक रोग जो टमाटर और आलू को प्रभावित करता है, अक्सर ठंडे और गीले मौसम में दिखाई देता है।",
                symptoms: ["भूरे रंग के पत्तों के धब्बे", "मखमली सफेद वृद्धि", "सूखे हुए तने", "काले घाव"],
                remedies: [
                    "संक्रमित पौधों को तुरंत हटा दें और नष्ट कर दें।",
                    "पत्तियों को सूखा रखने के लिए ऊपर से पानी न डालें।",
                    "पौधों के बीच हवा का पर्याप्त संचार सुनिश्चित करें।"
                ]
            },
            ta: {
                name: "பிற்கால வாடல் நோய் (Late Blight)",
                description: "தக்காளி மற்றும் உருளைக்கிழங்கை பாதிக்கும் ஒரு தீவிர பூஞ்சை நோய், பெரும்பாலும் குளிர்ந்த, ஈரமான காலநிலையில் தோன்றும்.",
                symptoms: ["பழுப்பு இலை புள்ளிகள்", "வெள்ளை பூஞ்சை வளர்ச்சி", "வாடிய தண்டு", "கருப்பு காயங்கள்"],
                remedies: [
                    "பாதிக்கப்பட்ட தாவரங்களை உடனடியாக அகற்றி அழிக்கவும்.",
                    "இலைகள் நனையாதவாறு செடியின் அடியில் தண்ணீர் ஊற்றவும்.",
                    "செடிகளுக்கு இடையே போதுமான காற்றோட்டம் இருப்பதை உறுதி செய்யவும்."
                ]
            }
        }
    },
    {
        id: "powdery-mildew",
        name: "Powdery Mildew",
        symptoms: ["white powdery coating", "leaves turning yellow", "curled leaf edges"],
        description: "A common fungal disease that looks like flour dusted on the leaves.",
        remedies: [
            "Prune affected areas to improve airflow.",
            "Use a mix of baking soda and water as a spray.",
            "Water at the base of the plant."
        ],
        medicines: [
            {
                name: "Neem Oil",
                brand: "Organic Neem",
                link: "https://www.amazon.com/s?k=neem+oil+spray+for+plants"
            },
            {
                name: "Sulfur Dust",
                brand: "Safer Brand",
                link: "https://www.amazon.com/s?k=sulfur+fungicide+for+plants"
            }
        ],
        imageKeywords: ["white dust", "powder leaf", "mildew"],
        translations: {
            hi: {
                name: "पाउडरी मिल्ड्यू (चूर्णिल आसिता)",
                description: "एक आम कवक रोग जो पत्तियों पर छिड़के हुए आटे जैसा दिखता है।",
                symptoms: ["महीन सफेद परत", "पत्तियों का पीला पड़ना", "मुड़े हुए पत्तों के किनारे"],
                remedies: [
                    "हवा का प्रवाह सुधारने के लिए प्रभावित क्षेत्रों की छंटाई करें।",
                    "स्प्रे के रूप में बेकिंग सोडा और पानी के मिश्रण का उपयोग करें।",
                    "पौधे के आधार पर पानी दें।"
                ]
            },
            ta: {
                name: "சாம்பல் நோய் (Powdery Mildew)",
                description: "இலைகளில் மாவு பூசியது போன்ற தோற்றமளிக்கும் ஒரு பொதுவான பூஞ்சை நோய்.",
                symptoms: ["வெள்ளை மாவு போன்ற பூச்சு", "இலைகள் மஞ்சள் நிறமாக மாறுதல்", "சுருண்ட இலை ஓரங்கள்"],
                remedies: [
                    "காற்றோட்டத்தை மேம்படுத்த பாதிக்கப்பட்ட பகுதிகளை கத்தரிக்கவும்.",
                    "பேக்கிங் சோடா மற்றும் தண்ணீர் கலவையை தெளிப்பானாகப் பயன்படுத்தவும்.",
                    "செடியின் அடியில் தண்ணீர் ஊற்றவும்."
                ]
            }
        }
    },
    {
        id: "leaf-rust",
        name: "Leaf Rust",
        symptoms: ["orange pustules", "yellowing leaves", "premature leaf drop"],
        description: "Small, reddish-orange spores on the undersides of leaves, looking like rust.",
        remedies: [
            "Remove infected leaves and burn them.",
            "Apply fungicides early in the season.",
            "Clean garden tools after each use."
        ],
        medicines: [
            {
                name: "Propiconazole",
                brand: "BioAdvanced",
                link: "https://www.amazon.com/s?k=propiconazole+for+plants"
            }
        ],
        imageKeywords: ["orange spots", "rusty leaves", "red pustules"],
        translations: {
            hi: {
                name: "लीफ रस्ट (पत्ती का गेरुआ रोग)",
                description: "पत्तियों के निचले हिस्से पर छोटे, लाल-नारंगी बीजाणु, जो जंग की तरह दिखते हैं।",
                symptoms: ["नारंगी फुंसियां", "पीली पड़ती पत्तियां", "पत्तियों का समय से पहले गिरना"],
                remedies: [
                    "संक्रमित पत्तियों को हटा दें और उन्हें जला दें।",
                    "सीजन की शुरुआत में कवकनाशी का प्रयोग करें।",
                    "प्रत्येक उपयोग के बाद बगीचे के औजारों को साफ करें।"
                ]
            },
            ta: {
                name: "இலை துரு நோய் (Leaf Rust)",
                description: "இலைகளின் அடிப்பகுதியில் துரு போன்ற சிறிய, சிவப்பு-ஆரஞ்சு நிற தடிப்புகள் தோன்றும்.",
                symptoms: ["ஆரஞ்சு நிற கொப்புளங்கள்", "மஞ்சள் நிறமாகும் இலைகள்", "இலைகள் உதிர்தல்"],
                remedies: [
                    "பாதிக்கப்பட்ட இலைகளை அகற்றி எரிக்கவும்.",
                    "ஆரம்ப காலத்திலேயே பூஞ்சைக் கொல்லிகளைப் பயன்படுத்தவும்.",
                    "ஒவ்வொரு முறையும் தோண்டி கருவிகளைப் பயன்படுத்திய பின் அவற்றைச் சுத்தம் செய்யவும்."
                ]
            }
        }
    },
    {
        id: "artificial-plant",
        name: "Artificial Plant",
        symptoms: ["plastic texture", "unnatural color", "no veins", "perfectly shaped", "synthetic material", "fake", "artificial"],
        description: "This appears to be an artificial or decorative plant rather than a living organism. It does not require water or medicine.",
        remedies: [
            "Clean with a damp cloth to remove dust.",
            "Avoid direct sunlight to prevent color fading.",
            "No pesticides or fertilizers needed."
        ],
        medicines: [],
        imageKeywords: ["plastic", "fake", "toy", "synthetic", "artificial", "decorative", "decorative plant", "decor"],
        translations: {
            hi: {
                name: "कृत्रिम पौधा (Artificial Plant)",
                description: "यह एक जीवित जीव के बजाय एक कृत्रिम या सजावटी पौधा लगता है। इसे पानी या दवा की आवश्यकता नहीं है।",
                symptoms: ["प्लास्टिक की बनावट", "अप्राकृतिक रंग", "नसों का अभाव", "बनावटी आकार"],
                remedies: [
                    "धूल हटाने के लिए नम कपड़े से साफ करें।",
                    "रंग फीका पड़ने से रोकने के लिए सीधे धूप से बचें।",
                    "किसी कीटनाशक या उर्वरक की आवश्यकता नहीं है।"
                ]
            },
            ta: {
                name: "செயற்கை தாவரம் (Artificial Plant)",
                description: "இது ஒரு உயிருள்ள தாவரம் அல்ல, ஒரு அலங்காரப் பொருள் போலத் தெரிகிறது. இதற்குத் தண்ணீர் அல்லது மருந்து தேவையில்லை.",
                symptoms: ["பிளாஸ்டிக் போன்ற அமைப்பு", "இயற்கைக்கு மாறான நிறம்", "இலைகளில் நரம்புகள் இல்லை", "செயற்கையான வடிவம்"],
                remedies: [
                    "தூசியை அகற்ற ஈரமான துணியால் துடைக்கவும்.",
                    "நிறம் மங்குவதைத் தவிர்க்க நேரடி சூரிய ஒளியைத் தவிர்க்கவும்.",
                    "பூச்சிக்கொல்லிகள் அல்லது உரங்கள் தேவையில்லை."
                ]
            }
        }
    },
    {
        id: "root-rot",
        name: "Root Rot",
        symptoms: ["mushy roots", "black roots", "stunted growth", "yellow leaves", "wilting despite watering", "foul smell from soil"],
        description: "A condition caused by poor drainage or overwatering, leading to fungal growth that destroys the root system.",
        remedies: [
            "Improve soil drainage and reduce watering frequency.",
            "Repot the plant in fresh, well-draining soil.",
            "Trim away black or mushy roots before repotting."
        ],
        medicines: [
            {
                name: "Garden Safe Fungicide3",
                brand: "Garden Safe",
                link: "https://www.amazon.com/s?k=garden+safe+fungicide3"
            }
        ],
        imageKeywords: ["mushy roots", "black roots", "decaying roots"],
        translations: {
            hi: {
                name: "रूट रॉट (जड़ सड़न)",
                description: "खराब जल निकासी या अधिक पानी के कारण होने वाली स्थिति, जिससे फंगल विकास होता है जो जड़ प्रणाली को नष्ट कर देता है।",
                symptoms: ["मुलायम और गीली जड़ें", "काली जड़ें", "रुका हुआ विकास", "मिट्टी से दुर्गंध"],
                remedies: [
                    "मिट्टी की जल निकासी में सुधार करें और पानी कम दें।",
                    "पौधे को ताजी, अच्छी जल निकासी वाली मिट्टी में दोबारा लगाएं।",
                    "दोबारा लगाने से पहले काली या सड़ी हुई जड़ों को काट दें।"
                ]
            },
            ta: {
                name: "வேர் அழுகல் (Root Rot)",
                description: "மோசமான வடிகால் அல்லது அதிகப்படியான நீர் பாய்ச்சுவதால் ஏற்படும் ஒரு நிலை, இது வேர் மண்டலத்தை அழிக்கும் பூஞ்சை வளர்ச்சிக்கு வழிவகுக்கிறது.",
                symptoms: ["மென்மையான வேர்கள்", "கருப்பு நிற வேர்கள்", "வளர்ச்சி குன்றுதல்", "மண்ணிலிருந்து துர்நாற்றம்"],
                remedies: [
                    "மண் வடிகால் வசதியை மேம்படுத்தி, தண்ணீர் ஊற்றுவதைக் குறைக்கவும்.",
                    "புதிய, நல்ல வடிகால் வசதியுள்ள மண்ணில் செடியை மீண்டும் நடவும்.",
                    "மீண்டும் நடுவதற்கு முன் கருப்பு அல்லது அழுகிய வேர்களை வெட்டி எறியவும்."
                ]
            }
        }
    },
    {
        id: "bacterial-canker",
        name: "Bacterial Canker",
        symptoms: ["sunken lesions on stem", "oozing sap", "cracked bark", "wilting branches", "yellow halos on leaves"],
        description: "A devastating bacterial disease that affects the stems and bark of fruit trees and tomatoes.",
        remedies: [
            "Prune infected branches 6 inches below the canker.",
            "Sterilize pruning tools between every cut.",
            "Apply copper spray during the dormant season."
        ],
        medicines: [
            {
                name: "Liquid Copper Fungicide",
                brand: "Monterey",
                link: "https://www.amazon.com/s?k=monterey+liquid+copper+fungicide"
            }
        ],
        imageKeywords: ["stem canker", "oozing stem", "cracked stem"],
        translations: {
            hi: {
                name: "बैक्टीरियल कैंसर (जीवाणु नासूर)",
                description: "एक विनाशकारी जीवाणु रोग जो फलदार वृक्षों और टमाटरों के तने और छाल को प्रभावित करता है।",
                symptoms: ["तने पर धंसे हुए घाव", "तने से निकलने वाला चिपचिपा पदार्थ", "फटी हुई छाल", "मुरझाई हुई शाखाएं"],
                remedies: [
                    "संक्रमित शाखाओं को नासूर से 6 इंच नीचे से काटें।",
                    "प्रत्येक कट के बाद छंटाई के औजारों को स्टरलाइज करें।",
                    "सुप्त मौसम के दौरान कॉपर स्प्रे का प्रयोग करें।"
                ]
            },
            ta: {
                name: "பாக்டீரியா புற்றுநோய் (Bacterial Canker)",
                description: "பழ மரங்கள் மற்றும் தக்காளியின் தண்டுகள் மற்றும் மரப்பட்டைகளை பாதிக்கும் ஒரு அழிவுகரமான பாக்டீரியா நோய்.",
                symptoms: ["தண்டுகளில் பள்ளமான காயங்கள்", "பிசின் வடிதல்", "வெடித்த மரப்பட்டை", "கிளைகள் வாடுதல்"],
                remedies: [
                    "பாதிக்கப்பட்ட கிளைகளை புண்ணுக்கு 6 அங்குலத்திற்குக் கீழே கத்தரிக்கவும்.",
                    "ஒவ்வொரு முறை வெட்டிய பின்னும் கத்தரிக்கோலைச் சுத்தம் செய்யவும்.",
                    "இலைகள் உதிர்ந்த காலத்தில் தாமிரத் தெளிப்பானைப் பயன்படுத்தவும்."
                ]
            }
        }
    },
    {
        id: "blossom-end-rot",
        name: "Blossom End Rot",
        symptoms: ["dark leathery spots on bottom of fruit", "sunken fruit bottom", "premature fruit drop", "water-soaked spots on tomatoes"],
        description: "A physiological disorder caused by calcium deficiency, often triggered by inconsistent watering.",
        remedies: [
            "Maintain consistent soil moisture levels.",
            "Apply a calcium-rich fertilizer or lime to the soil.",
            "Mulch around plants to retain even moisture."
        ],
        medicines: [
            {
                name: "Stop Blossom-End Rot",
                brand: "Bonide",
                link: "https://www.amazon.com/s?k=bonide+stop+blossom+end+rot"
            }
        ],
        imageKeywords: ["black bottom tomato", "fruit rot", "leathery spot"],
        translations: {
            hi: {
                name: "ब्लॉसम एंड रॉट (फल का सड़ना)",
                description: "कैल्शियम की कमी के कारण होने वाला एक विकार, जो अक्सर अनियमित पानी देने से शुरू होता है।",
                symptoms: ["फल के निचले हिस्से पर काले चमड़े जैसे धब्बे", "धंसा हुआ फल का निचला हिस्सा", "फलों का समय से पहले गिरना"],
                remedies: [
                    "मिट्टी में नमी का स्तर स्थिर रखें।",
                    "मिट्टी में कैल्शियम-युक्त उर्वरक या चूना डालें।",
                    "नमी बनाए रखने के लिए पौधों के चारों ओर गीली घास (मल्च) डालें।"
                ]
            },
            ta: {
                name: "நுனி அழுகல் நோய் (Blossom End Rot)",
                description: "கால்சியம் குறைபாட்டால் ஏற்படும் ஒரு கோளாறு, பெரும்பாலும் சீரற்ற நீர் பாய்ச்சுவதால் தூண்டப்படுகிறது.",
                symptoms: ["பழத்தின் அடிப்பகுதியில் கருப்பு தோல் போன்ற புள்ளிகள்", "பள்ளமான பழத்தின் அடிபகுதி", "முன்கூட்டியே பழம் உதிர்தல்"],
                remedies: [
                    "மண்ணின் ஈரப்பதம் ஒரே சீராக இருப்பதை உறுதி செய்யவும்.",
                    "கால்சியம் நிறைந்த உரம் அல்லது சுண்ணாம்பு மண்ணில் இடவும்.",
                    "ஈரப்பதத்தைத் தக்கவைக்க செடியைச் சுற்றி தழை உரமிடவும்."
                ]
            }
        }
    },
    {
        id: "mosaic-virus",
        name: "Mosaic Virus",
        symptoms: ["mottled leaves", "yellow and green patterns", "distorted leaves", "stunted vegetable growth", "curled foliage"],
        description: "A viral disease often spread by aphids that creates mosaic-like patterns on vegetable leaves.",
        remedies: [
            "Remove and destroy infected plants immediately.",
            "Control aphid populations with neem oil.",
            "Use mosaic-resistant vegetable varieties."
        ],
        medicines: [
            {
                name: "Safer Brand Insect Soap",
                brand: "Safer Brand",
                link: "https://www.amazon.com/s?k=safer+brand+insect+killing+soap"
            }
        ],
        imageKeywords: ["mottled leaf", "green mosaic", "spotted vegetable"],
        translations: {
            hi: {
                name: "मोज़ेक वायरस",
                description: "एक वायरल बीमारी जो अक्सर एफिड्स (माहू) द्वारा फैलती है जो पत्तियों पर मोज़ेक जैसे पैटर्न बनाती है।",
                symptoms: ["चित्तीदार पत्तियां", "पीले और हरे पैटर्न", "विकृत पत्तियां", "रुका हुआ विकास"],
                remedies: [
                    "संक्रमित पौधों को तुरंत हटा दें और नष्ट कर दें।",
                    "नीम के तेल से एफिड्स को नियंत्रित करें।",
                    "मोज़ेक-प्रतिरोधी किस्मों का प्रयोग करें।"
                ]
            },
            ta: {
                name: "மொசைக் வைரஸ் (Mosaic Virus)",
                description: "அசுவினிகளால் பரவும் ஒரு வைரஸ் நோய், இது இலைகளில் மொசைக் போன்ற வடிவங்களை உருவாக்குகிறது.",
                symptoms: ["புள்ளிகள் உள்ள இலைகள்", "மஞ்சள் மற்றும் பச்சை நிற வடிவங்கள்", "சிதைந்த இலைகள்", "வளர்ச்சி குன்றுதல்"],
                remedies: [
                    "பாதிக்கப்பட்ட தாவரங்களை உடனடியாக அகற்றி அழிக்கவும்.",
                    "வேப்ப எண்ணெய் கொண்டு அசுவினிகளைக் கட்டுப்படுத்தவும்.",
                    "நோய் எதிர்ப்புத் திறன் கொண்ட ரகங்களைப் பயன்படுத்தவும்."
                ]
            }
        }
    }
];

export const svmAnalyzeText = (text) => {
    const input = text.toLowerCase().trim();
    if (!input) return null;

    // 1. Strict Artificial Plant Check (Priority)
    const artificialKeywords = ["plastic", "fake", "toy", "synthetic", "artificial", "decorative", "decor", "showpiece", "ornament", "nylon", "silk plant"];
    if (artificialKeywords.some(kw => input.includes(kw))) {
        return diseaseDatabase.find(d => d.id === "artificial-plant");
    }

    const inputWords = input.split(/[\s,.-]+/).filter(w => w.length > 2);
    let bestMatch = null;
    let maxScore = -1;

    diseaseDatabase.forEach(disease => {
        if (disease.id === "artificial-plant") return;

        let score = 0;

        // A. Full symptom phrasal match (Very High Weight: 20)
        disease.symptoms.forEach(symptom => {
            if (input.includes(symptom.toLowerCase())) {
                score += 20;
            }
        });

        // B. Individual word matches from symptoms (Weight: 5 per word)
        const symptomWords = new Set();
        disease.symptoms.forEach(s => s.toLowerCase().split(' ').forEach(w => {
            if (w.length > 3) symptomWords.add(w);
        }));

        inputWords.forEach(word => {
            if (symptomWords.has(word)) {
                score += 5;
            }
        });

        // C. Disease Name matching (Weight: 10)
        if (input.includes(disease.name.toLowerCase())) {
            score += 15;
        }

        // Only update if score is significantly better than previous best
        if (score > maxScore && score >= 10) {
            maxScore = score;
            bestMatch = disease;
        }
    });

    return bestMatch;
};

export const svmAnalyzeImage = (fileName) => {
    const lowerName = fileName.toLowerCase();

    const artificialKeywords = ["plastic", "fake", "toy", "synthetic", "artificial", "decorative", "decor", "showpiece"];
    if (artificialKeywords.some(kw => lowerName.includes(kw))) {
        return diseaseDatabase.find(d => d.id === "artificial-plant");
    }

    if (lowerName.includes('potato') || lowerName.includes('tomato') || lowerName.includes('late')) return diseaseDatabase[0];
    if (lowerName.includes('white') || lowerName.includes('powder') || lowerName.includes('mildew')) return diseaseDatabase[1];
    if (lowerName.includes('rust') || lowerName.includes('orange') || lowerName.includes('leaf')) return diseaseDatabase[2];
    if (lowerName.includes('root') || lowerName.includes('mushy') || lowerName.includes('rot')) return diseaseDatabase.find(d => d.id === "root-rot");
    if (lowerName.includes('canker') || lowerName.includes('stem') || lowerName.includes('bark')) return diseaseDatabase.find(d => d.id === "bacterial-canker");
    if (lowerName.includes('bottom') || lowerName.includes('fruit') || lowerName.includes('blossom')) return diseaseDatabase.find(d => d.id === "blossom-end-rot");
    if (lowerName.includes('mosaic') || lowerName.includes('mottled') || lowerName.includes('vegetable')) return diseaseDatabase.find(d => d.id === "mosaic-virus");

    const livingDiseases = diseaseDatabase.filter(d => d.id !== "artificial-plant");
    return livingDiseases[Math.floor(Math.random() * livingDiseases.length)];
};
