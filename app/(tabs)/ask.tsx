import { useState, useRef, useCallback } from 'react';
import { View, FlatList, TextInput, Pressable, KeyboardAvoidingView, Platform, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { colors } from '@/src/constants/colors';
import { borders } from '@/src/constants/borders';
import { spacing } from '@/src/constants/spacing';
import { fontFamilies } from '@/src/constants/typography';
import { TiaText } from '@/src/components/ui/tia-text';
import { TiaChip } from '@/src/components/ui/tia-chip';
import type { ChatMessage } from '@/src/types/chat';

const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

export default function AskTiaScreen() {
  const insets = useSafeAreaInsets();
  const { t, i18n } = useTranslation();
  const flatListRef = useRef<FlatList>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'greeting',
      role: 'assistant',
      content: t('ask.greeting'),
      timestamp: Date.now(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const chipKeys = ['tacos', 'weekend', 'dinner', 'free', 'mezcal', 'hidden'] as const;

  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text.trim(),
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    try {
      if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
        // Demo mode: simulate response when no Supabase configured
        const demoResponse: ChatMessage = {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          content: getDemoResponse(text),
          timestamp: Date.now(),
        };
        setTimeout(() => {
          setMessages((prev) => [...prev, demoResponse]);
          setIsLoading(false);
        }, 1000);
        return;
      }

      const response = await fetch(`${SUPABASE_URL}/functions/v1/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({
          messages: [...messages, userMessage].map((m) => ({
            role: m.role,
            content: m.content,
          })),
          language: i18n.language,
        }),
      });

      const data = await response.json();

      const assistantMessage: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: data.content ?? 'Sorry, I had trouble thinking of a response. Try again!',
        timestamp: Date.now(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch {
      const errorMessage: ChatMessage = {
        id: `error-${Date.now()}`,
        role: 'assistant',
        content: t('common.error'),
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [messages, isLoading, i18n.language, t]);

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={0}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + spacing[8] }]}>
        <TiaText variant="label" size="xs" color={colors.ink} uppercase style={styles.eyebrow}>
          {t('ask.eyebrow')}
        </TiaText>
        <View style={styles.wordmark}>
          <TiaText variant="display" size="6xl" color={colors.tomato}>
            TIA
          </TiaText>
          <TiaText variant="display" size="6xl" color={colors.cobalt}>
            .
          </TiaText>
        </View>
        <View style={styles.onlineIndicator}>
          <View style={styles.greenDot} />
          <TiaText variant="body" size="xs" color={colors.ink}>
            {t('ask.online')}
          </TiaText>
        </View>
      </View>

      {/* Messages */}
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.messageList}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
        ListHeaderComponent={
          messages.length <= 1 ? (
            <View style={styles.chipsContainer}>
              {chipKeys.map((key) => (
                <TiaChip
                  key={key}
                  label={t(`ask.chips.${key}`)}
                  onPress={() => sendMessage(t(`ask.chips.${key}`))}
                  activeColor={colors.tomato}
                />
              ))}
            </View>
          ) : null
        }
        renderItem={({ item }) => (
          <View
            style={[
              styles.messageBubble,
              item.role === 'user' ? styles.userBubble : styles.tiaBubble,
            ]}>
            <TiaText
              variant="body"
              size="md"
              color={item.role === 'user' ? colors.cream : colors.ink}>
              {item.content}
            </TiaText>
          </View>
        )}
      />

      {isLoading && (
        <View style={[styles.messageBubble, styles.tiaBubble, styles.loadingBubble]}>
          <TiaText variant="body" size="md" color={colors.ink}>
            ...
          </TiaText>
        </View>
      )}

      {/* Input */}
      <View style={[styles.inputContainer, { paddingBottom: insets.bottom + spacing[8] }]}>
        <TextInput
          style={styles.input}
          value={inputText}
          onChangeText={setInputText}
          placeholder={t('ask.inputPlaceholder')}
          placeholderTextColor={colors.ink + '60'}
          multiline
          maxLength={500}
          onSubmitEditing={() => sendMessage(inputText)}
        />
        <Pressable
          style={[styles.sendButton, { opacity: inputText.trim() ? 1 : 0.4 }]}
          onPress={() => sendMessage(inputText)}
          disabled={!inputText.trim() || isLoading}>
          <TiaText variant="display" size="lg" color={colors.cream}>
            →
          </TiaText>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const getDemoResponse = (input: string): string => {
  const lower = input.toLowerCase();
  if (lower.includes('taco')) {
    return 'For the best tacos in San Miguel, you have to hit the stands on Calle Mesones late at night — that\'s where the magic happens. During the day, El Correo does solid traditional tacos for cheap. But honestly? The Thursday tianguis at Mercado de Abastos has the most authentic street tacos in town. Go hungry.';
  }
  if (lower.includes('mezcal')) {
    return 'Limón y Sal is THE spot — best mezcal selection in town, intimate vibe, bartenders who actually know their stuff. Ask for the mezcal flight. If you want something more casual, Dos Buhos in Guadalupe neighborhood is very local, very cheap. La Mezcalería is also excellent if you want to learn about the spirit.';
  }
  if (lower.includes('romantic') || lower.includes('dinner') || lower.includes('cena')) {
    return 'For a romantic dinner, Aperi is the move — farm-to-table tasting menu, intimate setting, best special occasion meal in town. Reserve ahead. If you want something more casual but still romantic, Parker & Vino is a gorgeous wine bar perfect for dates. And Trazo 1810 has an incredible courtyard setting.';
  }
  if (lower.includes('free') || lower.includes('gratis')) {
    return 'Best free things in San Miguel: Walk to Parroquia at sunset (non-negotiable). Explore Fábrica La Aurora galleries on the first Friday for free openings with wine. The Sunday organic market at Parque Juárez is free to browse. Thursday tianguis is free to wander. And just walking the cobblestone streets of Centro is honestly one of the best activities.';
  }
  return 'Great question! San Miguel has so much to offer. I\'d recommend starting at the Jardín Principal — it\'s the heart of the city. From there, walk to the Parroquia for sunset (trust me on this one). If you\'re hungry, Hecho en México has incredible mole, and Cumpanio is the best coffee spot in Centro. What specifically are you looking for? Food, drinks, culture, or adventure?';
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.cream,
  },
  header: {
    backgroundColor: colors.marigold,
    paddingHorizontal: spacing[20],
    paddingBottom: spacing[12],
  },
  eyebrow: {
    letterSpacing: 2,
  },
  wordmark: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  onlineIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[4],
    marginTop: spacing[4],
  },
  greenDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#22C55E',
  },
  messageList: {
    padding: spacing[16],
    paddingBottom: spacing[8],
    gap: spacing[12],
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing[8],
    marginBottom: spacing[16],
  },
  messageBubble: {
    padding: spacing[12],
    borderWidth: borders.width,
    borderRadius: borders.radius.md,
    maxWidth: '85%',
  },
  userBubble: {
    backgroundColor: colors.cobalt,
    borderColor: colors.cobalt,
    alignSelf: 'flex-end',
  },
  tiaBubble: {
    backgroundColor: colors.cream,
    borderColor: borders.color,
    alignSelf: 'flex-start',
  },
  loadingBubble: {
    marginHorizontal: spacing[16],
    marginBottom: spacing[8],
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: spacing[8],
    paddingHorizontal: spacing[16],
    paddingTop: spacing[8],
    borderTopWidth: borders.width,
    borderTopColor: borders.color,
    backgroundColor: colors.cream,
  },
  input: {
    flex: 1,
    borderWidth: borders.width,
    borderColor: borders.color,
    borderRadius: borders.radius.md,
    paddingHorizontal: spacing[12],
    paddingVertical: spacing[12],
    fontFamily: fontFamilies.body,
    fontSize: 15,
    color: colors.ink,
    maxHeight: 100,
    backgroundColor: colors.white,
  },
  sendButton: {
    width: 44,
    height: 44,
    backgroundColor: colors.tomato,
    borderWidth: borders.width,
    borderColor: borders.color,
    borderRadius: borders.radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
