// src/screens/HomeScreen.tsx

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { CATEGORIES, PRICING } from '../data/categories';
import { Category } from '../types';

interface HomeScreenProps {
  onSelectCategory: (category: Category) => void;
  onRandomMode: () => void;
}

const HomeScreen = ({ onSelectCategory, onRandomMode }: HomeScreenProps) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>統計検定準一級</Text>
        <Text style={styles.subtitle}>フラッシュカード</Text>
      </View>

      {/* ランダム出題ボタン */}
      <View style={styles.randomButtonContainer}>
        <TouchableOpacity
          style={styles.randomButton}
          onPress={onRandomMode}>
          <Text style={styles.randomButtonIcon}>🎲</Text>
          <Text style={styles.randomButtonText}>ランダム出題（苦手優先）</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollViewContent}>
        {CATEGORIES.map((category, index) => {
          const paidCount = category.totalCount - category.freeCount;
          return (
            <TouchableOpacity
              key={index}
              style={[styles.categoryCard, { borderLeftColor: category.color }]}
              onPress={() => onSelectCategory(category.name)}>
              <View style={styles.categoryHeader}>
                <Text style={styles.categoryIcon}>{category.icon}</Text>
                <Text style={styles.categoryName}>{category.name}</Text>
              </View>
              <View style={styles.categoryInfo}>
                <Text style={styles.categoryCount}>
                  無料: {category.freeCount}問 / 追加: {paidCount}問
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.upgradeButton}>
          <Text style={styles.upgradeButtonText}>
            {PRICING.buttonText} {PRICING.priceText}
          </Text>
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
  header: {
    padding: 20,
    backgroundColor: '#4A90E2',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    marginTop: 5,
  },
  randomButtonContainer: {
    padding: 15,
    paddingBottom: 0,
  },
  randomButton: {
    backgroundColor: '#9C27B0',
    padding: 18,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  randomButtonIcon: {
    fontSize: 24,
    marginRight: 10,
  },
  randomButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  scrollView: {
    flex: 1,
    padding: 15,
    paddingBottom: 0,
  },
  scrollViewContent: {
    paddingBottom: 20,
  },
  categoryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    borderLeftWidth: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  categoryIcon: {
    fontSize: 30,
    marginRight: 10,
  },
  categoryName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    flex: 1,
  },
  categoryInfo: {
    marginTop: 5,
  },
  categoryCount: {
    fontSize: 14,
    color: '#666',
  },
  footer: {
    padding: 15,
    paddingTop: 10,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  upgradeButton: {
    backgroundColor: '#FF6B6B',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  upgradeButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default HomeScreen;