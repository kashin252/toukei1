// src/data/categories.ts

import { CategoryInfo } from '../types';

// 価格設定（ここで一括管理）
export const PRICING = {
  price: 500,
  priceText: '¥500',
  buttonText: '追加問題を購入',
};

export const CATEGORIES: CategoryInfo[] = [
  {
    name: '確率の基礎',
    icon: '🎲',
    freeCount: 6,
    totalCount: 24,
    color: '#FF6B6B'
  },
  {
    name: '確率分布',
    icon: '📊',
    freeCount: 7,
    totalCount: 27,
    color: '#4ECDC4'
  },
  {
    name: '標本分布・極限定理',
    icon: '📈',
    freeCount: 6,
    totalCount: 24,
    color: '#45B7D1'
  },
  {
    name: '推定',
    icon: '🎯',
    freeCount: 7,
    totalCount: 27,
    color: '#96CEB4'
  },
  {
    name: '検定',
    icon: '🔍',
    freeCount: 7,
    totalCount: 27,
    color: '#FFEAA7'
  },
  {
    name: '回帰分析',
    icon: '📉',
    freeCount: 6,
    totalCount: 24,
    color: '#DFE6E9'
  },
  {
    name: '多変量解析',
    icon: '🔢',
    freeCount: 6,
    totalCount: 24,
    color: '#A29BFE'
  },
  {
    name: '時系列分析・その他',
    icon: '⏱️',
    freeCount: 5,
    totalCount: 23,
    color: '#FD79A8'
  }
];