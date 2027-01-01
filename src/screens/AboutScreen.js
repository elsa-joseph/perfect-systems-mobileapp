import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { BrandHeader } from '../components/BrandHeader';
import { styles } from '../theme/styles';

export function AboutScreen() {
  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.scrollContent}>
      <BrandHeader />
      <Text style={styles.title}>About Perfect Systems</Text>
      <Text style={[styles.body, { marginTop: 12 }]}>Perfect Systems Solution helps homes and businesses get more from technology through dependable computer services, security camera installations and computer sales.</Text>
      <View style={[styles.hero, { marginTop: 24 }]}>
        <Text style={styles.heroTitle}>Technology you can rely on.</Text>
        <Text style={styles.heroBody}>Our focus is clear advice, quality workmanship and helpful support from the first conversation to after-sales service.</Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.heading}>Our approach</Text>
        <View style={styles.card}><Text style={styles.cardTitle}>Understand</Text><Text style={styles.cardBody}>We listen to your needs and recommend a practical solution.</Text></View>
        <View style={styles.card}><Text style={styles.cardTitle}>Deliver</Text><Text style={styles.cardBody}>We aim for careful installation, setup and service.</Text></View>
        <View style={styles.card}><Text style={styles.cardTitle}>Support</Text><Text style={styles.cardBody}>We help you keep your technology working smoothly.</Text></View>
      </View>
    </ScrollView>
  );
}
