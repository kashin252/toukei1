// src/utils/storage.ts

import AsyncStorage from '@react-native-async-storage/async-storage';

export type MasteryLevel = 0 | 1 | 2; // 0:未習得, 1:習得中, 2:習得済

const MASTERY_KEY = '@flashcard_mastery';

export interface CardMastery {
    cardId: number;
    level: MasteryLevel;
    lastStudied: string;
}

// すべての習熟度データを取得
export const getMasteryData = async (): Promise<Record<number, CardMastery>> => {
    try {
        const data = await AsyncStorage.getItem(MASTERY_KEY);
        return data ? JSON.parse(data) : {};
    } catch (error) {
        console.error('習熟度データの取得に失敗:', error);
        return {};
    }
};

// 習熟度を保存
export const saveMastery = async (
    cardId: number,
    level: MasteryLevel
): Promise<void> => {
    try {
        const data = await getMasteryData();
        data[cardId] = {
            cardId,
            level,
            lastStudied: new Date().toISOString(),
        };
        await AsyncStorage.setItem(MASTERY_KEY, JSON.stringify(data));
    } catch (error) {
        console.error('習熟度の保存に失敗:', error);
    }
};

// カード1枚の習熟度を取得
export const getCardMastery = async (
    cardId: number
): Promise<MasteryLevel> => {
    const data = await getMasteryData();
    return data[cardId]?.level ?? 0;
};