import React, { ComponentProps, useState } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { COLORS } from '../constants/theme';

type MaterialIconName = ComponentProps<typeof MaterialIcons>['name'];

interface ChoiceButtonProps {
  label: string;
  backgroundColor: string;
  pressedColor: string;
  onPress: () => void;
  iconName?: MaterialIconName;
  accessibilityLabel?: string;
  accessibilityHint?: string;
}

/**
 * Full-width story decision button with spring press feedback and multiline support.
 */
export function ChoiceButton({
  label,
  backgroundColor,
  pressedColor,
  onPress,
  iconName,
  accessibilityLabel,
  accessibilityHint,
}: ChoiceButtonProps) {
  const [scaleAnim] = useState(() => new Animated.Value(1));

  const animateScale = (toValue: number) => {
    Animated.spring(scaleAnim, {
      toValue,
      useNativeDriver: true,
      speed: 42,
      bounciness: 0,
    }).start();
  };

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <Pressable
        onPress={onPress}
        onPressIn={() => animateScale(0.975)}
        onPressOut={() => animateScale(1)}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel ?? label}
        accessibilityHint={accessibilityHint}
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: pressed ? pressedColor : backgroundColor },
        ]}
      >
        <View style={styles.contentRow}>
          {iconName ? (
            <MaterialIcons
              name={iconName}
              size={20}
              color={COLORS.textPrimary}
              style={styles.icon}
            />
          ) : null}
          <Text style={styles.label}>{label}</Text>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 66,
    borderRadius: 10,
    paddingHorizontal: 18,
    paddingVertical: 14,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.32,
    shadowRadius: 6,
    elevation: 4,
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    marginRight: 8,
  },
  label: {
    flexShrink: 1,
    color: COLORS.textPrimary,
    fontSize: 17,
    lineHeight: 23,
    fontWeight: '600',
    textAlign: 'center',
  },
});
