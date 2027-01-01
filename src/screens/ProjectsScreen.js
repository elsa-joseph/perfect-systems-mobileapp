import React from 'react';
import { ScrollView, View, Text } from 'react-native';
import { BriefcaseBusiness } from 'lucide-react-native';
import { BrandHeader } from '../components/BrandHeader';
import { COLORS } from '../theme/tokens';
import { styles } from '../theme/styles';

const projects = [
  ['Office computer setup', 'Placeholder project · Business IT'],
  ['Home security camera setup', 'Placeholder project · CCTV installation'],
  ['Laptop service & upgrade', 'Placeholder project · Computer support'],
];

export function ProjectsScreen() {
  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.scrollContent}>
      <BrandHeader />
      <Text style={styles.title}>Our work</Text>
      <Text style={[styles.body, { marginBottom: 20 }]}>A selection of projects and solutions. Replace these examples with real customer work.</Text>
      {projects.map(([title, subtitle]) => (
        <View key={title} style={styles.card}>
          <View style={{ height: 132, borderRadius: 14, backgroundColor: '#EAF1FF', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
            <BriefcaseBusiness size={38} color={COLORS.primary} />
            <Text style={[styles.small, { marginTop: 8 }]}>Project image placeholder</Text>
          </View>
          <Text style={styles.cardTitle}>{title}</Text>
          <Text style={styles.cardBody}>{subtitle}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
