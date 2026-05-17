import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { ScrollView, Text, View } from 'react-native';

import { ScreenHeader } from '../../components/ScreenHeader';
import { SurfaceCard } from '../../components/SurfaceCard';

function AvatarBadge() {
  return <View className="h-10 w-10 rounded-full border border-white/10 bg-[#171717]" />;
}

function MacroRow({ label, current, target, unit, value, accent = '#39FF14', subdued = false }: { label: string; current: string; target: string; unit: string; value: number; accent?: string; subdued?: boolean; }) {
  return (
    <View className="mt-8">
      <View className="flex-row flex-wrap items-end justify-between gap-2">
        <Text className="font-mono text-sm tracking-[2px] text-[#9A9A9A]">{label}</Text>
        <Text className="font-mono text-base tracking-[1px] text-white flex-shrink">
          {current} <Text className="text-[#6A6A6A]">/ {target}</Text> <Text className={`${subdued ? 'text-[#6C6C6C]' : 'text-[#39FF14]'}`}>{unit}</Text>
        </Text>
      </View>
      <View className="mt-3 h-3 overflow-hidden rounded-full bg-[#0A0A0A]">
        <View style={{ width: `${value}%`, backgroundColor: accent }} className="h-full rounded-full" />
      </View>
    </View>
  );
}

function CircularHydration() {
  return (
    <View className="relative items-center justify-center py-4">
      <View className="h-40 w-40 items-center justify-center rounded-full border-[8px] border-[#0B0B0B] bg-[#151515]">
        <View className="h-36 w-36 items-center justify-center rounded-full border-[7px] border-[#39FF14] border-r-[#0B0B0B] border-b-[#0B0B0B]">
          <View className="h-20 w-20 items-center justify-center rounded-full bg-[#151515]">
            <Text className="font-mono text-2xl tracking-[2px] text-white">2.4</Text>
            <Text className="mt-1 font-mono text-xs tracking-[3px] text-[#A6A6A6]">LITERS</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

export default function DietScreen() {
  return (
    <View className="flex-1 bg-[#0A0A0A]">
      <StatusBar style="light" />
      <ScreenHeader title="PERFORMANCE" rightContent={<AvatarBadge />} />

      <ScrollView className="flex-1" contentContainerClassName="px-5 pb-36 pt-10">
        <Text className="font-mono text-[31px] tracking-[2px] text-white">ANALYTICS</Text>
        <Text className="mt-4 text-[24px] text-[#8A8A8A]">Daily Macro &amp; Metric Telemetry</Text>

        <SurfaceCard className="mt-10 px-5 py-6">
          <View className="flex-row flex-wrap items-start justify-between gap-3">
            <View className="flex-1 min-w-[200px]">
              <Text className="font-mono text-[28px] tracking-[2px] text-white">Nutrition Input</Text>
              <Text className="mt-2 text-[18px] text-[#8A8A8A]">Today's Consumption</Text>
            </View>

            <View className="rounded-full border border-[#1C6321] bg-[#112410] px-5 py-3">
              <Text className="font-mono text-xs tracking-[3px] text-[#39FF14]">ON TRACK</Text>
            </View>
          </View>

          <MacroRow label="CALORIES" current="2,100" target="2,500" unit="kcal" value={84} />
          <MacroRow label="PROTEIN" current="160" target="180" unit="g" value={90} />
          <MacroRow label="CARBS" current="210" target="250" unit="g" value={78} accent="#444444" subdued />
          <MacroRow label="FAT" current="65" target="70" unit="g" value={82} accent="#4A4A4A" subdued />
        </SurfaceCard>

        <SurfaceCard className="mt-8 px-5 py-6">
          <Text className="font-mono text-[28px] tracking-[2px] text-white">Hydration</Text>
          <Text className="mt-2 text-[18px] text-[#8A8A8A]">Fluid Intake</Text>

          <CircularHydration />

          <View className="mt-4 flex-row items-center justify-between gap-3 rounded-[16px] border border-black/60 bg-[#0C0C0C] px-4 py-3">
            <View className="h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-[#2B2B2B]">
              <Text className="font-mono text-lg text-[#A8A8A8]">−</Text>
            </View>
            <Text className="flex-1 text-center font-mono text-base tracking-[1px] text-[#D0D0D0]">+250ml</Text>
            <View className="h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-[#39FF14]">
              <Text className="font-mono text-lg text-[#0A0A0A]">+</Text>
            </View>
          </View>
        </SurfaceCard>
      </ScrollView>
    </View>
  );
}
