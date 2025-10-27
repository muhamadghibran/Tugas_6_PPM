import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  FlatList,
  SafeAreaView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import DestinasiCard from '../components/DestinasiCard';
import { Data } from '../utils/Data';
import { Destination } from '../types/Destinasi';
import { useNavigation } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { RootStackParamList, RootTabParamList } from '../navigation/types';

type HomeScreenNavigationProp = BottomTabNavigationProp<
  RootTabParamList,
  'HomeTab'
>;

const HomeScreen = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();

  const handleDestinationPress = (destination: Destination) => {
    navigation.getParent<any>()?.navigate('Detail', {
      id: destination.id,
      title: destination.name,
      country: destination.country,
      imageUrl: destination.image,
      rating: destination.rating,
      price: destination.price,
      description: destination.description,
    });
  };

  const renderDestinationCard = ({ item }: { item: Destination }) => (
    <DestinasiCard destination={item} onPress={handleDestinationPress} />
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={Data.slice(0, 2)}
        renderItem={renderDestinationCard}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listPadding}
        ListHeaderComponent={
          <View style={styles.headerContainer}>
            <View style={styles.header}>
              <View>
                <Text style={styles.greeting}>Hi, Haikal</Text>
              </View>
              <TouchableOpacity style={styles.notificationButton}>
                <Icon name="favorite-border" size={24} color="#555" />
              </TouchableOpacity>
            </View>
            <View style={styles.banner}>
              <Text style={styles.bannerText}>Plan Your Summer!</Text>
              <TouchableOpacity style={styles.bannerArrow}>
                <Icon name="arrow-forward" size={24} color="white" />
              </TouchableOpacity>
            </View>
            <View style={styles.searchContainer}>
              <View style={styles.searchBar}>
                <Icon name="search" size={20} color="#888" />
                <TextInput
                  style={styles.searchInput}
                  placeholder="Search destination..."
                  placeholderTextColor="#888"
                />
              </View>
              <TouchableOpacity style={styles.customizeButton}>
                <Icon name="tune" size={20} color="#FFFFFFFF" />
              </TouchableOpacity>
            </View>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Popular Destination</Text>
              <TouchableOpacity>
                <Text style={styles.viewAllText}>View All</Text>
              </TouchableOpacity>
            </View>
          </View>
        }
      />
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F8F8' },
  headerContainer: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 5 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  greeting: { fontSize: 26, color: '#444', fontWeight: '300' },
  notificationButton: { padding: 5, position: 'relative' },
  banner: {
    backgroundColor: '#FF6F61',
    borderRadius: 18,
    paddingVertical: 25,
    paddingLeft: 20,
    paddingRight: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
    overflow: 'hidden',
  },
  bannerText: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FFFFFF',
    flex: 1,
    lineHeight: 32,
  },
  bannerArrow: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    width: 45,
    height: 45,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    gap: 10,
  },
  searchBar: {
    flex: 1,
    height: 48,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  searchInput: { flex: 1, fontSize: 14, color: '#333' },
  customizeButton: {
    width: 48,
    height: 48,
    backgroundColor: '#333',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#111' },
  viewAllText: { fontSize: 14, color: '#555', fontWeight: '500' },
  listPadding: { paddingHorizontal: 20, paddingBottom: 20 },
});
