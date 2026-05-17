import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useState } from 'react';
import Body from 'react-native-body-highlighter';

import { ScreenHeader } from '../../components/ScreenHeader';
import { SurfaceCard } from '../../components/SurfaceCard';

function AvatarBadge() {
  return (
    <View className="h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#171717]">
      <View className="h-6 w-6 rounded-full border border-[#1F5A59] bg-[#101010]" />
    </View>
  );
}

function TogglePill({ label, active, onPress }: { label: string; active?: boolean; onPress?: () => void }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className={`h-12 items-center justify-center rounded-full border px-7 ${active ? 'border-[#3B3B3B] bg-[#2A2A2A]' : 'border-white/18 bg-transparent'}`}
    >
      <Text className={`font-mono text-[18px] tracking-[3px] ${active ? 'text-[#39FF14]' : 'text-[#C6D1C0]'}`}>{label}</Text>
    </TouchableOpacity>
  );
}

const BODY_PART_DISPLAY_NAMES: Record<string, string> = {
  trapezius: 'TRAPEZIUS',
  triceps: 'TRICEPS',
  forearm: 'FOREARM',
  adductors: 'ADDUCTORS',
  calves: 'CALVES',
  hair: 'HAIR',
  neck: 'NECK',
  deltoids: 'DELTOIDS',
  hands: 'HANDS',
  feet: 'FEET',
  head: 'HEAD',
  ankles: 'ANKLES',
  tibialis: 'TIBIALIS',
  obliques: 'OBLIQUES',
  chest: 'CHEST',
  biceps: 'BICEPS',
  abs: 'ABDOMINAL CORE',
  quadriceps: 'QUADRICEPS',
  knees: 'KNEES',
  abductors: 'ABDUCTORS',
  'upper-back': 'UPPER BACK',
  'lower-back': 'LOWER BACK',
  hamstring: 'HAMSTRING',
  gluteal: 'GLUTES',
};

export default function ProfileScreen() {
  const [selectedSide, setSelectedSide] = useState<'front' | 'back'>('front');
  const [selectedPart, setSelectedPart] = useState<{ slug: string }>({
    slug: 'abs',
  });

  const handleBodyPartPress = (bodyPart: any) => {
    if (bodyPart && bodyPart.slug) {
      setSelectedPart({
        slug: bodyPart.slug,
      });
    }
  };

  const displayName = BODY_PART_DISPLAY_NAMES[selectedPart.slug] || selectedPart.slug.toUpperCase();

  return (
    <View className="flex-1 bg-[#0A0A0A]">
      <StatusBar style="light" />
      <ScreenHeader title="PERFORMANCE" rightContent={<AvatarBadge />} />

      <ScrollView className="flex-1" contentContainerClassName="px-5 pb-36 pt-10">
        <Text className="text-center font-mono text-[34px] tracking-[2px] text-white">SELECT TARGET</Text>
        <Text className="mt-4 text-center text-[23px] text-[#C5D0BE]">Tap a muscle group to isolate telemetry.</Text>

        <View className="mt-10 flex-row items-center justify-center gap-4">
          <TogglePill
            label="FRONT"
            active={selectedSide === 'front'}
            onPress={() => setSelectedSide('front')}
          />
          <TogglePill
            label="BACK"
            active={selectedSide === 'back'}
            onPress={() => setSelectedSide('back')}
          />
        </View>

        <SurfaceCard className="mt-10 px-4 py-6">
          <View className="relative items-center">
            <View className="absolute top-4 right-4 z-10 items-end">
              <Text className="font-mono text-[15px] tracking-[2px] text-[#BDBDBD]">LOAD CAPACITY</Text>
              <Text className="mt-2 font-mono text-[36px] tracking-[1px] text-[#39FF14]">84%</Text>
            </View>

            <View className="w-full items-center py-6">
              <Body
                data={[{ slug: selectedPart.slug as any, intensity: 1 }]}
                gender="male"
                side={selectedSide}
                scale={1.8}
                onBodyPartPress={handleBodyPartPress}
                colors={['#0A0A0A', '#39FF14']}
                border="#2E2E2E"
                defaultFill="#1A1A1A"
              />
            </View>
          </View>
        </SurfaceCard>

        <SurfaceCard className="mt-8 px-5 py-5">
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="font-mono text-[19px] tracking-[3px] text-[#39FF14]">ACTIVE SELECTION</Text>
              <Text className="mt-2 font-mono text-[30px] tracking-[2px] text-white">{displayName}</Text>
            </View>

            <View className="h-20 w-20 items-center justify-center rounded-full bg-[#39FF14]">
              <Ionicons name="arrow-forward" size={34} color="#0A0A0A" />
            </View>
          </View>
        </SurfaceCard>
      </ScrollView>
    </View>
  );
}
