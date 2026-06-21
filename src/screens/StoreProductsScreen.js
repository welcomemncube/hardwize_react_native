import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Linking, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const API = process.env.EXPO_PUBLIC_API_URL || 'http://192.168.0.247:3001';

export default function StoreProductsScreen({ route }) {
  const { store } = route.params;
  const [query, setQuery] = useState('building materials');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const load = async (term = query) => {
    setLoading(true); setError('');
    try { const response = await fetch(`${API}/v1/store-products?store=${encodeURIComponent(store.name)}&query=${encodeURIComponent(term)}`); const data = await response.json(); if (!response.ok) throw new Error(data.error); setProducts(data.products || []); }
    catch (e) { setError(e.message || 'Could not load products. Make sure the local API server is running.'); }
    finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);
  return <View style={styles.page}><View style={[styles.banner, { backgroundColor: store.color }]}><Text style={styles.bannerTitle}>{store.fullName || store.name}</Text><Text style={styles.bannerText}>Live South African catalogue search</Text></View><View style={styles.search}><TextInput value={query} onChangeText={setQuery} onSubmitEditing={() => load()} placeholder="Search this store" style={styles.input}/><TouchableOpacity onPress={() => load()}><Text style={styles.button}>Search</Text></TouchableOpacity></View>{loading ? <ActivityIndicator size="large" color={store.color} style={styles.loader}/> : error ? <Text style={styles.error}>{error}</Text> : <FlatList data={products} keyExtractor={(item, index) => item.url || String(index)} contentContainerStyle={styles.list} ListEmptyComponent={<Text style={styles.empty}>No products found for this search.</Text>} renderItem={({ item }) => <TouchableOpacity style={styles.card} onPress={() => item.url && Linking.openURL(item.url)}><View style={styles.details}><Text style={styles.name}>{item.title}</Text><Text style={styles.link}>View on {store.name}</Text></View><Text style={styles.price}>{item.price === null ? 'See store' : `R${item.price.toFixed(2)}`}</Text></TouchableOpacity>}/>}</View>;
}
const styles = StyleSheet.create({ page:{flex:1,backgroundColor:'#f2f3f7'},banner:{padding:22},bannerTitle:{color:'#fff',fontSize:22,fontWeight:'800'},bannerText:{color:'#fff',opacity:.8,marginTop:4},search:{margin:16,backgroundColor:'#fff',borderRadius:14,padding:10,flexDirection:'row',alignItems:'center'},input:{flex:1,padding:8},button:{color:'#ff6b35',fontWeight:'800',padding:8},loader:{marginTop:40},error:{margin:20,textAlign:'center',color:'#d33'},list:{padding:16,paddingTop:0},card:{backgroundColor:'#fff',borderRadius:14,padding:15,marginBottom:10,flexDirection:'row',alignItems:'center'},details:{flex:1,paddingRight:12},name:{fontWeight:'700',color:'#1a1a2e'},link:{fontSize:12,color:'#007aff',marginTop:5},price:{fontWeight:'800',color:'#ff6b35'},empty:{textAlign:'center',color:'#777',marginTop:28} });
