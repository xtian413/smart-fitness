import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { ScrollView, Text, View } from 'react-native';

import { ScreenHeader } from '../../components/ScreenHeader';
import { SurfaceCard } from '../../components/SurfaceCard';
import { NeonButton } from '../../components/NeonButton';

function AvatarBadge() {
  return <View className="h-10 w-10 rounded-full border border-white/10 bg-[#171717]" />;
}

type SetRowProps = {
  setNumber: string;
  lbs: string;
  reps: string;
  active?: boolean;
  completed?: boolean;
  muted?: boolean;
};

function SetRow({ setNumber, lbs, reps, active, completed, muted }: SetRowProps) {
  const activeRow = active || completed;

  return (
    <View className={`mt-3 flex-row items-center rounded-[16px] border px-3 py-3 ${activeRow ? 'border-[#243b19] bg-[#20301a]' : 'border-white/10 bg-[#202020]'}`}>
      <Text className={`w-9 text-center font-mono text-[24px] ${activeRow ? 'text-[#39FF14]' : muted ? 'text-[#BABABA]' : 'text-[#DDDDDD]'}`}>
        {setNumber}
      </Text>

      <View className="ml-3 flex-1 rounded-[10px] border border-[#CBCBCB] bg-white px-5 py-4">
        <Text className={`text-center font-mono text-[28px] ${activeRow ? 'text-[#39FF14]' : 'text-[#DBDBDB]'}`}>{lbs}</Text>
      </View>

      <View className="ml-3 flex-1 rounded-[10px] border border-[#CBCBCB] bg-white px-5 py-4">
        <Text className={`text-center font-mono text-[28px] ${activeRow ? 'text-[#39FF14]' : 'text-[#5B5B5B]'}`}>{reps}</Text>
      </View>

      <View className={`ml-3 h-13 w-13 items-center justify-center rounded-[10px] border ${activeRow ? 'border-[#39FF14] bg-[#39FF14]' : 'border-white/10 bg-[#2A2A2A]'}`}>
        <Ionicons name="checkmark" size={26} color={activeRow ? '#0A0A0A' : '#A5A5A5'} />
      </View>
    </View>
  );
}

export default function WorkoutScreen() {
  return (
    <View className="flex-1 bg-[#0A0A0A]">
      <StatusBar style="light" />
      <ScreenHeader title="PERFORMANCE" rightContent={<AvatarBadge />} />

      <ScrollView className="flex-1" contentContainerClassName="px-5 pb-36 pt-10">
        <View className="flex-row items-start justify-between">
          <View className="flex-1 pr-4">
            <Text className="font-mono text-[31px] tracking-[2px] text-white">LEG DAY ALPHA</Text>
            <Text className="mt-3 text-[19px] text-[#7E7E7E]">Volume Load: 12,450 lbs</Text>
          </View>

          <View className="h-10 rounded-full border border-[#39FF14] px-4 flex-row items-center justify-center">
            <Ionicons name="stopwatch-outline" size={16} color="#39FF14" />
            <Text className="ml-2 font-mono text-[18px] tracking-[2px] text-[#39FF14]">45:12</Text>
          </View>
        </View>

        <SurfaceCard className="mt-8 px-5 py-5">
          <View className="flex-row items-start justify-between">
            <View>
              <Text className="font-mono text-[28px] tracking-[2px] text-white">BARBELL SQUAT</Text>
              <Text className="mt-2 text-[18px] text-[#8A8A8A]">Target: 4 sets x 8-10 reps</Text>
            </View>
            <Ionicons name="ellipsis-horizontal" size={22} color="#8D8D8D" />
          </View>

          <View className="mt-6 flex-row items-center border-b border-white/10 pb-3">
            <Text className="w-9 font-mono text-[16px] tracking-[3px] text-[#8F8F8F]">SET</Text>
            <Text className="ml-3 flex-1 font-mono text-[16px] tracking-[3px] text-[#8F8F8F]">LBS</Text>
            <Text className="ml-3 flex-1 font-mono text-[16px] tracking-[3px] text-[#8F8F8F]">REPS</Text>
            <View className="ml-3 w-13" />
          </View>

          <SetRow setNumber="1" lbs="225" reps="10" active completed />
          <SetRow setNumber="2" lbs="225" reps="10" active completed />
          <SetRow setNumber="3" lbs="235" reps="0" muted />
          <SetRow setNumber="4" lbs="235" reps="-" muted />

          <View className="mt-4">
            <NeonButton label="ADD SET" variant="outline" className="h-14 w-full border-white/15 bg-transparent" />
          </View>
        </SurfaceCard>

        <SurfaceCard className="mt-8 px-5 py-5">
          <View className="flex-row items-start justify-between">
            <View>
              <Text className="font-mono text-[28px] tracking-[2px] text-white">LEG PRESS</Text>
              <Text className="mt-2 text-[18px] text-[#8A8A8A]">Target: 3 sets x 12-15 reps</Text>
            </View>
            <Ionicons name="ellipsis-horizontal" size={22} color="#8D8D8D" />
          </View>

          <View className="mt-6 flex-row items-center border-b border-white/10 pb-3">
            <Text className="w-9 font-mono text-[16px] tracking-[3px] text-[#8F8F8F]">SET</Text>
            <Text className="ml-3 flex-1 font-mono text-[16px] tracking-[3px] text-[#8F8F8F]">LBS</Text>
            <Text className="ml-3 flex-1 font-mono text-[16px] tracking-[3px] text-[#8F8F8F]">REPS</Text>
            <View className="ml-3 w-13" />
          </View>

          <SetRow setNumber="1" lbs="450" reps="-" muted />
        </SurfaceCard>

        <View className="mt-8">
          <NeonButton
            label="FINISH WORKOUT"
            icon={<Ionicons name="flag-outline" size={18} color="#0A0A0A" />}
            className="h-16 w-full"
          />
        </View>
      </ScrollView>
    </View>
  );
}
