import type { ReactNode } from 'react';
import { StyleSheet, View, type ViewProps } from 'react-native';

type SurfaceCardProps = ViewProps & {
  children: ReactNode;
};

export function SurfaceCard({ children, style, className = '', ...props }: SurfaceCardProps & { className?: string }) {
  return (
    <View
      {...props}
      className={`rounded-[28px] border border-white/10 bg-[#1A1A1A] ${className}`}
      style={[styles.shadow, style]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  shadow: {
    shadowColor: '#000',
    shadowOpacity: 0.55,
    shadowRadius: 20,
    shadowOffset: {
      width: 0,
      height: 12,
    },
    elevation: 10,
  },
});
