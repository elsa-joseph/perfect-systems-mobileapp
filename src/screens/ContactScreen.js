import React, { useState } from 'react';
import { ScrollView, Text, TextInput, Pressable, Alert, View } from 'react-native';
import { Mail, Phone, MapPin } from 'lucide-react-native';
import { BrandHeader } from '../components/BrandHeader';
import { COLORS } from '../theme/tokens';
import { styles } from '../theme/styles';

export function ContactScreen() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const submit = () => Alert.alert('Demo form', 'Connect this form to your email, CRM or backend before publishing.');
  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
      <BrandHeader />
      <Text style={styles.title}>Let’s talk</Text>
      <Text style={[styles.body, { marginTop: 8 }]}>Tell us what you need help with. We’ll be happy to hear from you.</Text>
      <View style={[styles.card, { marginTop: 22 }]}>
        <View style={[styles.row, { marginBottom: 14 }]}><Phone size={18} color={COLORS.primary} /><Text style={[styles.cardBody, { marginLeft: 10 }]}>[Your business phone]</Text></View>
        <View style={[styles.row, { marginBottom: 14 }]}><Mail size={18} color={COLORS.primary} /><Text style={[styles.cardBody, { marginLeft: 10 }]}>[Your business email]</Text></View>
        <View style={styles.row}><MapPin size={18} color={COLORS.primary} /><Text style={[styles.cardBody, { marginLeft: 10 }]}>[Your business address]</Text></View>
      </View>
      <Text style={styles.inputLabel}>Your name</Text>
      <TextInput value={name} onChangeText={setName} placeholder="Enter your name" placeholderTextColor={COLORS.muted} style={styles.input} />
      <Text style={styles.inputLabel}>Phone number</Text>
      <TextInput value={phone} onChangeText={setPhone} keyboardType="phone-pad" placeholder="Enter your phone number" placeholderTextColor={COLORS.muted} style={styles.input} />
      <Text style={styles.inputLabel}>How can we help?</Text>
      <TextInput value={message} onChangeText={setMessage} multiline placeholder="Describe the service you need" placeholderTextColor={COLORS.muted} style={[styles.input, styles.textArea]} />
      <Pressable onPress={submit} style={[styles.button, { marginTop: 20 }]}><Text style={styles.buttonText}>Send enquiry</Text></Pressable>
      <Text style={[styles.small, { marginTop: 12 }]}>Demo only: connect a backend before accepting real enquiries.</Text>
    </ScrollView>
  );
}
