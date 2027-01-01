import React from 'react';
import { View, Text } from 'react-native';
import { styles } from '../theme/styles';

export function BrandHeader() {
  return (
    <View style={styles.row}>
      <View style={styles.logoMark}><Text style={styles.logoText}>PS</Text></View>
      <View style={{ marginLeft: 10 }}>
        <Text style={styles.brandName}>Perfect Systems</Text>
        <Text style={styles.small}>SOLUTION</Text>
      </View>
    </View>
  );
}
