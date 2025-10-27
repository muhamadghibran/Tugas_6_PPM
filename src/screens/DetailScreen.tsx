import React from 'react';
import {
  ScrollView,
  StatusBar,
  View,
  StyleSheet,
  Text,
  ImageBackground,
  TouchableOpacity,
} from 'react-native';
import { useRoute, RouteProp, useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { RootStackParamList } from '../navigation/types';
import DetailBar from '../components/Detail/DetailBar';
import RekomList from '../components/Detail/RekomList';
import { Data } from '../utils/Data';
import { Destination } from '../types/Destinasi';

type DetailScreenRouteProp = RouteProp<RootStackParamList, 'Detail'>;

const DetailScreen = () => {
  const route = useRoute<DetailScreenRouteProp>();
  const navigation = useNavigation();
  const { id, title, country, imageUrl, rating, price, description } =
    route.params;

  const destinationData: Destination = {
    id,
    name: title,
    price,
    image: imageUrl,
    country,
    rating,
    description: description || '',
    activities: Data.find(d => d.id === id)?.activities || [],
    amenities: Data.find(d => d.id === id)?.amenities || [],
    location: Data.find(d => d.id === id)?.location || {
      pickupPoint: '',
      address: '',
    },
  };

  return (
    <View style={styles.container}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />
      <ImageBackground source={{ uri: imageUrl }} style={styles.headerImage}>
        <View style={styles.headerOverlay}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Icon name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <View style={styles.weatherWidget}>
            <Icon
              name="wb-sunny"
              size={18}
              color="#333"
              style={{ marginRight: 6 }}
            />
            <Text style={styles.weatherText}>24° C</Text>
          </View>
        </View>
        <View style={styles.imageInfoContainer}>
          <View style={styles.ratingBadge}>
            <Icon
              name="star"
              size={16}
              color="#FFD700"
              style={{ marginRight: 4 }}
            />
            <Text style={styles.ratingText}>{rating.toFixed(1)}</Text>
          </View>
          <Text style={styles.titleText}>{title}</Text>
          <Text style={styles.descriptionText} numberOfLines={3}>
            {description || 'No description available.'}
          </Text>
        </View>
      </ImageBackground>
      <ScrollView
        style={styles.detailContent}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.countryInfo}>
          <Text style={styles.countryFlag}>📍</Text>
          <Text style={styles.countryName}>{country}</Text>
        </View>
        <Text style={styles.sectionTitle}>Discover the Beauty of {title}</Text>
        <RekomList destination={destinationData} />
      </ScrollView>
      <DetailBar destination={destinationData} />
    </View>
  );
};

export default DetailScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F6EF' },
  headerImage: { height: 450, width: '100%', justifyContent: 'space-between' },
  headerOverlay: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
  },
  backButton: {
    backgroundColor: 'rgba(0,0,0,0.4)',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  weatherWidget: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  weatherText: { fontSize: 14, fontWeight: 'bold', color: '#333' },
  imageInfoContainer: { padding: 20, paddingBottom: 40 },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 15,
    paddingHorizontal: 10,
    paddingVertical: 5,
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  ratingText: { color: '#fff', fontSize: 14, fontWeight: 'bold' },
  titleText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: 'white',
    textShadowColor: 'rgba(0, 0, 0, 0.6)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 5,
    marginBottom: 8,
  },
  descriptionText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    lineHeight: 20,
  },
  detailContent: {
    flex: 1,
    backgroundColor: '#F7F6EF',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: -30,
    paddingTop: 24,
    paddingHorizontal: 20,
  },
  scrollContent: { paddingBottom: 100 },
  countryInfo: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  countryFlag: { fontSize: 16, marginRight: 6 },
  countryName: { fontSize: 14, color: '#555' },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111',
    marginTop: 10,
    marginBottom: 16,
  },
});
