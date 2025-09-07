import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { BookOpen, GraduationCap } from 'lucide-react-native';
import React from 'react';
import { Animated, Easing, StyleSheet, TouchableOpacity, View } from 'react-native';

export default function TaleemXpressComingSoon() {
  // Animation for logo bounce
  const bounceAnim = React.useRef(new Animated.Value(0)).current;
  React.useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(bounceAnim, {
          toValue: -20,
          duration: 700,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(bounceAnim, {
          toValue: 0,
          duration: 700,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [bounceAnim]);

  return (
    <ThemedView style={styles.container}>
      <Animated.View
        style={[
          styles.logo,
          { transform: [{ translateY: bounceAnim }] },
        ]}
      >
        <GraduationCap size={64} color="#1A73E8" />
      </Animated.View>

      <ThemedText type="title" style={styles.title}>
        TaleemXpress
      </ThemedText>
      <ThemedText type="subtitle" style={styles.subtitle}>
        Coming Soon!
      </ThemedText>
      <ThemedText style={styles.description}>
        A modern learning platform for Pakistan.
        {'\n'}
        <ThemedText type="defaultSemiBold">Student Mode:</ThemedText> View notes and papers for any subject.
        {'\n'}
        <ThemedText type="defaultSemiBold">Teacher Mode:</ThemedText> Create and share notes and papers.
      </ThemedText>

      <View style={styles.features}>
        <FeatureCard
          icon={<BookOpen size={32} color="#1976D2" />}
          title="Student Mode"
          description="Access notes & solved papers for all subjects."
        />
        <FeatureCard
          icon={<GraduationCap size={32} color="#1976D2" />}
          title="Teacher Mode"
          description="Create, upload, and share notes & papers."
        />
      </View>

      <TouchableOpacity style={styles.notifyBtn} activeOpacity={0.8}>
        <ThemedText type="defaultSemiBold" style={styles.notifyText}>
          Notify Me
        </ThemedText>
      </TouchableOpacity>

      <ThemedText style={styles.footer}>
        Made with ❤️ for Pakistan
      </ThemedText>
    </ThemedView>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <View style={styles.featureCard}>
      <View style={styles.featureIcon}>{icon}</View>
      <View>
        <ThemedText type="subtitle" style={styles.featureTitle}>
          {title}
        </ThemedText>
        <ThemedText style={styles.featureDesc}>{description}</ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 24,
    backgroundColor: '#F0F8FF',
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 16,
    borderRadius: 32,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#1A73E8',
    marginBottom: 4,
    letterSpacing: 1,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 22,
    color: '#388E3C',
    marginBottom: 12,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: '#333',
    marginBottom: 24,
    textAlign: 'center',
    lineHeight: 22,
  },
  features: {
    width: '100%',
    marginBottom: 32,
  },
  featureCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E3F2FD',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    shadowColor: '#90CAF9',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  featureIcon: {
    width: 48,
    height: 48,
    marginRight: 16,
    borderRadius: 12,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  featureTitle: {
    fontSize: 18,
    color: '#1976D2',
    marginBottom: 2,
  },
  featureDesc: {
    fontSize: 14,
    color: '#444',
  },
  notifyBtn: {
    backgroundColor: '#1976D2',
    borderRadius: 24,
    paddingVertical: 12,
    paddingHorizontal: 36,
    marginBottom: 24,
    shadowColor: '#1976D2',
    shadowOpacity: 0.18,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  notifyText: {
    color: '#fff',
    fontSize: 18,
    letterSpacing: 1,
  },
  footer: {
    fontSize: 14,
    color: '#888',
    marginTop: 'auto',
    marginBottom: 12,
    textAlign: 'center',
  },
});
