import React from 'react';
import { View, Text } from 'react-native';
import { styles } from '../theme/styles';

export function SectionTitle({ title, action }) {
  return <View style={styles.sectionHeader}><Text style={styles.heading}>{title}</Text>{action ? <Text style={{ color: '#174EA6', fontWeight: '700' }}>{action}</Text> : null}</View>;
}
