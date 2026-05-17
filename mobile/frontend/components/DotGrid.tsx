import { View } from 'react-native';

const dots = Array.from({ length: 180 });

type DotGridProps = {
  className?: string;
};

export function DotGrid({ className = '' }: DotGridProps) {
  return (
    <View pointerEvents="none" className={`absolute inset-0 flex-row flex-wrap content-start px-4 pt-4 ${className}`}>
      {dots.map((_, index) => (
        <View key={index} style={{ margin: 8 }} className="h-0.5 w-0.5 rounded-full bg-[#245824]" />
      ))}
    </View>
  );
}
