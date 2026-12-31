import { useTheme } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

type EmptyScreenProps = {
  description: string;
};

/** Stands in for a tab that hasn't been built yet. */
export function EmptyScreen({ description }: EmptyScreenProps) {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <Text style={[styles.status, { color: colors.text }]}>준비 중이에요</Text>
      <Text style={[styles.description, { color: colors.text }]}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: 24,
  },
  status: {
    fontSize: 20,
    fontWeight: '600',
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
  },
});
