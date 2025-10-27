import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Destination } from '../../types/Destinasi';

interface DetailBarProps {
  destination: Destination;
}

const DetailBar = ({ destination }: DetailBarProps) => {
  const [qty, setQty] = useState<number>(1);

  const unitPrice = Number(destination.price);
  const validUnitPrice = isNaN(unitPrice) ? 0 : unitPrice;
  const total = validUnitPrice * qty;

  const increaseQty = () => {
    setQty(qty + 1);
  };

  const decreaseQty = () => {
    if (qty > 1) {
      setQty(qty - 1);
    }
  };

  return (
    <SafeAreaView edges={['bottom']} style={styles.safeArea}>
      <View style={styles.bottomBarContent}>
        <View style={styles.rowBetween}>
          <View style={styles.qtyRow}>
            <TouchableOpacity
              style={[styles.circleBtn, qty === 1 && styles.circleBtnDisabled]}
              onPress={decreaseQty}
              disabled={qty === 1}
            >
              <Text style={styles.circleSign}>−</Text>
            </TouchableOpacity>
            <Text style={styles.qtyText}>{qty}</Text>
            <TouchableOpacity style={styles.circleBtn} onPress={increaseQty}>
              <Text style={styles.circleSign}>+</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.totalWrap}>
            <Text style={styles.totalLabel}>Total Amount</Text>
            <Text style={styles.totalValue}>${total}</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.bookBtn}>
          <Text style={styles.bookBtnText}>Book Now</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#fff',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
      },
      android: { elevation: 5 },
    }),
  },
  bottomBarContent: {
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 10,
  },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  qtyRow: { flexDirection: 'row', alignItems: 'center' },
  circleBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleBtnDisabled: { backgroundColor: '#e0e0e0' },
  circleSign: { color: '#555', fontSize: 20, fontWeight: 'bold' },
  qtyText: {
    color: '#111',
    fontSize: 16,
    fontWeight: 'bold',
    marginHorizontal: 15,
  },
  totalWrap: { alignItems: 'flex-end' },
  totalLabel: { color: '#888', fontSize: 12, marginBottom: 2 },
  totalValue: { color: '#111', fontSize: 18, fontWeight: 'bold' },
  bookBtn: {
    backgroundColor: '#FF6F61',
    height: 48,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bookBtnText: { color: 'white', fontSize: 16, fontWeight: 'bold' },
});

export default DetailBar;
