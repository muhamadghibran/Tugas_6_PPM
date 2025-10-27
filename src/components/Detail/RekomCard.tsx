import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Activity } from '../../types/Destinasi';

const RekomCard: React.FC<{ activity: Activity }> = ({ activity }) => {
  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.8}>
      <Image
        source={{ uri: activity.image }}
        style={styles.image}
        resizeMode="cover"
      />
      <View style={styles.infoContainer}>
        <Text style={styles.title}>{activity.name}</Text>
        <Text style={styles.desc} numberOfLines={2}>
          {activity.description}
        </Text>
        <Text style={styles.detail}>
          {activity.duration} • {activity.price}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#000000FF',
    borderRadius: 20,
    padding: 12,
    marginBottom: 16,
    alignItems: 'center',
  },
  image: {
    width: 88,
    height: 88,
    borderRadius: 16,
    backgroundColor: '#161515FF',
    marginRight: 12,
  },
  infoContainer: {
    flex: 1,
    paddingVertical: 6,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFFFF',
    marginBottom: 4,
  },
  desc: {
    fontSize: 12,
    color: '#EEE6E6FF',
    marginBottom: 8,
    lineHeight: 16,
  },
  detail: {
    fontSize: 13,
    color: '#FF5A27FF',
    fontWeight: 'bold',
  },
});

export default RekomCard;
