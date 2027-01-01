import React, { useState } from 'react';
import { SafeAreaView, StatusBar, View } from 'react-native';
import { Home, Wrench, BriefcaseBusiness, Info, Phone } from 'lucide-react-native';
import { COLORS, SPACING } from './src/theme/tokens';
import { appStyles } from './src/theme/styles';
import { BottomNav } from './src/components/BottomNav';
import { HomeScreen } from './src/screens/HomeScreen';
import { ServicesScreen } from './src/screens/ServicesScreen';
import { ProjectsScreen } from './src/screens/ProjectsScreen';
import { AboutScreen } from './src/screens/AboutScreen';
import { ContactScreen } from './src/screens/ContactScreen';

const TABS = [
  { key: 'home', label: 'Home', Icon: Home },
  { key: 'services', label: 'Services', Icon: Wrench },
  { key: 'projects', label: 'Projects', Icon: BriefcaseBusiness },
  { key: 'about', label: 'About', Icon: Info },
  { key: 'contact', label: 'Contact', Icon: Phone },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const screens = {
    home: <HomeScreen onNavigate={setActiveTab} />,
    services: <ServicesScreen />,
    projects: <ProjectsScreen />,
    about: <AboutScreen />,
    contact: <ContactScreen />,
  };

  return (
    <SafeAreaView style={appStyles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <View style={appStyles.app}>
        <View style={appStyles.screen}>{screens[activeTab]}</View>
        <BottomNav tabs={TABS} activeTab={activeTab} onChange={setActiveTab} />
      </View>
    </SafeAreaView>
  );
}
