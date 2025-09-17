document.addEventListener("DOMContentLoaded", () => {
    // --- TRANSLATION DATA for this page ---
    const translations = {
        en: {
            form_title: "Enter Soil & Weather Data",
            form_subtitle: "Provide the following details to get an AI-powered crop recommendation.",
            label_n: "Nitrogen (N)",
            placeholder_n: "e.g., 90",
            label_p: "Phosphorus (P)",
            placeholder_p: "e.g., 42",
            label_k: "Potassium (K)",
            placeholder_k: "e.g., 43",
            label_ph: "Soil pH",
            placeholder_ph: "e.g., 6.5",
            btn_predict: "Predict Crop",
            results_title: "Recommendation Result",
            results_crop_label: "Recommended Crop:",
            results_crop_value: "Rice 🌾"
        },
        hi: {
            form_title: "मिट्टी और मौसम डेटा दर्ज करें",
            form_subtitle: "एआई-संचालित फसल सिफारिश प्राप्त करने के लिए निम्नलिखित विवरण प्रदान करें।",
            label_n: "नाइट्रोजन (N)",
            placeholder_n: "उदा. 90",
            label_p: "फास्फोरस (P)",
            placeholder_p: "उदा. 42",
            label_k: "पोटेशियम (K)",
            placeholder_k: "उदा. 43",
            label_ph: "मिट्टी का पीएच",
            placeholder_ph: "उदा. 6.5",
            btn_predict: "फसल की भविष्यवाणी करें",
            results_title: "सिफारिश परिणाम",
            results_crop_label: "अनुशंसित फसल:",
            results_crop_value: "चावल 🌾"
        },
        bn: {
            form_title: "মাটি এবং আবহাওয়ার ডেটা লিখুন",
            form_subtitle: "এআই-চালিত ফসলের সুপারিশ পেতে নিম্নলিখিত বিবরণ প্রদান করুন।",
            label_n: "নাইট্রোজেন (N)",
            placeholder_n: "उदा. ৯০",
            label_p: "ফসফরাস (P)",
            placeholder_p: "उदा. ৪২",
            label_k: "পটাসিয়াম (K)",
            placeholder_k: "उदा. ৪৩",
            label_ph: "মাটির পিএইচ",
            placeholder_ph: "उदा. ৬.৫",
            btn_predict: "ফসল ভবিষ্যদ্বাণী করুন",
            results_title: "সুপারিশ ফলাফল",
            results_crop_label: "প্রস্তাবিত ফসল:",
            results_crop_value: "ধান 🌾"
        }
    };

    // --- LANGUAGE SWITCHER LOGIC ---
    const setLanguage = (language) => {
        const langData = translations[language];
        if (!langData) return;

        // Update text content
        Object.keys(langData).forEach(key => {
            const element = document.getElementById(key);
            if (element) {
                // Check if it's a placeholder key
                if (key.startsWith('placeholder_')) {
                    const inputId = key.replace('placeholder_', '');
                    document.getElementById(inputId).placeholder = langData[key];
                } else {
                    element.innerHTML = langData[key];
                }
            }
        });
        localStorage.setItem('userLanguage', language);
    };

    const savedLanguage = localStorage.getItem('userLanguage') || 'en';
    setLanguage(savedLanguage);
    
    // Logic to sync header language switcher if it exists
    const languageSwitcher = document.getElementById("language-switcher");
    if(languageSwitcher) {
        languageSwitcher.value = savedLanguage;
        languageSwitcher.addEventListener("change", (event) => {
            setLanguage(event.target.value);
        });
    }

    // --- FORM SUBMISSION LOGIC ---
    const form = document.getElementById("crop-form");
    const resultsContainer = document.getElementById("results-container");

    form.addEventListener("submit", (e) => {
        e.preventDefault(); // Prevent the form from actually submitting
        
        // This is where you would fetch from your backend API
        // For now, we'll just show the results container with dummy data
        resultsContainer.style.display = 'block';
    });
});