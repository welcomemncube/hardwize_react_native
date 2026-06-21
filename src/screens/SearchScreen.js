import React, { useState, useEffect, useCallback } from 'react';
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
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { generateShoppingListWithAI, fetchProducts, getStorePriceComparison } from '../services/api';
import { initVoice, startListening, stopListening, removeVoiceListeners } from '../services/voice';
import ErrorView from '../components/ErrorView';
import LoadingSpinner from '../components/LoadingSpinner';
import { useShoppingList } from '../list/ShoppingListContext';
import { useTheme } from '../theme/ThemeContext';

export default function SearchScreen() {
  const { addItem } = useShoppingList();
  const { theme } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [voiceError, setVoiceError] = useState(null);
  const [budget, setBudget] = useState('');
  const [projectType, setProjectType] = useState('');
  const [aiResults, setAiResults] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState(null);
  const [productResults, setProductResults] = useState(null);
  const [searchError, setSearchError] = useState(null);
  const [searchLoading, setSearchLoading] = useState(false);
  const [priceComparisons, setPriceComparisons] = useState(null);

  // Voice search handlers
  const onVoiceResult = useCallback((text) => {
    setSearchQuery(text);
    setIsListening(false);
    // Auto-trigger search
    handleSearch(text);
  }, []);

  const onVoiceError = useCallback((error) => {
    setVoiceError(error);
    setIsListening(false);
  }, []);

  const onVoiceEnd = useCallback(() => {
    setIsListening(false);
  }, []);

  useEffect(() => {
    initVoice(onVoiceResult, onVoiceError, onVoiceEnd);
    return () => {
      removeVoiceListeners();
    };
  }, []);

  const handleVoiceSearch = async () => {
    setVoiceError(null);
    if (isListening) {
      await stopListening();
      setIsListening(false);
    } else {
      try {
        await startListening();
        setIsListening(true);
      } catch (error) {
        setVoiceError(error.message || 'Voice not available');
        Alert.alert(
          'Voice Search',
          'Speech recognition is not available on this device. Please type your search instead.',
          [{ text: 'OK' }]
        );
      }
    }
  };

  const handleSearch = async (query) => {
    const q = query || searchQuery;
    if (!q.trim()) return;

    setSearchLoading(true);
    setSearchError(null);
    setProductResults(null);

    try {
      const results = await fetchProducts(q.trim());
      setProductResults(results);
    } catch (err) {
      setSearchError(err.message || 'Search failed');
    } finally {
      setSearchLoading(false);
    }
  };

  const generateAIList = async () => {
    const budgetNum = parseFloat(budget);
    if (!budgetNum || budgetNum < 100) {
      Alert.alert('Invalid Budget', 'Please enter a valid budget amount (minimum R100)');
      return;
    }

    setAiLoading(true);
    setAiError(null);
    setAiResults(null);

    try {
      const results = await generateShoppingListWithAI(budgetNum, projectType);
      setAiResults(results);
    } catch (err) {
      setAiError(err.message || 'AI generation failed');
    } finally {
      setAiLoading(false);
    }
  };

  const handlePriceCompare = async (productName) => {
    try {
      const comparisons = await getStorePriceComparison(productName);
      setPriceComparisons(comparisons);
    } catch (err) {
      Alert.alert('Error', 'Failed to load price comparisons');
    }
  };

  const addToList = (item) => {
    const product = typeof item === 'string' ? { name: item } : item;
    addItem({ name: product.name, price: product.price || product.bestPrice || 0, store: product.store || product.bestStore || 'Matland Hardware', storeColor: product.storeColor || '#2E7D32' });
    Alert.alert('Added', `"${product.name}" is in your shopping list.`);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={theme.statusBarStyle} backgroundColor={theme.headerBg} />

      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={[styles.header, { backgroundColor: theme.headerBg }]}>
            <View>
              <Text style={styles.pageTitle}>
                Hardware<Text style={styles.titleAccent}>Wize</Text>
              </Text>
              <Text style={styles.headerSub}>Search & Compare Prices</Text>
            </View>
          </View>

          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <View style={[styles.searchInputWrapper, { backgroundColor: theme.card }]}>
              <Ionicons name="search" size={18} color="#bbb" />
              <TextInput
                style={[styles.searchInput, { color: theme.text }]}
                placeholder="Search cement, paint, tools..."
                placeholderTextColor="#bbb"
                value={searchQuery}
                onChangeText={setSearchQuery}
                returnKeyType="search"
                onSubmitEditing={() => handleSearch()}
              />
              {searchQuery.length > 0 && (
                <TouchableOpacity onPress={() => { setSearchQuery(''); setProductResults(null); }}>
                  <Ionicons name="close-circle" size={18} color="#bbb" />
                </TouchableOpacity>
              )}
            </View>
            <TouchableOpacity 
              style={[styles.voiceBtn, isListening && styles.voiceBtnActive]}
              onPress={handleVoiceSearch}
            >
              <Ionicons name={isListening ? "mic" : "mic-outline"} size={20} color="#fff" />
            </TouchableOpacity>
          </View>

          {isListening && (
            <View style={styles.listeningBanner}>
              <Ionicons name="radio" size={16} color="#ff6b35" />
              <Text style={styles.listeningText}>Listening... speak now</Text>
            </View>
          )}

          {voiceError && (
            <View style={styles.errorBanner}>
              <Ionicons name="alert-circle" size={16} color="#ff3b30" />
              <Text style={styles.errorBannerText}>{voiceError}</Text>
              <TouchableOpacity onPress={() => setVoiceError(null)}>
                <Ionicons name="close" size={16} color="#ff3b30" />
              </TouchableOpacity>
            </View>
          )}

          {/* AI Section */}
          <View style={[styles.aiSection, { backgroundColor: theme.aiSectionBg }]}> 
            <View style={styles.aiBadge}>
              <Text style={styles.aiBadgeText}>🤖 AI ASSISTANT</Text>
            </View>
            <Text style={styles.aiTitle}>Smart Shopping List</Text>
            <Text style={styles.aiSubtitle}>
              Tell me your budget and I'll use Groq AI to build a custom shopping list with the best prices.
            </Text>

            <View style={styles.budgetRow}>
              <View style={{ flex: 1, gap: 8 }}>
                <TextInput
                  style={styles.budgetInput}
                  placeholder="Budget (e.g. R5000)"
                  placeholderTextColor="rgba(255,255,255,0.4)"
                  value={budget}
                  onChangeText={setBudget}
                  keyboardType="numeric"
                />
                <TextInput
                  style={styles.budgetInput}
                  placeholder="Project type (e.g. kitchen)"
                  placeholderTextColor="rgba(255,255,255,0.4)"
                  value={projectType}
                  onChangeText={setProjectType}
                />
              </View>
              <TouchableOpacity 
                style={[styles.budgetBtn, aiLoading && { opacity: 0.6 }]} 
                onPress={generateAIList}
                disabled={aiLoading}
              >
                {aiLoading ? (
                  <Ionicons name="hourglass" size={20} color="#fff" />
                ) : (
                  <Text style={styles.budgetBtnText}>Generate</Text>
                )}
              </TouchableOpacity>
            </View>

            {/* AI Loading State */}
            {aiLoading && (
              <View style={styles.aiLoadingContainer}>
                <LoadingSpinner message="Groq AI is generating your list..." size="small" color="#ff6b35" />
              </View>
            )}

            {/* AI Error State */}
            {aiError && (
              <View style={styles.aiErrorContainer}>
                <Ionicons name="cloud-offline-outline" size={24} color="#ff6b35" />
                <Text style={styles.aiErrorText}>{aiError}</Text>
                <TouchableOpacity onPress={generateAIList}>
                  <Text style={styles.aiRetryText}>Tap to retry</Text>
                </TouchableOpacity>
              </View>
            )}

            {/* AI Results */}
            {aiResults && Array.isArray(aiResults) && (
              <View style={styles.aiSuggestion}>
                <Text style={styles.aiSuggestionTitle}>
                  📋 AI-Generated List | Budget: R{budget}
                </Text>
                {aiResults.map((item, index) => (
                  <View key={index} style={styles.aiItem}>
                    <Text style={styles.aiItemText}>{item.name}</Text>
                    <Text style={styles.aiItemPrice}>R{item.price}</Text>
                  </View>
                ))}
                <View style={styles.aiTotal}>
                  <Text style={styles.aiTotalText}>Estimated Total</Text>
                  <Text style={styles.aiTotalPrice}>
                    R{aiResults.reduce((sum, item) => sum + (parseFloat(item.price) || 0), 0)}
                  </Text>
                </View>
                <TouchableOpacity 
                  style={styles.addAllBtn} 
                  onPress={() => {
                    aiResults.forEach((item) => addToList({ ...item, store: 'AI estimate' }));
                    setAiResults(null);
                    setBudget('');
                    setProjectType('');
                  }}
                >
                  <Text style={styles.addAllBtnText}>➕ Add All to List</Text>
                </TouchableOpacity>
              </View>
            )}

            {/* Groq AI Status */}
            <View style={styles.groqStatus}>
              <Ionicons name="checkmark-circle" size={14} color="#34c759" />
              <Text style={styles.groqStatusText}>Groq AI is connected and ready</Text>
            </View>
          </View>

          {/* Search Results */}
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Search Results</Text>

          {searchLoading ? (
            <LoadingSpinner message="Searching products..." />
          ) : searchError ? (
            <ErrorView 
              message="Search Failed" 
              details={searchError}
              onRetry={() => handleSearch()}
            />
          ) : productResults ? (
            <>
              {/* Matland Hardware Results */}
              {productResults.matlandResults?.length > 0 && (
                <View style={styles.resultsSection}>
                  <View style={styles.storeLabel}>
                    <View style={styles.storeDot} />
                    <Text style={styles.storeLabelText}>Matland Hardware</Text>
                  </View>
                  {productResults.matlandResults.map((item) => (
                    <View key={item.id} style={styles.resultCard}>
                      <View style={styles.resultImg}>
                        <Text style={styles.resultEmoji}>{item.emoji}</Text>
                      </View>
                      <View style={styles.resultInfo}>
                        <Text style={styles.resultName}>{item.name}</Text>
                        <Text style={styles.resultStore}>Matland Hardware</Text>
                        <View style={styles.resultPrices}>
                          <Text style={styles.resultBest}>R{item.price}</Text>
                          {!item.inStock && (
                            <View style={styles.outOfStockBadge}>
                              <Text style={styles.outOfStockText}>Out of Stock</Text>
                            </View>
                          )}
                          {item.inStock && (
                            <View style={styles.inStockBadge}>
                              <Text style={styles.inStockText}>In Stock</Text>
                            </View>
                          )}
                        </View>
                      </View>
                      <TouchableOpacity 
                        style={styles.resultAdd}
                        onPress={() => addToList(item)}
                      >
                        <Ionicons name="add" size={20} color="#ff6b35" />
                      </TouchableOpacity>
                      <TouchableOpacity 
                        style={styles.compareBtn}
                        onPress={() => handlePriceCompare(item.name)}
                      >
                        <Ionicons name="stats-chart" size={16} color="#007aff" />
                      </TouchableOpacity>
                    </View>
                  ))}
                </View>
              )}

              {/* Main Results */}
              {productResults.mainResults?.length > 0 && (
                <View style={styles.resultsSection}>
                  <View style={styles.storeLabel}>
                    <View style={[styles.storeDot, { backgroundColor: '#ff6b35' }]} />
                    <Text style={styles.storeLabelText}>Price Comparison</Text>
                  </View>
                  {productResults.mainResults.map((result) => (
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
                        <Text style={styles.bestStoreText}>Best at: {result.bestStore}</Text>
                      </View>
                      <TouchableOpacity 
                        style={styles.resultAdd}
                        onPress={() => addToList(result)}
                      >
                        <Ionicons name="add" size={20} color="#ff6b35" />
                      </TouchableOpacity>
                    </View>
                  ))}
                </View>
              )}

              {productResults.matlandResults?.length === 0 && productResults.mainResults?.length === 0 && (
                <View style={styles.noResults}>
                  <Ionicons name="search-outline" size={40} color="#ccc" />
                  <Text style={styles.noResultsText}>No products found for "{searchQuery}"</Text>
                </View>
              )}
            </>
          ) : (
            <View style={styles.emptyState}>
              <Ionicons name="search-outline" size={48} color="#ddd" />
              <Text style={styles.emptyTitle}>Search Products</Text>
              <Text style={styles.emptySubtitle}>
                Search across Matland Hardware and other stores to find the best prices
              </Text>
            </View>
          )}

          {/* Price Comparison Modal Inline */}
          {priceComparisons && (
            <View style={styles.comparisonSection}>
              <View style={styles.comparisonHeader}>
                <Text style={styles.comparisonTitle}>Price Comparison</Text>
                <TouchableOpacity onPress={() => setPriceComparisons(null)}>
                  <Ionicons name="close" size={20} color="#8e8e93" />
                </TouchableOpacity>
              </View>
              {priceComparisons.map((comp, index) => (
                <View key={index} style={styles.comparisonRow}>
                  <View style={[styles.comparisonDot, { backgroundColor: comp.storeColor }]} />
                  <Text style={styles.comparisonStore}>{comp.store}</Text>
                  <Text style={styles.comparisonPrice}>{comp.price === null ? 'Price unavailable' : `R${comp.price.toFixed(2)}`}</Text>
                  {comp.inStock ? (
                    <Text style={styles.inStockText}>✓</Text>
                  ) : (
                    <Text style={styles.outOfStockText}>✗</Text>
                  )}
                </View>
              ))}
            </View>
          )}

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
    paddingBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1a1a2e',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  pageTitle: {
    fontSize: 26,
    fontWeight: '900',
    color: '#ffffff',
    letterSpacing: -0.5,
  },
  titleAccent: {
    color: '#ff6b35',
  },
  headerSub: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.6)',
    fontWeight: '500',
    marginTop: 2,
  },
  searchContainer: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    gap: 10,
    marginTop: 20,
    marginBottom: 8,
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
  listeningBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 8,
    marginHorizontal: 24,
    marginBottom: 8,
    backgroundColor: '#fff0e6',
    borderRadius: 12,
  },
  listeningText: {
    color: '#ff6b35',
    fontSize: 13,
    fontWeight: '600',
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 8,
    marginHorizontal: 24,
    marginBottom: 8,
    backgroundColor: '#ffe6eb',
    borderRadius: 12,
    paddingHorizontal: 16,
  },
  errorBannerText: {
    color: '#ff3b30',
    fontSize: 13,
    fontWeight: '500',
    flex: 1,
  },
  aiSection: {
    marginHorizontal: 24,
    marginBottom: 20,
    marginTop: 12,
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
    alignItems: 'flex-start',
  },
  budgetInput: {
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
    paddingVertical: 14,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 80,
  },
  budgetBtnText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
  aiLoadingContainer: {
    padding: 16,
  },
  aiErrorContainer: {
    alignItems: 'center',
    padding: 16,
    gap: 8,
  },
  aiErrorText: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 13,
    textAlign: 'center',
  },
  aiRetryText: {
    color: '#ff6b35',
    fontSize: 13,
    fontWeight: '700',
  },
  groqStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 12,
  },
  groqStatusText: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 11,
    fontWeight: '500',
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
    flex: 1,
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
  storeLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  storeDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#2E7D32',
  },
  storeLabelText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#555',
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
    marginBottom: 2,
  },
  resultStore: {
    fontSize: 11,
    color: '#2E7D32',
    fontWeight: '600',
    marginBottom: 6,
  },
  resultStores: {
    fontSize: 12,
    color: '#8e8e93',
    marginBottom: 6,
  },
  resultPrices: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    flexWrap: 'wrap',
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
  bestStoreText: {
    fontSize: 11,
    color: '#007aff',
    fontWeight: '600',
    marginTop: 4,
  },
  outOfStockBadge: {
    backgroundColor: '#ffe6eb',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  outOfStockText: {
    fontSize: 11,
    color: '#ff3b30',
    fontWeight: '700',
  },
  inStockBadge: {
    backgroundColor: '#e6f9ed',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  inStockText: {
    fontSize: 11,
    color: '#34c759',
    fontWeight: '700',
  },
  resultAdd: {
    width: 36,
    height: 36,
    backgroundColor: '#fff0e6',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  compareBtn: {
    width: 36,
    height: 36,
    backgroundColor: '#e6f0ff',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  noResults: {
    alignItems: 'center',
    padding: 40,
    gap: 12,
  },
  noResultsText: {
    fontSize: 15,
    color: '#8e8e93',
    fontWeight: '500',
  },
  emptyState: {
    alignItems: 'center',
    padding: 40,
    gap: 12,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1a1a2e',
  },
  emptySubtitle: {
    fontSize: 13,
    color: '#8e8e93',
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 20,
  },
  comparisonSection: {
    marginHorizontal: 24,
    marginTop: 8,
    marginBottom: 16,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 2,
  },
  comparisonHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  comparisonTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1a1a2e',
  },
  comparisonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f7',
  },
  comparisonDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  comparisonStore: {
    flex: 1,
    fontSize: 13,
    color: '#555',
  },
  comparisonPrice: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1a1a2e',
  },
});
