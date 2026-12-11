import { Text, View } from 'react-native';

export default function Index() {
  return (
    <View className="flex-1 justify-center gap-3 bg-white px-6">
      <Text className="font-normal text-2xl text-navy">Inter 400 Regular</Text>
      <Text className="font-medium text-2xl text-navy">Inter 500 Medium</Text>
      <Text className="font-semibold text-2xl text-navy">Inter 600 SemiBold</Text>
      <Text className="font-bold text-2xl text-navy">Inter 700 Bold</Text>
    </View>
  );
}
