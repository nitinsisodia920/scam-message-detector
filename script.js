const translations = {
            en: {
                title: "🛡️ Scam Message Detector",
                subtitle: "Analyze messages for potential scams and fraud",
                placeholder: "Paste your message here to analyze...",
                button: "🔍 Analyze Message",
                scoreLabel: "Risk Score",
                detailsTitle: "Detection Details",
                high: "🔴 High Risk - Likely Scam",
                medium: "🟠 Medium Risk - Be Cautious",
                low: "🟢 Low Risk - Seems Safe",
                empty: "Please enter a message to analyze"
            },
            hi: {
                title: "🛡️ स्कैम संदेश डिटेक्टर",
                subtitle: "संभावित स्कैम और धोखाधड़ी के लिए संदेशों का विश्लेषण करें",
                placeholder: "विश्लेषण के लिए यहां अपना संदेश पेस्ट करें...",
                button: "🔍 संदेश का विश्लेषण करें",
                scoreLabel: "जोखिम स्कोर",
                detailsTitle: "पहचान विवरण",
                high: "🔴 उच्च जोखिम - संभावित स्कैम",
                medium: "🟠 मध्यम जोखिम - सावधान रहें",
                low: "🟢 कम जोखिम - सुरक्षित लगता है",
                empty: "कृपया विश्लेषण के लिए एक संदेश दर्ज करें"
            },
            es: {
                title: "🛡️ Detector de Mensajes Fraudulentos",
                subtitle: "Analiza mensajes para detectar estafas y fraudes",
                placeholder: "Pega tu mensaje aquí para analizar...",
                button: "🔍 Analizar Mensaje",
                scoreLabel: "Puntuación de Riesgo",
                detailsTitle: "Detalles de Detección",
                high: "🔴 Alto Riesgo - Probable Estafa",
                medium: "🟠 Riesgo Medio - Ten Cuidado",
                low: "🟢 Bajo Riesgo - Parece Seguro",
                empty: "Por favor ingresa un mensaje para analizar"
            },
            fr: {
                title: "🛡️ Détecteur de Messages Frauduleux",
                subtitle: "Analysez les messages pour détecter les arnaques",
                placeholder: "Collez votre message ici pour l'analyser...",
                button: "🔍 Analyser le Message",
                scoreLabel: "Score de Risque",
                detailsTitle: "Détails de Détection",
                high: "🔴 Risque Élevé - Arnaque Probable",
                medium: "🟠 Risque Moyen - Soyez Prudent",
                low: "🟢 Faible Risque - Semble Sûr",
                empty: "Veuillez entrer un message à analyser"
            },
            de: {
                title: "🛡️ Betrugs-Nachrichten-Detektor",
                subtitle: "Analysieren Sie Nachrichten auf Betrug",
                placeholder: "Fügen Sie Ihre Nachricht hier ein...",
                button: "🔍 Nachricht Analysieren",
                scoreLabel: "Risikobewertung",
                detailsTitle: "Erkennungsdetails",
                high: "🔴 Hohes Risiko - Wahrscheinlich Betrug",
                medium: "🟠 Mittleres Risiko - Seien Sie Vorsichtig",
                low: "🟢 Geringes Risiko - Scheint Sicher",
                empty: "Bitte geben Sie eine Nachricht ein"
            }
        };

        let currentLang = 'en';

        function changeLanguage() {
            currentLang = document.getElementById('languageSelect').value;
            const t = translations[currentLang];
            
            document.querySelector('.header h1').textContent = t.title;
            document.querySelector('.header p').textContent = t.subtitle;
            document.getElementById('messageInput').placeholder = t.placeholder;
            document.getElementById('buttonText').textContent = t.button;
            document.getElementById('scoreLabel').textContent = t.scoreLabel;
        }

        function toggleTheme() {
            document.body.classList.toggle('dark');
            const icon = document.getElementById('themeIcon');
            icon.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
        }

        function checkScam() {
            const text = document.getElementById('messageInput').value.toLowerCase();
            const t = translations[currentLang];
            
            if (text.trim() === '') {
                alert(t.empty);
                return;
            }

            const scamPatterns = {
                lottery: { score: 20, icon: '🎰', desc: 'Lottery/Prize mention' },
                won: { score: 15, icon: '🏆', desc: 'Prize winning claim' },
                free: { score: 10, icon: '🎁', desc: 'Free offer' },
                urgent: { score: 15, icon: '⚠️', desc: 'Urgency tactics' },
                'act now': { score: 20, icon: '⏰', desc: 'Pressure to act quickly' },
                'account blocked': { score: 25, icon: '🔒', desc: 'Account threat' },
                verify: { score: 12, icon: '✓', desc: 'Verification request' },
                'click link': { score: 20, icon: '🔗', desc: 'Suspicious link' },
                'limited time': { score: 15, icon: '⏱️', desc: 'Time pressure' },
                congratulations: { score: 15, icon: '🎉', desc: 'Fake congratulations' },
                otp: { score: 20, icon: '🔢', desc: 'OTP request' },
                password: { score: 18, icon: '🔑', desc: 'Password request' },
                'bank account': { score: 22, icon: '🏦', desc: 'Banking info request' },
                suspended: { score: 20, icon: '⛔', desc: 'Account suspension threat' },
                'confirm identity': { score: 18, icon: '👤', desc: 'Identity verification' },
                prize: { score: 17, icon: '🎁', desc: 'Prize claim' },
                'credit card': { score: 23, icon: '💳', desc: 'Payment info request' },
                'social security': { score: 25, icon: '🆔', desc: 'SSN request' },
                refund: { score: 16, icon: '💰', desc: 'Refund offer' },
                'tax': { score: 19, icon: '📋', desc: 'Tax-related scam' }
            };

            let score = 0;
            const detectedPatterns = [];

            for (let pattern in scamPatterns) {
                if (text.includes(pattern)) {
                    score += scamPatterns[pattern].score;
                    detectedPatterns.push(scamPatterns[pattern]);
                }
            }

            // URL detection
            if (text.match(/https?:\/\//gi)) {
                score += 15;
                detectedPatterns.push({ icon: '🔗', desc: 'Contains URL' });
            }

            // Phone number detection
            if (text.match(/\d{10,}/g)) {
                score += 10;
                detectedPatterns.push({ icon: '📞', desc: 'Contains phone number' });
            }

            // Cap score at 100
            score = Math.min(score, 100);

            displayResults(score, detectedPatterns);
        }

        function displayResults(score, patterns) {
            const t = translations[currentLang];
            const container = document.getElementById('resultContainer');
            const riskLevel = document.getElementById('riskLevel');
            const scoreValue = document.getElementById('scoreValue');
            const progressFill = document.getElementById('progressFill');
            const details = document.getElementById('details');

            container.style.display = 'block';
            scoreValue.textContent = score + '%';
            progressFill.style.width = score + '%';
            progressFill.textContent = score + '%';

            if (score >= 60) {
                riskLevel.textContent = t.high;
                riskLevel.className = 'risk-level risk-high';
                progressFill.style.background = 'linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%)';
            } else if (score >= 30) {
                riskLevel.textContent = t.medium;
                riskLevel.className = 'risk-level risk-medium';
                progressFill.style.background = 'linear-gradient(135deg, #ffa500 0%, #ff8c00 100%)';
            } else {
                riskLevel.textContent = t.low;
                riskLevel.className = 'risk-level risk-low';
                progressFill.style.background = 'linear-gradient(135deg, #51cf66 0%, #37b24d 100%)';
            }

            if (patterns.length > 0) {
                details.innerHTML = `<h3>${t.detailsTitle}</h3>`;
                patterns.forEach(pattern => {
                    details.innerHTML += `
                        <div class="detail-item">
                            <span class="warning-icon">${pattern.icon}</span>
                            <span>${pattern.desc}</span>
                        </div>
                    `;
                });
            } else {
                details.innerHTML = `<h3>${t.detailsTitle}</h3><p>No suspicious patterns detected</p>`;
            }
        }