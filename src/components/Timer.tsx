// src/components/Timer.tsx

import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface TimerProps {
    timeLimit: number; // 秒数
    onTimeUp: () => void;
    isActive: boolean;
}

const Timer = ({ timeLimit, onTimeUp, isActive }: TimerProps) => {
    const [timeLeft, setTimeLeft] = useState(timeLimit);

    useEffect(() => {
        setTimeLeft(timeLimit);
    }, [timeLimit]);

    useEffect(() => {
        if (!isActive) return;

        if (timeLeft <= 0) {
            onTimeUp();
            return;
        }

        const timer = setInterval(() => {
            setTimeLeft(prev => prev - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [timeLeft, isActive, onTimeUp]);

    const getColor = () => {
        const percentage = (timeLeft / timeLimit) * 100;
        if (percentage > 50) return '#6BCF7F';
        if (percentage > 25) return '#FFD93D';
        return '#FF6B6B';
    };

    return (
        <View style={styles.container}>
            <View style={[styles.timerCircle, { borderColor: getColor() }]}>
                <Text style={[styles.timerText, { color: getColor() }]}>
                    {timeLeft}秒
                </Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    timerCircle: {
        width: 80,
        height: 80,
        borderRadius: 40,
        borderWidth: 4,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FFFFFF',
    },
    timerText: {
        fontSize: 20,
        fontWeight: 'bold',
    },
});

export default Timer;