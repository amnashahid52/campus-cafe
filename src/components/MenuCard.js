import { StyleSheet, Text, TouchableOpacity } from 'react-native';

export default function MenuCard({ name, price, details, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Text style={styles.name}>{name}</Text>
      <Text>Rs. {price}</Text>
      <Text style={styles.details}>{details || 'No details yet'}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: 1, borderColor: '#999', padding: 12, marginVertical: 6, borderRadius: 8 },
  name: { fontSize: 18, fontWeight: 'bold' },
  details: { color: '#666' },
});