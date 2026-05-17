import type { ReactNode } from 'react';
import { Text, View } from 'react-native';

type NeonButtonProps = {
  label: string;
  icon?: ReactNode;
  variant?: 'filled' | 'outline';
  className?: string;
};

export function NeonButton({ label, icon, variant = 'filled', className = '' }: NeonButtonProps) {
  const filled = variant === 'filled';

  return (
    <View
      className={`flex-row items-center justify-center rounded-full border px-5 ${filled ? 'border-[#39FF14] bg-[#39FF14]' : 'border-white/25 bg-transparent'} ${className}`}
    >
      {icon ? <View className="mr-2">{icon}</View> : null}
      <Text className={`font-mono text-[15px] tracking-[2.5px] ${filled ? 'text-[#0A0A0A]' : 'text-[#C6D1C0]'}`}>
        {label}
      </Text>
    </View>
  );
}
