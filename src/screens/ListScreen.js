import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SHOPPING_LIST } from '../data/stores';

export default function ListScreen() {
  const [listData, setListData] = useState(SHOPPING_LIST);

  const toggleCheck = (storeIndex, itemIndex) => {
    const newList = [...listData];
    newList[storeIndex].items[itemIndex].checked = !newList[storeIndex].items[itemIndex].checked;
    setListData(newList);
  };

  const removeItem = (storeIndex, itemIndex) => {
    const newList = [...listData];
    newList[storeIndex].items.splice(itemIndex, 1);
    if (newList[storeIndex].items.length === 0) {
      newList.splice(storeIndex, 1);
    }
    setListData(newList);
  };

  const grandTotal = listData.reduce((sum, store) => sum + store.total, 0);
  const itemCount = listData.reduce((sum, store) => sum + store.items.length, 0);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a2e" />

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.pageTitle}>
            Hardware<Text style={styles.titleAccent}>Wize</Text>
          </Text>
          <Text style={styles.headerSub}>My Shopping List</Text>
        </View>
        <View style={styles.listCount}>
          <Text style={styles.listCountText}>{itemCount} items</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {listData.map((store, storeIndex) => (
          <View key={store.storeId} style={styles.storeGroup}>
            {/* Store Header */}
            <View style={styles.storeGroupHeader}>
              <View style={[styles.storeGroupIcon, { backgroundColor: store.storeColor }]}>
                <Text style={styles.storeGroupIconText}>{store.storeName[0]}</Text>
              </View>
              <Text style={styles.storeGroupName}>{store.storeName}</Text>
              <Text style={styles.storeGroupTotal}>R{store.total}</Text>
            </View>

            {/* Items */}
            {store.items.map((item, itemIndex) => (
              <View key={item.id} style={styles.listItem}>
                <TouchableOpacity 
                  style={[styles.listItemCheck, item.checked && styles.listItemCheckChecked]}
                  onPress={() => toggleCheck(storeIndex, itemIndex)}
                >
                  {item.checked && <Text style={styles.checkMark}>✓</Text>}
                </TouchableOpacity>
                <View style={styles.listItemInfo}>
                  <Text style={[styles.listItemName, item.checked && styles.listItemNameChecked]}>
                    {item.name}
                  </Text>
                  <Text style={styles.listItemQty}>
                    Qty: {item.qty} | R{item.unitPrice} each
                  </Text>
                </View>
                <Text style={styles.listItemPrice}>R{item.total}</Text>
                <TouchableOpacity 
                  style={styles.listItemDelete}
                  onPress={() => removeItem(storeIndex, itemIndex)}
                >
                  <Ionicons name="trash-outline" size={16} color="#ff3b30" />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        ))}

        {/* Grand Total */}
        <View style={styles.grandTotal}>
          <View>
            <Text style={styles.grandTotalLabel}>Grand Total</Text>
            <Text style={styles.grandTotalSub}>Best prices across {listData.length} stores</Text>
          </View>
          <Text style={styles.grandTotalAmount}>R{grandTotal}</Text>
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>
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
  listCount: {
    backgroundColor: '#fff0e6',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
  },
  listCountText: {
    color: '#ff6b35',
    fontSize: 13,
    fontWeight: '700',
  },
  storeGroup: {
    marginHorizontal: 24,
    marginTop: 20,
    marginBottom: 16,
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 2,
  },
  storeGroupHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 14,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f2f3f7',
  },
  storeGroupIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  storeGroupIconText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
  storeGroupName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1a1a2e',
    flex: 1,
  },
  storeGroupTotal: {
    fontSize: 16,
    fontWeight: '800',
    color: '#ff6b35',
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f7',
  },
  listItemCheck: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: '#ddd',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  listItemCheckChecked: {
    backgroundColor: '#34c759',
    borderColor: '#34c759',
  },
  checkMark: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
  listItemInfo: {
    flex: 1,
  },
  listItemName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a1a2e',
    marginBottom: 2,
  },
  listItemNameChecked: {
    textDecorationLine: 'line-through',
    color: '#8e8e93',
  },
  listItemQty: {
    fontSize: 12,
    color: '#8e8e93',
  },
  listItemPrice: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1a1a2e',
  },
  listItemDelete: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  grandTotal: {
    marginHorizontal: 24,
    marginTop: 4,
    marginBottom: 20,
    backgroundColor: '#ff6b35',
    borderRadius: 24,
    padding: 22,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  grandTotalLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
    opacity: 0.9,
  },
  grandTotalSub: {
    fontSize: 12,
    color: '#fff',
    opacity: 0.8,
    marginTop: 2,
  },
  grandTotalAmount: {
    fontSize: 28,
    fontWeight: '800',
    color: '#fff',
  },
});