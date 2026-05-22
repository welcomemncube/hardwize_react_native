import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SEARCH_RESULTS, AI_SUGGESTIONS } from '../data/stores';

export default function SearchScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [budget, setBudget] = useState('');
  const [showAI, setShowAI] = useState(false);

  const handleVoiceSearch = () => {
    setIsListening(!isListening);
    if (!isListening) {
      setTimeout(() => {
        setIsListening(false);
        setSearchQuery('cement 50kg');
      }, 2000);
    }
  };

  const generateAIList = () => {
    if (budget.trim()) {
      setShowAI(true);
    }
  };

  const addToList = (itemName) => {
    // Would add to global state/context
    alert(`✓ "${itemName}" added to list!`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f2f3f7" />

      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.pageTitle}>Search & Compare</Text>
          </View>

          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <View style={styles.searchInputWrapper}>
              <Ionicons name="search" size={18} color="#bbb" />
              <TextInput
                style={styles.searchInput}
                placeholder="Search cement, paint, tools..."
                placeholderTextColor="#bbb"
                value={searchQuery}
                onChangeText={setSearchQuery}
                returnKeyType="search"
              />
            </View>
            <TouchableOpacity 
              style={[styles.voiceBtn, isListening && styles.voiceBtnActive]}
              onPress={handleVoiceSearch}
            >
              <Ionicons name="mic" size={20} color="#fff" />
            </TouchableOpacity>
          </View>

          {isListening && (
            <Text style={styles.listeningText}>🎙️ Listening...</Text>
          )}

          {/* AI Section */}
          <View style={styles.aiSection}>
            <View style={styles.aiBadge}>
              <Text style={styles.aiBadgeText}>🤖 AI ASSISTANT</Text>
            </View>
            <Text style={styles.aiTitle}>Smart Shopping List</Text>
            <Text style={styles.aiSubtitle}>
              Tell me your budget and I'll build a hardware shopping list with the best prices across all stores.
            </Text>

            <View style={styles.budgetRow}>
              <TextInput
                style={styles.budgetInput}
                placeholder="Enter budget (e.g. R5000)"
                placeholderTextColor="rgba(255,255,255,0.4)"
                value={budget}
                onChangeText={setBudget}
                keyboardType="numeric"
              />
              <TouchableOpacity style={styles.budgetBtn} onPress={generateAIList}>
                <Text style={styles.budgetBtnText}>Generate</Text>
              </TouchableOpacity>
            </View>

            {showAI && (
              <View style={styles.aiSuggestion}>
                <Text style={styles.aiSuggestionTitle}>
                  📋 Suggested List for R{budget || '5,000'}
                </Text>
                {AI_SUGGESTIONS.map((item) => (
                  <View key={item.id} style={styles.aiItem}>
                    <Text style={styles.aiItemText}>{item.name}</Text>
                    <Text style={styles.aiItemPrice}>R{item.price}</Text>
                  </View>
                ))}
                <View style={styles.aiTotal}>
                  <Text style={styles.aiTotalText}>Total</Text>
                  <Text style={styles.aiTotalPrice}>R4,450</Text>
                </View>
                <TouchableOpacity style={styles.addAllBtn} onPress={() => addToList('All AI items')}>
                  <Text style={styles.addAllBtnText}>➕ Add All to List</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

          {/* Search Results */}
          <Text style={styles.sectionTitle}>Search Results</Text>
          <View style={styles.resultsSection}>
            {SEARCH_RESULTS.map((result) => (
              <View key={result.id} style={styles.resultCard}>
                <View style={styles.resultImg}>
                  <Text style={styles.resultEmoji}>{result.emoji}</Text>
                </View>
                <View style={styles.resultInfo}>
                  <Text style={styles.resultName}>{result.name}</Text>
                  <Text style={styles.resultStores}>
                    Compared across {result.storesCompared} stores
                  </Text>
                  <View style={styles.resultPrices}>
                    <Text style={styles.resultBest}>R{result.bestPrice}</Text>
                    <Text style={styles.resultWorst}>R{result.worstPrice}</Text>
                    <View style={styles.resultSaveBadge}>
                      <Text style={styles.resultSaveText}>Save R{result.savings}</Text>
                    </View>
                  </View>
                </View>
                <TouchableOpacity 
                  style={styles.resultAdd}
                  onPress={() => addToList(result.name)}
                >
                  <Ionicons name="add" size={20} color="#ff6b35" />
                </TouchableOpacity>
              </View>
            ))}
          </View>

          <View style={{ height: 30 }} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f3f7',
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 16,
  },
  pageTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1a1a2e',
    textAlign: 'center',
  },
  searchContainer: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    gap: 10,
    marginBottom: 16,
  },
  searchInputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#ffffff',
    borderRadius: 18,
    paddingHorizontal: 18,
    paddingVertical: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#1a1a2e',
    fontFamily: 'Inter',
  },
  voiceBtn: {
    width: 48,
    height: 48,
    backgroundColor: '#ff6b35',
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#ff6b35',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 5,
  },
  voiceBtnActive: {
    backgroundColor: '#e55a2b',
  },
  listeningText: {
    textAlign: 'center',
    color: '#ff6b35',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 16,
  },
  aiSection: {
    marginHorizontal: 24,
    marginBottom: 20,
    backgroundColor: '#1a1a2e',
    borderRadius: 24,
    padding: 22,
    overflow: 'hidden',
  },
  aiBadge: {
    backgroundColor: 'rgba(255,107,53,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  aiBadgeText: {
    color: '#ff6b35',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  aiTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 6,
  },
  aiSubtitle: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.6)',
    marginBottom: 16,
    lineHeight: 20,
  },
  budgetRow: {
    flexDirection: 'row',
    gap: 10,
  },
  budgetInput: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: '#fff',
    fontSize: 15,
  },
  budgetBtn: {
    backgroundColor: '#ff6b35',
    borderRadius: 14,
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  budgetBtnText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
  aiSuggestion: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 14,
    padding: 14,
    marginTop: 12,
  },
  aiSuggestionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#ff6b35',
    marginBottom: 8,
  },
  aiItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.08)',
  },
  aiItemText: {
    color: '#fff',
    fontSize: 13,
  },
  aiItemPrice: {
    color: '#ff6b35',
    fontWeight: '700',
    fontSize: 13,
  },
  aiTotal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 12,
    marginTop: 8,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
  },
  aiTotalText: {
    color: '#fff',
    fontWeight: '700',
  },
  aiTotalPrice: {
    color: '#ff6b35',
    fontWeight: '800',
    fontSize: 16,
  },
  addAllBtn: {
    backgroundColor: '#ff6b35',
    borderRadius: 14,
    paddingVertical: 12,
    marginTop: 12,
    alignItems: 'center',
  },
  addAllBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
  sectionTitle: {
    paddingHorizontal: 24,
    paddingBottom: 14,
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a2e',
  },
  resultsSection: {
    paddingHorizontal: 24,
  },
  resultCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 16,
    flexDirection: 'row',
    gap: 14,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 2,
  },
  resultImg: {
    width: 64,
    height: 64,
    backgroundColor: '#f5f5f7',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resultEmoji: {
    fontSize: 28,
  },
  resultInfo: {
    flex: 1,
  },
  resultName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1a1a2e',
    marginBottom: 4,
  },
  resultStores: {
    fontSize: 12,
    color: '#8e8e93',
    marginBottom: 8,
  },
  resultPrices: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  resultBest: {
    fontSize: 16,
    fontWeight: '800',
    color: '#ff6b35',
  },
  resultWorst: {
    fontSize: 13,
    color: '#8e8e93',
    textDecorationLine: 'line-through',
  },
  resultSaveBadge: {
    backgroundColor: '#e6f9ed',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  resultSaveText: {
    fontSize: 11,
    color: '#34c759',
    fontWeight: '700',
  },
  resultAdd: {
    width: 40,
    height: 40,
    backgroundColor: '#fff0e6',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
});