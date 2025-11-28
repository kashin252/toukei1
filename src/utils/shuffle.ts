// src/utils/shuffle.ts

import { Flashcard } from '../types';
import { getMasteryData, MasteryLevel } from './storage';

// 配列をシャッフル（Fisher-Yates アルゴリズム）
export const shuffleArray = <T>(array: T[]): T[] => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
};

// 習熟度に基づいて問題を優先順位付け
export const prioritizeByMastery = async (
    cards: Flashcard[]
): Promise<Flashcard[]> => {
    const masteryData = await getMasteryData();

    // カードに習熟度情報を付与
    const cardsWithMastery = cards.map(card => ({
        card,
        mastery: masteryData[card.id]?.level ?? 0,
    }));

    // 習熟度でソート（苦手な問題を優先）
    const sorted = cardsWithMastery.sort((a, b) => a.mastery - b.mastery);

    return sorted.map(item => item.card);
};

// ランダムかつ苦手優先のミックス
export const smartShuffle = async (
    cards: Flashcard[]
): Promise<Flashcard[]> => {
    const masteryData = await getMasteryData();

    // 習熟度別にグループ化
    const hard: Flashcard[] = [];
    const medium: Flashcard[] = [];
    const easy: Flashcard[] = [];

    cards.forEach(card => {
        const mastery = masteryData[card.id]?.level ?? 0;
        if (mastery === 0) hard.push(card);
        else if (mastery === 1) medium.push(card);
        else easy.push(card);
    });

    // 各グループをシャッフル
    const shuffledHard = shuffleArray(hard);
    const shuffledMedium = shuffleArray(medium);
    const shuffledEasy = shuffleArray(easy);

    // 苦手→まだ→覚えた の順で結合
    return [...shuffledHard, ...shuffledMedium, ...shuffledEasy];
};