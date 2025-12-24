import React, { useCallback, useEffect, useState } from 'react';
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";

const DynamicBackground = () => {
    const [season, setSeason] = useState('winter'); // Default: Qish

    const particlesInit = useCallback(async engine => {
        await loadSlim(engine);
    }, []);

    // FASLNI AVTOMATIK ANIQLASH
    useEffect(() => {
        const month = new Date().getMonth(); // 0 = Yanvar, 11 = Dekabr

        if (month === 11 || month === 0 || month === 1) {
            setSeason('winter');
        } else if (month >= 2 && month <= 4) {
            setSeason('spring');
        } else if (month >= 5 && month <= 7) {
            setSeason('summer');
        } else {
            setSeason('autumn');
        }
    }, []);

    const getOptions = () => {
        // 1. QISH (Rasmga o'xshash Dark mavzu + Qor) ❄️
        if (season === 'winter') {
            return {
                background: { color: "#111827" }, // To'q qora/ko'k fon
                particles: {
                    number: { value: 100, density: { enable: true, value_area: 800 } },
                    color: { value: "#ffffff" },
                    shape: { 
                        type: "circle", // Qor parchalari
                    },
                    opacity: {
                        value: 0.8,
                        random: true,
                    },
                    size: {
                        value: 4,
                        random: true,
                    },
                    move: {
                        enable: true,
                        speed: 2,
                        direction: "bottom", // Pastga tushadi
                        random: false,
                        straight: false,
                        out_mode: "out",
                        bounce: false,
                    }
                }
            };
        }

        // 2. BAHOR (Yomg'ir + Yashillik) 🌧️
        if (season === 'spring') {
            return {
                background: { color: "#1a2e1a" }, // To'q yashil fon
                particles: {
                    number: { value: 200 },
                    color: { value: "#a4c2f4" }, // Suv rangi
                    shape: { type: "line" }, // Yomg'ir chizig'i
                    opacity: { value: 0.6 },
                    size: { value: { min: 0.1, max: 3 } },
                    move: {
                        enable: true,
                        speed: 20, // Tez tushadi
                        direction: "bottom",
                        straight: true
                    }
                }
            };
        }

        // 3. YOZ (IT Tarmoqlar + Yorqin) ☀️
        if (season === 'summer') {
            return {
                background: { color: "#eff6ff" }, // Juda och ko'k fon
                particles: {
                    number: { value: 80 },
                    color: { value: "#2563EB" }, // EduVision ko'k rangi
                    links: {
                        enable: true,
                        distance: 150,
                        color: "#2563EB",
                        opacity: 0.4,
                        width: 1
                    },
                    move: { enable: true, speed: 2 },
                    size: { value: 3 },
                    opacity: { value: 0.7 }
                }
            };
        }

        // 4. KUZ (Hazonlar + Shamol) 🍂
        if (season === 'autumn') {
            return {
                background: { color: "#2c1a11" }, // To'q jigarrang fon
                particles: {
                    number: { value: 60 },
                    color: { value: ["#eab308", "#f97316", "#ef4444"] }, // Sariq, olovrang, qizil
                    shape: { type: "polygon", sides: 5 }, // Barg shakli
                    size: { value: 5, random: true },
                    move: {
                        enable: true,
                        speed: 4,
                        direction: "right", // Shamol o'ngga esadi
                        random: true,
                        straight: false
                    }
                }
            };
        }
    };

    return (
        <div className="fixed top-0 left-0 w-full h-full -z-50">
            <Particles
                id="tsparticles"
                init={particlesInit}
                options={{
                    ...getOptions(),
                    fullScreen: { enable: false },
                    detectRetina: true,
                    fpsLimit: 60,
                }}
                className="w-full h-full absolute top-0 left-0"
            />
            
            {/* Qishda pastda qor uyumi bo'lishi uchun effekt (CSS gradient) */}
            {season === 'winter' && (
                <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white/10 to-transparent pointer-events-none"></div>
            )}
        </div>
    );
};

export default DynamicBackground;