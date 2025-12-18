import React from 'react';
import { WebView } from 'react-native-webview';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'WebviewNewsScreen'
>;

export default function WebviewNewsScreen({ route }: Props) {
  return <WebView source={{ uri: route.params.url }} />;
}
