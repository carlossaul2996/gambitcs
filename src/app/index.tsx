import { Text, View } from 'react-native';

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <View className="rounded-2xl bg-navy px-6 py-4">
        <Text className="text-gold">GambitCS</Text>
      </View>
      <Text className="mt-4 text-secondary">Styled with NativeWind</Text>
    </View>
  );
}
