import { useState } from 'react';
import { Button, FlatList, StyleSheet, Text, View } from 'react-native';
import MenuCard from '../components/MenuCard';

const menu = [
  { id: '1', name: 'Zinger Burger', price: 350, details: 'Crispy chicken with sauce' },
  { id: '2', name: 'Chicken Roll', price: 180 },
  { id: '3', name: 'Samosa', price: 40, details: 'Served with chutney' },
  { id: '4', name: 'Chai', price: 60 },
  { id: '5', name: 'Fries', price: 120 },
];

export default function Index() {
  const [count, setCount] = useState(0);
  const [total, setTotal] = useState(0);

  const handleAdd = (price) => {
    setCount(count + 1);
    setTotal(total + price);
  };

  const handleClear = () => {
    setCount(0);
    setTotal(0);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Campus Cafe</Text>
      <Text>{menu.length} items on the menu</Text>

      <FlatList
        data={menu}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MenuCard
            name={item.name}
            price={item.price}
            details={item.details}
            onPress={() => handleAdd(item.price)}
          />
        )}
        ListEmptyComponent={<Text>No items found</Text>}
      />

      <Text style={styles.summary}>Items: {count}</Text>
      <Text style={styles.summary}>Total: Rs. {total}</Text>
      <Button title="Clear Order" onPress={handleClear} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 50 },
  title: { fontSize: 26, fontWeight: 'bold' },
  summary: { fontSize: 18, marginTop: 8 },
});