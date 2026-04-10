import { useState } from 'react';
import {
  SafeAreaView, StatusBar,
  StyleSheet, Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const COLORS = ['#F5F5F5', '#E8EAF6', '#E0F2F1', '#FFF8E1', '#FCE4EC', '#E8F5E9'];

export default function App() {
  const [count, setCount]     = useState(0);
  const [name, setName]       = useState('');
  const [colorIdx, setColorIdx] = useState(0);

  const increment = () => setCount(prev => prev + 1);
  const decrement = () => setCount(prev => (prev > 0 ? prev - 1 : 0));
  const toggleColor = () => setColorIdx(prev => (prev + 1) % COLORS.length);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: COLORS[colorIdx] }]}>
      <StatusBar barStyle="dark-content" />

      {/* Counter Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Counter System</Text>
        <Text style={styles.counterVal}>{count}</Text>
        {count === 0 && (
          <Text style={styles.minWarning}>Angka tidak boleh minus</Text>
        )}
        <View style={styles.btnRow}>
          <TouchableOpacity
            style={[styles.circleBtn, count === 0 && styles.disabled]}
            onPress={decrement}
            disabled={count === 0}
          >
            <Text style={styles.circleBtnText}>−</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.circleBtn} onPress={() => setCount(0)}>
            <Text style={styles.circleBtnText}>↺</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.circleBtn} onPress={increment}>
            <Text style={styles.circleBtnText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Greeting Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Greeting Form</Text>
        <Text style={styles.greeting}>
          {name.trim() ? `Halo, ${name.trim()}!` : 'Halo, Stranger!'}
        </Text>
        <TextInput
          style={styles.input}
          placeholder="Ketik namamu..."
          value={name}
          onChangeText={setName}
          maxLength={30}
        />
      </View>

      {/* Toggle Color */}
      <TouchableOpacity style={styles.card} onPress={toggleColor} activeOpacity={0.7}>
        <Text style={styles.cardTitle}>Toggle Color</Text>
        <Text style={styles.colorBtnLabel}>Ganti Warna Background</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:   { flex: 1, alignItems: 'center', justifyContent: 'center',
                 paddingHorizontal: 20, gap: 16 },
  card:        { width: '100%', backgroundColor: '#fff', borderRadius: 16,
                 padding: 20, shadowColor: '#000', shadowOpacity: 0.06,
                 shadowRadius: 8, elevation: 2 },
  cardTitle:   { fontSize: 11, fontWeight: '600', color: '#999',
                 textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 },
  counterVal:  { fontSize: 72, fontWeight: '300', textAlign: 'center',
                 color: '#1a1a1a', lineHeight: 80 },
  minWarning:  { textAlign: 'center', color: '#E53935', fontSize: 12, marginBottom: 4 },
  btnRow:      { flexDirection: 'row', justifyContent: 'center', gap: 16, marginTop: 8 },
  circleBtn:   { width: 48, height: 48, borderRadius: 24, borderWidth: 1,
                 borderColor: '#ddd', alignItems: 'center', justifyContent: 'center' },
  circleBtnText: { fontSize: 20, color: '#1a1a1a' },
  disabled:    { opacity: 0.3 },
  greeting:    { fontSize: 22, fontWeight: '500', textAlign: 'center',
                 color: '#1a1a1a', marginBottom: 12 },
  input:       { borderWidth: 1, borderColor: '#E0E0E0', borderRadius: 10,
padding: 10, fontSize: 15, backgroundColor: '#FAFAFA' },
  colorBtnLabel: { textAlign: 'center', fontSize: 14, color: '#555', paddingVertical: 4 },
});