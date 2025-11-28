// src/screens/RandomFlashcardScreen.tsx

import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    SafeAreaView,
    Switch,
    Alert,
    ActivityIndicator,
} from 'react-native';
import { Flashcard } from '../types';
import { SAMPLE_CARDS } from '../data/sampleCards';
import { saveMastery, getCardMastery, MasteryLevel } from '../utils/storage';
import { smartShuffle } from '../utils/shuffle';
import Timer from '../components/Timer';

interface RandomFlashcardScreenProps {
    onBack: () => void;
}

const RandomFlashcardScreen = ({ onBack }: RandomFlashcardScreenProps) => {
    const [cards, setCards] = useState<Flashcard[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);
    const [mastery, setMastery] = useState<MasteryLevel>(0);
    const [timerEnabled, setTimerEnabled] = useState(false);
    const [timeLimit] = useState(60);
    const [timerKey, setTimerKey] = useState(0);
    const [isLoading, setIsLoading] = useState(true);

    // 初回読み込み時にカードをシャッフル
    useEffect(() => {
        const loadCards = async () => {
            const shuffled = await smartShuffle(SAMPLE_CARDS);
            setCards(shuffled);
            setIsLoading(false);
        };
        loadCards();
    }, []);

    const currentCard = cards[currentIndex];

    // 習熟度を読み込む
    useEffect(() => {
        const loadMastery = async () => {
            if (currentCard) {
                const level = await getCardMastery(currentCard.id);
                setMastery(level);
            }
        };
        loadMastery();
    }, [currentCard]);

    const handleFlip = () => {
        setIsFlipped(!isFlipped);
    };

    const handleMastery = async (level: MasteryLevel) => {
        if (currentCard) {
            await saveMastery(currentCard.id, level);
            setMastery(level);
            if (currentIndex < cards.length - 1) {
                setTimeout(() => {
                    setCurrentIndex(currentIndex + 1);
                    setIsFlipped(false);
                    setTimerKey(prev => prev + 1);
                }, 300);
            }
        }
    };

    const handleNext = () => {
        if (currentIndex < cards.length - 1) {
            setCurrentIndex(currentIndex + 1);
            setIsFlipped(false);
            setTimerKey(prev => prev + 1);
        }
    };

    const handlePrevious = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
            setIsFlipped(false);
            setTimerKey(prev => prev + 1);
        }
    };

    const handleTimeUp = () => {
        Alert.alert('時間切れ', '次の問題に進みます');
        if (currentIndex < cards.length - 1) {
            setCurrentIndex(currentIndex + 1);
            setIsFlipped(false);
            setTimerKey(prev => prev + 1);
        }
    };

    if (isLoading) {
        return (
            <SafeAreaView style={styles.container}>
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color="#4A90E2" />
                    <Text style={styles.loadingText}>問題を準備中...</Text>
                </View>
            </SafeAreaView>
        );
    }

    if (!currentCard) {
        return (
            <SafeAreaView style={styles.container}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={onBack}>
                        <Text style={styles.backButton}>← 戻る</Text>
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>ランダム出題</Text>
                </View>
                <View style={styles.emptyContainer}>
                    <Text style={styles.emptyText}>問題がありません</Text>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={onBack}>
                    <Text style={styles.backButton}>← 戻る</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>ランダム出題（苦手優先）</Text>
            </View>

            <View style={styles.progressContainer}>
                <Text style={styles.progressText}>
                    {currentIndex + 1} / {cards.length}
                </Text>
                <Text style={styles.categoryBadge}>{currentCard.category}</Text>
                <View style={styles.masteryIndicator}>
                    <Text style={styles.masteryText}>
                        {mastery === 0 ? '未習得' : mastery === 1 ? '習得中' : '習得済み ✓'}
                    </Text>
                </View>
            </View>

            {/* タイマー設定 */}
            <View style={styles.timerSettings}>
                <Text style={styles.timerLabel}>タイマー (60秒)</Text>
                <Switch
                    value={timerEnabled}
                    onValueChange={setTimerEnabled}
                    trackColor={{ false: '#CCC', true: '#4A90E2' }}
                    thumbColor={timerEnabled ? '#FFFFFF' : '#F4F4F4'}
                />
            </View>

            {/* タイマー表示 */}
            {timerEnabled && (
                <View style={styles.timerContainer}>
                    <Timer
                        key={timerKey}
                        timeLimit={timeLimit}
                        onTimeUp={handleTimeUp}
                        isActive={!isFlipped}
                    />
                </View>
            )}

            <View style={styles.cardContainer}>
                <TouchableOpacity
                    style={styles.card}
                    onPress={handleFlip}
                    activeOpacity={0.8}>
                    <View style={styles.cardContent}>
                        <Text style={styles.cardLabel}>
                            {isFlipped ? '答え' : '問題'}
                        </Text>
                        <Text style={styles.cardText}>
                            {isFlipped ? currentCard.answer : currentCard.question}
                        </Text>
                    </View>
                    <Text style={styles.tapHint}>
                        タップして{isFlipped ? '問題' : '答え'}を表示
                    </Text>
                </TouchableOpacity>
            </View>

            {/* 習熟度ボタン */}
            <View style={styles.masteryButtons}>
                <TouchableOpacity
                    style={[styles.masteryButton, styles.hardButton]}
                    onPress={() => handleMastery(0)}>
                    <Text style={styles.masteryButtonText}>苦手</Text>
                    <Text style={styles.masteryButtonEmoji}>😰</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.masteryButton, styles.mediumButton]}
                    onPress={() => handleMastery(1)}>
                    <Text style={styles.masteryButtonText}>まだ</Text>
                    <Text style={styles.masteryButtonEmoji}>🤔</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.masteryButton, styles.easyButton]}
                    onPress={() => handleMastery(2)}>
                    <Text style={styles.masteryButtonText}>覚えた</Text>
                    <Text style={styles.masteryButtonEmoji}>😊</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.navigation}>
                <TouchableOpacity
                    style={[
                        styles.navButton,
                        currentIndex === 0 && styles.navButtonDisabled,
                    ]}
                    onPress={handlePrevious}
                    disabled={currentIndex === 0}>
                    <Text style={styles.navButtonText}>← 前へ</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[
                        styles.navButton,
                        currentIndex === cards.length - 1 && styles.navButtonDisabled,
                    ]}
                    onPress={handleNext}
                    disabled={currentIndex === cards.length - 1}>
                    <Text style={styles.navButtonText}>次へ →</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5',
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        marginTop: 10,
        fontSize: 16,
        color: '#666',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        backgroundColor: '#4A90E2',
    },
    backButton: {
        fontSize: 16,
        color: '#FFFFFF',
        fontWeight: '600',
        marginRight: 15,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#FFFFFF',
        flex: 1,
    },
    progressContainer: {
        padding: 15,
        alignItems: 'center',
    },
    progressText: {
        fontSize: 16,
        color: '#666',
        fontWeight: '600',
    },
    categoryBadge: {
        marginTop: 5,
        fontSize: 14,
        color: '#4A90E2',
        fontWeight: '600',
        backgroundColor: '#E3F2FD',
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 12,
    },
    masteryIndicator: {
        marginTop: 5,
    },
    masteryText: {
        fontSize: 14,
        color: '#4A90E2',
        fontWeight: '600',
    },
    timerSettings: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 10,
    },
    timerLabel: {
        fontSize: 16,
        color: '#333',
        marginRight: 10,
        fontWeight: '600',
    },
    timerContainer: {
        alignItems: 'center',
        paddingVertical: 10,
    },
    cardContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 30,
        width: '100%',
        minHeight: 250,
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 5,
    },
    cardContent: {
        flex: 1,
        justifyContent: 'center',
    },
    cardLabel: {
        fontSize: 14,
        color: '#4A90E2',
        fontWeight: 'bold',
        marginBottom: 15,
        textAlign: 'center',
    },
    cardText: {
        fontSize: 18,
        color: '#333',
        lineHeight: 28,
        textAlign: 'center',
    },
    tapHint: {
        fontSize: 12,
        color: '#999',
        textAlign: 'center',
        marginTop: 20,
    },
    masteryButtons: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        padding: 15,
    },
    masteryButton: {
        flex: 1,
        padding: 15,
        marginHorizontal: 5,
        borderRadius: 10,
        alignItems: 'center',
    },
    hardButton: {
        backgroundColor: '#FF6B6B',
    },
    mediumButton: {
        backgroundColor: '#FFD93D',
    },
    easyButton: {
        backgroundColor: '#6BCF7F',
    },
    masteryButtonText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    masteryButtonEmoji: {
        fontSize: 20,
    },
    navigation: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 20,
    },
    navButton: {
        backgroundColor: '#4A90E2',
        paddingVertical: 12,
        paddingHorizontal: 30,
        borderRadius: 10,
    },
    navButtonDisabled: {
        backgroundColor: '#CCC',
    },
    navButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyText: {
        fontSize: 16,
        color: '#666',
    },
});

export default RandomFlashcardScreen;