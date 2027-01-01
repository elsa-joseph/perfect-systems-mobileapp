import React from 'react';
import { ScrollView, Text } from 'react-native';
import { BrandHeader } from '../components/BrandHeader';
import { ServiceCard } from '../components/ServiceCard';
import { styles } from '../theme/styles';

export function ServicesScreen() {
  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.scrollContent}>
      <BrandHeader />
      <Text style={[styles.title, { marginBottom: 8 }]}>Services</Text>
      <Text style={styles.body}>Practical technology solutions, delivered with care.</Text>
      <ServiceCard type="computer" title="Computer repair & troubleshooting" description="Hardware diagnosis, software issues, upgrades, virus cleanup and performance support." />
      <ServiceCard type="camera" title="Security camera installation" description="CCTV consultation, camera placement, installation, configuration and remote viewing setup." />
      <ServiceCard type="maintenance" title="Computer sales & maintenance" description="Desktop and laptop sales, setup, accessories, preventive maintenance and support." />
    </ScrollView>
  );
}
