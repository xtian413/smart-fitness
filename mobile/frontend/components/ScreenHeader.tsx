import { Ionicons } from '@expo/vector-icons';
import type { ReactNode } from 'react';
import { Text, View } from 'react-native';

type ScreenHeaderProps = {
  title: string;
  rightContent?: ReactNode;
  leftIcon?: keyof typeof Ionicons.glyphMap;
};

export function ScreenHeader({ title, rightContent, leftIcon = 'flash-outline' }: ScreenHeaderProps) {
  return (
    <View className="relative h-[76px] flex-row items-center border-b border-white/10 bg-[#111111] px-5">
      <View className="w-10 items-start justify-center">
        <Ionicons name={leftIcon} size={28} color="#39FF14" />
      </View>

      <Text className="absolute left-0 right-0 text-center font-mono text-[18px] tracking-[3px] text-[#39FF14]">
        {title}
      </Text>

      <View className="w-10 items-end justify-center">{rightContent}</View>
    </View>
  );
}
