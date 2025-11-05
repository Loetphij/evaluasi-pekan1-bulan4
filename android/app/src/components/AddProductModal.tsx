import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';
import { Product } from '../data/Products';

interface AddProductModalProps {
  visible: boolean;
  onClose: () => void;
  onAdd: (product: Product) => void;
  currentCount: number;
}

const AddProductModal: React.FC<AddProductModalProps> = ({
  visible,
  onClose,
  onAdd,
  currentCount,
}) => {
  const [form, setForm] = useState({
    name: '',
    price: '',
    image: '',
    description: '',
  });

  const handleSubmit = () => {
    if (!form.name.trim()) return Alert.alert('Nama produk wajib diisi!');
    if (!form.price || isNaN(Number(form.price)))
      return Alert.alert('Harga harus berupa angka!');
    if (!/^https?:\/\/.+\.(jpg|jpeg|png|webp|avif|gif|svg)$/.test(form.image))
      return Alert.alert('URL gambar tidak valid!');

    const newProduct: Product = {
      id: (currentCount + 1).toString(),
      name: form.name,
      price: parseInt(form.price),
      image: form.image,
      description: form.description || 'Tidak ada deskripsi.',
    };

    onAdd(newProduct);
    setForm({ name: '', price: '', image: '', description: '' });
    onClose();
    Alert.alert('Produk berhasil ditambahkan!');
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <ScrollView contentContainerStyle={styles.modalContent}>
          <Text style={styles.title}>Tambah Produk Baru</Text>

          <TextInput
            style={styles.input}
            placeholder="Nama Produk"
            placeholderTextColor='#222'
            value={form.name}
            onChangeText={(text) => setForm({ ...form, name: text })}
          />
          <TextInput
            style={styles.input}
            placeholder="Harga (angka)"
            placeholderTextColor='#222'
            keyboardType="numeric"
            value={form.price}
            onChangeText={(text) => setForm({ ...form, price: text })}
          />
          <TextInput
            style={styles.input}
            placeholder="URL Gambar"
            placeholderTextColor='#222'
            value={form.image}
            onChangeText={(text) => setForm({ ...form, image: text })}
          />
          <TextInput
            style={[styles.input, { height: 80 }]}
            placeholder="Deskripsi (opsional)"
            placeholderTextColor='#222'
            multiline
            value={form.description}
            onChangeText={(text) => setForm({ ...form, description: text })}
          />

          <View style={styles.buttons}>
            <Button title="Batal" onPress={onClose} />
            <Button title="Tambah" color="#007AFF" onPress={handleSubmit} />
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center' },
  modalContent: {
    backgroundColor: 'white',
    margin: 20,
    borderRadius: 10,
    padding: 20,
    gap: 10,
  },
  title: { fontSize: 18, fontWeight: 'bold', textAlign: 'center', marginBottom: 10 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    backgroundColor: '#ffffffff',
    color: 'black'
  },
  buttons: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
});

export default AddProductModal;
