import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Alert, TouchableOpacity,} from 'react-native';
import { useEffect, useState } from 'react'
import { colors } from './src/theme';
import { Quotes } from './src/data';

export default function App() {
  const [count, setCount] = useState(0)
  const [quote, setQuote] = useState('')

  useEffect(() => {
    // console.log(Quotes[Math.floor(Math.random() * 6)])
    setQuote(Quotes[Math.floor(Math.random() * Quotes.length)])
  }, [])

  return (
    <View style={styles.root}>
      <View style={[styles.header, {paddingTop: 30 + 30}]}>
        <Text style={styles.title}>คำคมวันละคำ!!!</Text>
      </View>

      <View style={styles.container}>
        <View style={[styles.stable, styles.card]}>
          <Text style={styles.cardHead}>ทำงานครั้งเดียวตอนเริ่ม</Text>
          <Text style={styles.row}>คำคมประจำวัน :</Text>
          <Text style={styles.quote}>{quote}</Text>
          <Text style={styles.note}>กด re-render แล้วก็ยังไม่เปลี่ยน</Text>
        </View>

          <Text style={styles.count}>จำนวนครั้งที่กด re-render: {count}</Text>
          <TouchableOpacity style={styles.btn} onPress={() => { setCount(count + 1)}}>
            <Text style={styles.text}>Re-render</Text>
          </TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  header: {
    paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: colors.border, backgroundColor: colors.surface,
  },
  title: {
    color: colors.cyan, fontSize: 22, fontWeight: '700',
  },
  container: {
    flex: 1,
    padding: 20,
    gap: 16,
  },
  card: {
    borderWidth: 1, borderColor: colors.border, borderRadius: 12, padding: 16, gap: 6, backgroundColor: colors.surface,
  },
  stable: {
    borderColor: colors.green,
  },
  live: {
    borderColor: colors.heart,
  },
  cardHead:{
    color: colors.cyan, fontSize: 15, fontWeight: '700', marginBottom: 4,
  } ,
  row: {
    color: colors.text, fontSize: 15, 
  },
  val: {
    fontWeight: '700', color: colors.text,
  },
  quote: {
    color: colors.amber, fontSize: 18, fontWeight: '600', marginTop: 2, 
  },
  note: {
    color: colors.muted, fontSize: 13, marginTop: 4,
  },
  count: {
    color: colors.text, fontSize: 16, textAlign: 'center', marginTop: 6,
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold'
  },
  btn: {
    paddingVertical: 13,
    paddingHorizontal: 15,
    backgroundColor: colors.amber,
    color: 'black',
    fontSize: 20,
    fontWeight: 'bold',
    borderRadius:12,
    textAlign: 'center',
  }
});
