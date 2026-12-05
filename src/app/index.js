import MenuCard from '../components/MenuCard';
import { FlatList, StyleSheet, Text, View } from 'react-native';

const menu = [{ id: '1', name: 'Zinger Burger', price: 350 },
  { id: '2', name: 'Chicken Roll', price: 180 },
  { id: '3', name: 'Samosa', price: 40 },
  { id: '4', name: 'Chai', price: 60 },
  { id: '5', name: 'Fries', price: 120 },

];

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Campus Cafe</Text>
      <Text>{menu.length} items on the menu</Text>
      <FlatList
        data={menu}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) =>  (
             <MenuCard name={item.name} price={item.price} details={item.details} />
)}
        ListEmptyComponent={<Text>No items found</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 50 },
  title: { fontSize: 26, fontWeight: 'bold' },
});