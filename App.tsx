import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import ProductList from './android/app/src/components/ProductList';
import AddButton from './android/app/src/components/AddButton';
import AddProductModal from './android/app/src/components/AddProductModal';
import { Product } from './android/app/src/data/Products';
import { initialProducts } from './android/app/src/data/Products';

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [modalVisible, setModalVisible] = useState(false);

  const handleAddProduct = (newProduct: Product) => {
    setProducts([...products, newProduct]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>🛍️ Mini E-Commerce</Text>

      <ProductList products={products} />

      <AddButton onPress={() => setModalVisible(true)} />

      <AddProductModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onAdd={handleAddProduct}
        currentCount={products.length}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', paddingTop: 40 },
  header: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginBottom: 10 },
});

export default App;
