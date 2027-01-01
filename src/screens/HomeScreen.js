import React from 'react';
import { ScrollView, View, Text } from 'react-native';
import { ArrowRight, ShieldCheck, Headphones, Zap } from 'lucide-react-native';
import { BrandHeader } from '../components/BrandHeader';
import { SectionTitle } from '../components/SectionTitle';
import { ServiceCard } from '../components/ServiceCard';
import { COLORS } from '../theme/tokens';
import { styles } from '../theme/styles';

export function HomeScreen({ onNavigate }) {
  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
      <BrandHeader />
      <View style={styles.hero}>
        <Text style={styles.eyebrow}>Technology made simple</Text>
        <Text style={styles.heroTitle}>Smart solutions for your digital world.</Text>
        <Text style={styles.heroBody}>Reliable computer services, security camera installations and technology support for your home or business.</Text>
        <View style={{ marginTop: 20, alignSelf: 'flex-start' }}>
          <Text onPress={() => onNavigate('services')} style={{ color: COLORS.text, backgroundColor: COLORS.accent, overflow: 'hidden', borderRadius: 12, paddingVertical: 13, paddingHorizontal: 16, fontWeight: '800' }}>Explore services  →</Text>
        </View>
      </View>
      <View style={styles.section}>
        <SectionTitle title="Why choose us?" />
        <View style={styles.row}>
          {[{ Icon: ShieldCheck, label: 'Trusted support' }, { Icon: Headphones, label: 'Friendly service' }, { Icon: Zap, label: 'Quick response' }].map(({ Icon, label }) => (
            <View key={label} style={[styles.stat, { alignItems: 'center', marginRight: 8 }]}>
              <Icon color={COLORS.primary} size={22} />
              <Text style={[styles.small, { textAlign: 'center', marginTop: 8 }]}>{label}</Text>
            </View>
          ))}
        </View>
      </View>
      <View style={styles.section}>
        <SectionTitle title="Our services" action="View all" />
        <ServiceCard type="computer" title="Computer services" description="Repairs, troubleshooting, upgrades and ongoing maintenance." />
        <ServiceCard type="camera" title="CCTV & camera installation" description="Security camera planning, installation and setup." />
        <ServiceCard type="maintenance" title="Sales & support" description="Computer sales, setup and after-sales assistance." />
      </View>
    </ScrollView>
  );
}
