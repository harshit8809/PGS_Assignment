import { ActivityIndicator, FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import { fetchProducts } from '../services/apis'
import ProductCard from '../components/ProductCard'
import SearchBar from '../components/SearchBar'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

const HomeScreen = () => {

  const [products, setProducts] = useState<any>([])
  const [filteredData, setFilteredData] = useState<any>([])
  const [loading, setLoading] = useState(false)
  const [search, setSearch] = useState<any>('')
  const [refreshing, setRefreshing] = useState(false);

  const { bottom } = useSafeAreaInsets()

  useEffect(() => {
    getProducts()
  }, [])

  const getProducts = async () => {
    setLoading(true)
    try {
      const response = await fetchProducts()
      setProducts(response.data.products)
      setFilteredData(response.data.products)

    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  const onRefresh = async () => {
    setRefreshing(true)
    try {
      await getProducts(); // Your API call
    } catch (error) {
      console.log(error);
    } finally {
      setRefreshing(false);
    }
  }

  const handleSearch = (text: string) => {
    setSearch(text);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!search.trim()) {
        setFilteredData(products);
        return;
      }

      const filtered = products.filter((item: any) =>
        item.title.toLowerCase().includes(search.toLowerCase())
      );

      setFilteredData(filtered);
    }, 500); // 500ms debounce

    return () => clearTimeout(timer);
  }, [search, products]);

  const renderItem = useCallback(
    ({ item }: { item: any }) => {
      return (
        <ProductCard product={item} />
      )
    }, [])

  return (
    <View style={styles.container}>
      <SearchBar
        search={search}
        onChangeText={handleSearch}
      />
      <FlatList
        data={filteredData}
        keyExtractor={(item: any) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.contentContainer, { paddingBottom: bottom + 60 }]}
        numColumns={2}
        renderItem={renderItem}
        ListEmptyComponent={loading ? <ActivityIndicator size="large" color="white" /> : <Text>No data found</Text>}
        refreshing={refreshing}
        onRefresh={onRefresh}

      />
    </View>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 5,
    backgroundColor: "lightblue"
  },
  contentContainer: {
    gap: 10,
    // alignItems: "center",
  }
})