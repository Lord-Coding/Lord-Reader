import ScreenContainer from "@/components/ScreenContainer";
import { libraryBooks } from "@/constants/data";
import { useTheme, useThemeMode } from "@/hooks/use-theme";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from "react-native";

export default function SettingsSreen() {
  const theme = useTheme();
  const { mode, toggleTheme } = useThemeMode();
  const [showReadingProgress, setShowReadingProgress] = useState(true);
  const [readingReminders, setReadingReminders] = useState(false);
  const readingBooks = libraryBooks.filter(
    (book) => (book.progress ?? 0) > 0,
  ).length;

  return (
    <ScreenContainer>
      <ScrollView
        style={styles.page}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.eyebrow, { color: theme.primary }]}>
          PERSONNALISATION
        </Text>
        <Text style={[styles.title, { color: theme.text }]}>Paramètres</Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
          Ajustez LordReader à votre façon de lire.
        </Text>

        <View
          style={[
            styles.summaryCard,
            { backgroundColor: theme.tabBar, borderColor: theme.border },
          ]}
        >
          <View
            style={[
              styles.summaryIcon,
              { backgroundColor: theme.secondary },
            ]}
          >
            <Ionicons name="phone-portrait-outline" size={22} color={theme.primary} />
          </View>
          <View style={styles.summaryContent}>
            <Text style={[styles.summaryTitle, { color: theme.text }]}>
              Votre espace de lecture
            </Text>
            <Text style={[styles.summarySubtitle, { color: theme.textSecondary }]}>
              Privé · Stocké sur cet appareil
            </Text>
            <View
              style={[
                styles.storageTrack,
                { backgroundColor: theme.border },
              ]}
            >
              <View
                style={[
                  styles.storageFill,
                  {
                    backgroundColor: theme.primary,
                    width: `${Math.min((libraryBooks.length / 50) * 100, 100)}%`,
                  },
                ]}
              />
            </View>
            <Text style={[styles.storageLabel, { color: theme.textSecondary }]}>
              {libraryBooks.length} livres · Limite de démonstration : 50
            </Text>
          </View>
        </View>

        <SettingsSection title="Apparence" theme={theme}>
          <SettingRow
            icon={mode === "dark" ? "moon-outline" : "sunny-outline"}
            title="Thème sombre"
            subtitle="Choisir le confort visuel de l'application"
            theme={theme}
            control={
              <Switch
                accessibilityLabel="Activer le thème sombre"
                value={mode === "dark"}
                onValueChange={toggleTheme}
                trackColor={{ false: theme.border, true: theme.primary }}
                thumbColor={theme.white}
              />
            }
          />
        </SettingsSection>

        <SettingsSection title="Lecture" theme={theme}>
          <SettingRow
            icon="stats-chart-outline"
            title="Progression de lecture"
            subtitle="Afficher l'avancement sur les couvertures"
            theme={theme}
            control={
              <Switch
                accessibilityLabel="Afficher la progression de lecture"
                value={showReadingProgress}
                onValueChange={setShowReadingProgress}
                trackColor={{ false: theme.border, true: theme.primary }}
                thumbColor={theme.white}
              />
            }
          />
          <SettingRow
            icon="notifications-outline"
            title="Rappels de lecture"
            subtitle="Recevoir un rappel quotidien pour lire"
            theme={theme}
            control={
              <Switch
                accessibilityLabel="Activer les rappels de lecture"
                value={readingReminders}
                onValueChange={setReadingReminders}
                trackColor={{ false: theme.border, true: theme.primary }}
                thumbColor={theme.white}
              />
            }
            last
          />
        </SettingsSection>

        <SettingsSection title="Stockage et confidentialité" theme={theme}>
          <SettingRow
            icon="cloud-offline-outline"
            title="Mode hors-ligne"
            subtitle="Vos fichiers restent sur votre appareil"
            theme={theme}
            control={
              <View style={[styles.enabledBadge, { backgroundColor: theme.secondary }]}>
                <Text style={[styles.enabledText, { color: theme.primary }]}>
                  ACTIF
                </Text>
              </View>
            }
          />
          <SettingRow
            icon="document-text-outline"
            title="Formats pris en charge"
            subtitle="EPUB et PDF"
            theme={theme}
            control={
              <Ionicons
                name="chevron-forward"
                size={18}
                color={theme.inactive}
              />
            }
            last
          />
        </SettingsSection>

        <SettingsSection title="À propos" theme={theme}>
          <SettingRow
            icon="book-outline"
            title="LordReader"
            subtitle="Votre bibliothèque, en toute liberté."
            theme={theme}
            control={
              <Text style={[styles.version, { color: theme.textSecondary }]}>
                v1.0.0
              </Text>
            }
            last
          />
        </SettingsSection>

        <View style={styles.footer}>
          <Ionicons name="lock-closed-outline" size={14} color={theme.primary} />
          <Text style={[styles.footerText, { color: theme.textSecondary }]}>
            {readingBooks} lecture{readingBooks > 1 ? "s" : ""} en cours ·
            Aucune donnée envoyée dans le cloud
          </Text>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

function SettingsSection({
  title,
  theme,
  children,
}: {
  title: string;
  theme: ReturnType<typeof useTheme>;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.section}>
      <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>
        {title}
      </Text>
      <View
        style={[
          styles.sectionCard,
          { backgroundColor: theme.tabBar, borderColor: theme.border },
        ]}
      >
        {children}
      </View>
    </View>
  );
}

function SettingRow({
  icon,
  title,
  subtitle,
  theme,
  control,
  last = false,
}: {
  icon: React.ComponentProps<typeof Ionicons>["name"];
  title: string;
  subtitle: string;
  theme: ReturnType<typeof useTheme>;
  control: React.ReactNode;
  last?: boolean;
}) {
  return (
    <View
      style={[
        styles.settingRow,
        {
          borderBottomColor: theme.border,
          borderBottomWidth: last ? 0 : StyleSheet.hairlineWidth,
        },
      ]}
    >
      <View
        style={[
          styles.settingIcon,
          { backgroundColor: theme.secondary },
        ]}
      >
        <Ionicons name={icon} size={18} color={theme.primary} />
      </View>
      <View style={styles.settingCopy}>
        <Text style={[styles.settingTitle, { color: theme.text }]}>{title}</Text>
        <Text
          style={[styles.settingSubtitle, { color: theme.textSecondary }]}
          numberOfLines={2}
        >
          {subtitle}
        </Text>
      </View>
      {control}
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
  },
  content: {
    paddingTop: 10,
    paddingBottom: 130,
  },
  eyebrow: {
    fontSize: 10,
    letterSpacing: 1,
    fontWeight: "800",
    marginBottom: 5,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
  },
  subtitle: {
    fontSize: 13,
    marginTop: 5,
    marginBottom: 20,
  },
  summaryCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    borderRadius: 17,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 14,
    marginBottom: 22,
  },
  summaryIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  summaryContent: {
    flex: 1,
    minWidth: 0,
  },
  summaryTitle: {
    fontSize: 14,
    fontWeight: "700",
  },
  summarySubtitle: {
    fontSize: 11,
    marginTop: 3,
  },
  storageTrack: {
    height: 6,
    borderRadius: 6,
    overflow: "hidden",
    marginTop: 11,
  },
  storageFill: {
    height: "100%",
    borderRadius: 6,
  },
  storageLabel: {
    fontSize: 10,
    marginTop: 5,
  },
  section: {
    marginBottom: 19,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 8,
  },
  sectionCard: {
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 12,
  },
  settingRow: {
    minHeight: 69,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 10,
  },
  settingIcon: {
    width: 35,
    height: 35,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  settingCopy: {
    flex: 1,
    minWidth: 0,
  },
  settingTitle: {
    fontSize: 12,
    fontWeight: "700",
  },
  settingSubtitle: {
    fontSize: 10,
    lineHeight: 14,
    marginTop: 3,
  },
  enabledBadge: {
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 5,
  },
  enabledText: {
    fontSize: 9,
    fontWeight: "800",
  },
  version: {
    fontSize: 11,
    fontWeight: "600",
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    marginTop: 2,
  },
  footerText: {
    fontSize: 10,
    textAlign: "center",
  },
});
