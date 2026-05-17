import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { ScrollView, Text, View } from 'react-native';

import { ScreenHeader } from '../../components/ScreenHeader';
import { SurfaceCard } from '../../components/SurfaceCard';
import { NeonButton } from '../../components/NeonButton';

function AvatarBadge() {
  return (
    <View className="h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#151515]">
      <View className="h-5 w-5 rounded-full border border-white/15 bg-[#242424]" />
    </View>
  );
}

function ProgressLine({ label, current, target, unit, value, accent = '#39FF14' }: { label: string; current: string; target: string; unit: string; value: number; accent?: string; }) {
  return (
    <View className="mt-8">
      <View className="flex-row items-end justify-between">
        <Text className="font-mono text-[15px] tracking-[2px] text-[#9A9A9A]">{label}</Text>
        <Text className="font-mono text-[26px] tracking-[1px] text-white">
          {current} <Text className="text-[#6A6A6A]">/ {target}</Text> <Text className="text-[#39FF14]">{unit}</Text>
        </Text>
      </View>
      <View className="mt-3 h-3 overflow-hidden rounded-full bg-[#0A0A0A]">
        <View style={{ width: `${value}%`, backgroundColor: accent }} className="h-full rounded-full" />
      </View>
    </View>
  );
}

export default function HomeScreen() {
  return (
    <View className="flex-1 bg-[#0A0A0A]">
      <StatusBar style="light" />
      <ScreenHeader title="PERFORMANCE" rightContent={<AvatarBadge />} />

      <ScrollView className="flex-1" contentContainerClassName="px-5 pb-36">
        <View className="items-center px-4 pt-16">
          <Text className="font-mono text-[16px] tracking-[4px] text-[#7A7A7A]">WEEKLY VOLUME</Text>
          <Text className="mt-3 font-mono text-[34px] tracking-[1px] text-white">
            42,500<Text className="text-[#39FF14]">kg</Text>
          </Text>

          <View className="mt-6">
            <NeonButton
              label="+12% VS LAST WEEK"
              variant="outline"
              icon={<Ionicons name="trending-up-outline" size={15} color="#39FF14" />}
              className="h-11 min-w-[250px] border-white/70 bg-transparent px-6"
            />
          </View>
        </View>

        <SurfaceCard className="mt-16 px-5 py-6">
          <View className="flex-row items-center gap-3">
            <View className="h-9 w-9 items-center justify-center rounded-full bg-[#1D2A17]">
              <Ionicons name="bulb-outline" size={18} color="#39FF14" />
            </View>
            <Text className="font-mono text-[18px] tracking-[2px] text-white">AI INSIGHT</Text>
          </View>

          <Text className="mt-6 text-[20px] leading-8 text-[#D7D7D7]">
            Recovery is optimal. Increase squat volume by <Text className="text-[#39FF14]">5%</Text> for next session.
          </Text>

          <View className="mt-8">
            <NeonButton label="APPLY PLAN" className="h-14 w-full" />
          </View>
        </SurfaceCard>

        <SurfaceCard className="mt-8 px-5 py-6">
          <View className="flex-row items-center justify-between">
            <Text className="font-mono text-[25px] tracking-[2px] text-white">TRAINING LOAD</Text>
            <Ionicons name="ellipsis-horizontal" size={22} color="#8D8D8D" />
          </View>

          <View className="mt-10 h-[240px] rounded-[24px] bg-transparent">
            <View className="absolute inset-0 flex-row items-end justify-between px-2 pb-3">
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, index) => (
                <Text key={day + index} className={`font-mono text-[15px] ${index === 3 ? 'text-[#39FF14]' : 'text-[#6F6F6F]'}`}>
                  {day}
                </Text>
              ))}
            </View>
          </View>
        </SurfaceCard>

        <View className="mt-8 flex-row gap-4">
          <SurfaceCard className="flex-1 px-4 py-5">
            <Ionicons name="heart-outline" size={28} color="#A2A2A2" />
            <Text className="mt-10 font-mono text-[34px] tracking-[1px] text-white">58 bpm</Text>
            <Text className="mt-2 text-[18px] text-[#9B9B9B]">Resting HR</Text>
          </SurfaceCard>

          <SurfaceCard className="flex-1 px-4 py-5">
            <Ionicons name="moon-outline" size={28} color="#A2A2A2" />
            <Text className="mt-10 font-mono text-[34px] tracking-[1px] text-white">8h 12m</Text>
            <Text className="mt-2 text-[18px] text-[#9B9B9B]">Sleep</Text>
          </SurfaceCard>
        </View>
      </ScrollView>
    </View>
  );
}
