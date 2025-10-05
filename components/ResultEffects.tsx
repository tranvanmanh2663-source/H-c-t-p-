import React, { useEffect, useState, useMemo } from 'react';

interface Particle {
    id: number;
    style: React.CSSProperties;
}

interface ResultEffectsProps {
    scorePercentage: number;
}

const PARTICLE_COUNT = 80;
const RAIN_COUNT = 100;

const ResultEffects: React.FC<ResultEffectsProps> = ({ scorePercentage }) => {
    const [particles, setParticles] = useState<Particle[]>([]);

    const effectType = useMemo(() => {
        if (scorePercentage >= 70) return 'confetti';
        if (scorePercentage < 60) return 'rain';
        return null;
    }, [scorePercentage]);

    useEffect(() => {
        if (!effectType) return;

        const newParticles: Particle[] = [];
        if (effectType === 'confetti') {
            const colors = ['#f44336', '#e91e63', '#9c27b0', '#673ab7', '#3f51b5', '#2196f3', '#03a9f4', '#00bcd4', '#009688', '#4caf50', '#8bc34a', '#cddc39', '#ffeb3b', '#ffc107', '#ff9800', '#ff5722'];
            for (let i = 0; i < PARTICLE_COUNT; i++) {
                newParticles.push({
                    id: i,
                    style: {
                        left: `${Math.random() * 100}%`,
                        backgroundColor: colors[Math.floor(Math.random() * colors.length)],
                        animationDelay: `${Math.random() * 2}s`,
                        animationDuration: `${2 + Math.random() * 2}s`,
                        transform: `scale(${0.5 + Math.random()})`,
                        width: `${8 + Math.random() * 8}px`,
                        height: `${8 + Math.random() * 8}px`,
                        borderRadius: `${Math.random() > 0.5 ? '50%' : '0'}`,
                    }
                });
            }
        } else if (effectType === 'rain') {
             for (let i = 0; i < RAIN_COUNT; i++) {
                newParticles.push({
                    id: i,
                    style: {
                        left: `${Math.random() * 100}%`,
                        animationDelay: `${Math.random() * 1.5}s`,
                        animationDuration: `${0.5 + Math.random() * 1}s`,
                    }
                });
            }
        }
        
        setParticles(newParticles);
    }, [effectType]);
    
    if (!effectType) return null;

    return (
        <div className="effect-container" aria-hidden="true">
            {particles.map(p => (
                <div key={p.id} className={effectType === 'confetti' ? 'confetti' : 'rain-drop'} style={p.style} />
            ))}
        </div>
    );
};

export default ResultEffects;
