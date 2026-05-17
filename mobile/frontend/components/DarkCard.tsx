import { View } from 'react-native';

interface DarkCardProps {
  children: React.ReactNode;
  className?: string;
}

export default function DarkCard({ children, className = '' }: DarkCardProps) {
  return (
    <View className={`rounded-2xl border border-gray-800 bg-gray-900 p-5 ${className}`}>
      {children}
    </View>
  );
}
