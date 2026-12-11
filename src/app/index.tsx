import { GambitLogo } from '@/components/GambitLogo';
import { Calendar, ChartColumnIncreasing, House, Plus, Target } from '@/components/icons';
import { Text, View } from 'react-native';

export default function Index() {
  return (
    <View className="flex-1 justify-center gap-4 bg-white px-6">
      <View className="flex-row items-center gap-6">
        <GambitLogo size={36} className="text-navy" />
        <View className="rounded-3xl bg-navy">
          <GambitLogo size={96} className="text-gold" />
        </View>
      </View>
      <Text className="font-semibold text-title text-navy">Screen title</Text>
      <Text className="font-normal text-body text-secondary">
        Body text, used for subtitles and descriptions.
      </Text>
      <View className="rounded-14 bg-navy p-5">
        <Text className="font-medium text-micro uppercase text-white/70">Available</Text>
        <Text className="font-bold text-card-amount text-white">$155.00</Text>
      </View>
      <Text className="font-bold text-hero text-navy">$34.20</Text>
      <Text className="font-medium text-label text-gold-text">See all</Text>
      <View className="flex-row gap-6">
        <House size={24} className="text-navy" />
        <Calendar size={24} className="text-secondary" />
        <Plus size={24} className="text-gold-text" />
        <ChartColumnIncreasing size={24} className="text-secondary" />
        <Target size={24} className="text-secondary" />
      </View>
    </View>
  );
}
