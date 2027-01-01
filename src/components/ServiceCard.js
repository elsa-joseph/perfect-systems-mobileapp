import React from 'react';
import { View, Text } from 'react-native';
import { Monitor, Camera, Settings, ArrowUpRight } from 'lucide-react-native';
import { COLORS } from '../theme/tokens';
import { styles } from '../theme/styles';

const ICONS = { computer: Monitor, camera: Camera, maintenance: Settings };
export function ServiceCard({ type, title, description }) {
  const Icon = ICONS[type] || Settings;
  return (
    <View style={styles.card}>
      <View style={styles.serviceIcon}><Icon size={22} color={COLORS.primary} /></View>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardBody}>{description}</Text>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 12 }}>
        <Text style={{ color: COLORS.primary, fontWeight: '800', fontSize: 13 }}>Explore service</Text>
        <ArrowUpRight size={16} color={COLORS.primary} />
      </View>
    </View>
  );
}
