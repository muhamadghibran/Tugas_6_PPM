import { NavigatorScreenParams } from '@react-navigation/native';
import { Destination } from '../types/Destinasi';

export type RootTabParamList = {
  HomeTab: undefined;
  Explore: undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  Onboard: undefined;
  Main: NavigatorScreenParams<RootTabParamList>;
  Detail: {
    id: string;
    title: string;
    country: string;
    imageUrl: string;
    rating: number;
    price: string;
    description?: string;
  };
};
