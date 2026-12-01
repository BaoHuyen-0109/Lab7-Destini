import React, { useCallback, useMemo, useRef, useState } from 'react';
import {
  Animated,
  ImageBackground,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { ChoiceButton } from '../components/ChoiceButton';
import { Visibility } from '../components/Visibility';
import { STORY_DATA } from '../constants/storyData';
import { COLORS } from '../constants/theme';
import { ChoiceNumber, StoryBrain } from '../models/StoryBrain';

// Metro requires static require() paths so the background asset bundles for Expo Go.
const BACKGROUND_IMAGE = require('../../assets/images/background.png');
const DOUBLE_TAP_GUARD_MS = 180;

/**
 * Main Lab 7 Destini interactive story screen with branching choices,
 * background artwork, and Visibility-controlled choice buttons.
 */
export function DestiniScreen() {
  const storyBrain = useMemo(() => new StoryBrain(STORY_DATA), []);
  const totalEndings = useMemo(() => storyBrain.getTotalEndingsCount(), [storyBrain]);

  const [storyNumber, setStoryNumber] = useState<number>(() =>
    storyBrain.getStoryNumber()
  );
  const [discoveredEndings, setDiscoveredEndings] = useState<number[]>([]);

  const insets = useSafeAreaInsets();
  const [fadeAnim] = useState(() => new Animated.Value(1));
  const [slideAnim] = useState(() => new Animated.Value(0));
  const lastActionTimeRef = useRef(0);

  const storyText = storyBrain.getStory(storyNumber);
  const choice1Text = storyBrain.getChoice1(storyNumber);
  const choice2Text = storyBrain.getChoice2(storyNumber);
  const shouldShowChoice2 = storyBrain.buttonShouldBeVisible(storyNumber);
  const isEnding = storyBrain.isEnding(storyNumber);

  const animateStoryTransition = useCallback(() => {
    fadeAnim.stopAnimation();
    slideAnim.stopAnimation();
    fadeAnim.setValue(0.15);
    slideAnim.setValue(12);

    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 240,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 240,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  const triggerHaptic = useCallback((willBeEnding: boolean, wasEnding: boolean) => {
    if (Platform.OS === 'web') {
      return;
    }

    if (wasEnding) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    } else if (willBeEnding) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning).catch(
        () => {}
      );
    } else {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
    }
  }, []);

  const handleChoice = useCallback(
    (choiceNumber: ChoiceNumber) => {
      const now = Date.now();
      if (now - lastActionTimeRef.current < DOUBLE_TAP_GUARD_MS) {
        return;
      }
      lastActionTimeRef.current = now;

      const wasEnding = storyBrain.isEnding(storyNumber);
      const nextIndex = storyBrain.nextStory(choiceNumber);
      const willBeEnding = storyBrain.isEnding(nextIndex);

      triggerHaptic(willBeEnding, wasEnding);

      if (willBeEnding) {
        setDiscoveredEndings((prev) =>
          prev.includes(nextIndex) ? prev : [...prev, nextIndex]
        );
      }

      setStoryNumber(nextIndex);
      animateStoryTransition();
    },
    [animateStoryTransition, storyBrain, storyNumber, triggerHaptic]
  );

  const handleQuickRestart = useCallback(() => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    }

    storyBrain.restart();
    setStoryNumber(storyBrain.getStoryNumber());
    animateStoryTransition();
  }, [animateStoryTransition, storyBrain]);

  return (
    <View style={styles.root}>
      <ImageBackground
        source={BACKGROUND_IMAGE}
        resizeMode="cover"
        style={styles.background}
      >
        <View
          style={[
            styles.overlay,
            {
              paddingTop: Math.max(insets.top, 14),
              paddingBottom: Math.max(insets.bottom, 20),
              paddingLeft: Math.max(insets.left, 20),
              paddingRight: Math.max(insets.right, 20),
            },
          ]}
        >
          <View style={styles.header}>
            <View style={styles.brandBadge}>
              <MaterialIcons
                name="auto-stories"
                size={18}
                color={COLORS.textMuted}
              />
              <Text style={styles.brandText}>Destini</Text>
            </View>

            <View style={styles.headerRight}>
              <View style={styles.progressBadge}>
                <Text style={styles.progressText}>
                  Kết thúc: {discoveredEndings.length}/{totalEndings}
                </Text>
              </View>

              {storyNumber !== 0 && !isEnding ? (
                <Pressable
                  onPress={handleQuickRestart}
                  accessibilityRole="button"
                  accessibilityLabel="Bắt đầu lại từ đầu"
                  style={({ pressed }) => [
                    styles.resetIconButton,
                    pressed && styles.resetIconButtonPressed,
                  ]}
                >
                  <MaterialIcons
                    name="replay"
                    size={18}
                    color={COLORS.textPrimary}
                  />
                </Pressable>
              ) : null}
            </View>
          </View>

          <ScrollView
            style={styles.storyScroll}
            contentContainerStyle={styles.storyScrollContent}
            showsVerticalScrollIndicator={false}
          >
            <Animated.View
              style={[
                styles.storyContent,
                {
                  opacity: fadeAnim,
                  transform: [{ translateY: slideAnim }],
                },
              ]}
            >
              {isEnding ? (
                <View style={styles.endingPill}>
                  <MaterialIcons
                    name="flag"
                    size={14}
                    color={COLORS.endingAccent}
                  />
                  <Text style={styles.endingPillText}>KẾT THÚC CÂU CHUYỆN</Text>
                </View>
              ) : null}

              <Text style={styles.storyText}>{storyText}</Text>
            </Animated.View>
          </ScrollView>

          <View style={styles.actionsArea}>
            <ChoiceButton
              label={choice1Text}
              backgroundColor={COLORS.choice1Red}
              pressedColor={COLORS.choice1RedPressed}
              iconName={isEnding ? 'replay' : undefined}
              accessibilityLabel={
                isEnding ? 'Bắt đầu lại câu chuyện' : `Lựa chọn 1: ${choice1Text}`
              }
              onPress={() => handleChoice(1)}
            />

            <Visibility visible={shouldShowChoice2}>
              <ChoiceButton
                label={choice2Text}
                backgroundColor={COLORS.choice2Blue}
                pressedColor={COLORS.choice2BluePressed}
                accessibilityLabel={`Lựa chọn 2: ${choice2Text}`}
                onPress={() => handleChoice(2)}
              />
            </Visibility>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.backgroundFallback,
  },
  background: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: COLORS.backdropScrim,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 4,
    paddingBottom: 10,
  },
  brandBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  brandText: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  progressBadge: {
    backgroundColor: COLORS.badgeBackground,
    borderWidth: 1,
    borderColor: COLORS.badgeBorder,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  progressText: {
    color: COLORS.textMuted,
    fontSize: 12,
    fontWeight: '600',
  },
  resetIconButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.badgeBackground,
    borderWidth: 1,
    borderColor: COLORS.badgeBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resetIconButtonPressed: {
    opacity: 0.72,
  },
  storyScroll: {
    flex: 1,
  },
  storyScrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingVertical: 16,
  },
  storyContent: {
    gap: 14,
  },
  endingPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255, 213, 79, 0.14)',
    borderWidth: 1,
    borderColor: 'rgba(255, 213, 79, 0.4)',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  endingPillText: {
    color: COLORS.endingAccent,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  storyText: {
    color: COLORS.textPrimary,
    fontSize: 22,
    lineHeight: 33,
    fontWeight: '500',
    textAlign: 'left',
    textShadowColor: 'rgba(0, 0, 0, 0.55)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  actionsArea: {
    gap: 14,
    paddingTop: 14,
  },
});
