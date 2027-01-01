import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { COLORS, ICONS } from '../theme/tokens';
import { styles } from '../theme/styles';

export function BottomNav({ tabs, activeTab, onChange }) {
  return (
    <View style={styles.nav}>
      {tabs.map(({ key, label, Icon }) => {
        const active = activeTab === key;
        return (
          <Pressable key={key} accessibilityRole="button" accessibilityState={{ selected: active }} onPress={() => onChange(key)} style={styles.navItem}>
            <Icon size={ICONS.size} strokeWidth={ICONS.strokeWidth} color={active ? COLORS.primary : COLORS.muted} />
            <Text style={[styles.navLabel, active && styles.navLabelActive]}>{label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
