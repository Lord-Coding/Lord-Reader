import BookCard, { BookCoverImage } from "@/components/BookCard";
import ScreenContainer from "@/components/ScreenContainer";
import SearchBar from "@/components/SearchBar";
import { Colors } from "@/constants/theme";
import { homeMockData, libraryBooks, matchesBookQuery, type HomeBook } from "@/constants/data";
import { useTheme } from "@/hooks/use-theme";
import { Ionicons } from "@expo/vector-icons";
import { useMemo, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import AppHeader from "@/components/AppHeader";

type ThemeColors = (typeof Colors)[keyof typeof Colors];

function matchesSelectedCategory(
  book: HomeBook,
  selectedCategory: string,
  favoriteIds: Set<string>,
) {
  return (
    selectedCategory === "Tous" ||
    (selectedCategory === "Favoris"
      ? favoriteIds.has(book.id)
      : book.format === selectedCategory)
  );
}

export default function HomeScreen() {
  const theme = useTheme()
  // const { mode, toggleTheme } = useThemeMode();
  const [searchVisible, setSearchVisible] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("Tous")
  const [favoriteIds, setFavoriteIds] = useState(
    () =>
      new Set(
        libraryBooks
          .filter((book) => book.isFavorite)
          .map((book) => book.id),
      ),
  )
  const query = searchQuery.trim().toLocaleLowerCase()

  const visibleRecentlyOpened = useMemo(
    () =>
      homeMockData.recentlyOpened.filter((book) => {
        return (
          matchesSelectedCategory(book, selectedCategory, favoriteIds) &&
          matchesBookQuery(book, query)
        );
      }),
    [favoriteIds, query, selectedCategory],
  )

  const visibleRecentlyAdded = useMemo(
    () =>
      homeMockData.recentlyAdded.filter(
        (book) =>
          matchesSelectedCategory(book, selectedCategory, favoriteIds) &&
          matchesBookQuery(book, query),
      ),
    [favoriteIds, query, selectedCategory],
  )
  const currentBookMatches = matchesSelectedCategory(
    homeMockData.currentlyReading,
    selectedCategory,
    favoriteIds,
  ) &&
  matchesBookQuery(homeMockData.currentlyReading, query);

  return (
    <ScreenContainer>
      <ScrollView style={styles.page} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <AppHeader searchVisible={searchVisible} onSearchPress={() => setSearchVisible((visible) => !visible)} />

          {searchVisible && (
            <View style={styles.search}>
              <SearchBar onClose={() => setSearchVisible(false)} />
            </View>
          )}

        <View style={styles.welcome}>
          <Text style={[styles.greeting, { color: theme.text }]}>
            Bonsoir, {homeMockData.firstName}
          </Text>
          <Text style={[styles.description, { color: theme.textSecondary }]}>
            Votre sanctuaire littéraire. Amplie de vos histoires préférées, accessibles partout et à tout moment.
          </Text>
        </View>

        {currentBookMatches ? (
          <View>
            <View
              style={[
                styles.featuredCard,
                { backgroundColor: theme.tabBar, borderColor: theme.border },
              ]}
            >
              <View style={styles.featuredTop}>
                <BookCoverImage
                  book={homeMockData.currentlyReading}
                  style={styles.featuredCover}
                />
                <View style={styles.featuredDetails}>
                  <Text
                    style={[styles.featuredTitle, { color: theme.text }]}
                    numberOfLines={2}
                  >
                    {homeMockData.currentlyReading.title}
                  </Text>
                  <Text
                    style={[
                      styles.featuredAuthor,
                      { color: theme.textSecondary },
                    ]}
                    numberOfLines={1}
                  >
                    {homeMockData.currentlyReading.author}
                  </Text>
                  <View style={styles.progressLabels}>
                    <Text style={[styles.progressValue, { color: theme.text }]}>
                      {homeMockData.currentlyReading.progress}% lu
                    </Text>
                    <Text
                      style={[
                        styles.progressHint,
                        { color: theme.textSecondary },
                      ]}
                    >
                      Reste env. {homeMockData.currentlyReading.remainingTime}
                    </Text>
                  </View>
                  <ProgressBar
                    progress={homeMockData.currentlyReading.progress}
                    theme={theme}
                  />
                  <Text
                    style={[
                      styles.pageProgress,
                      { color: theme.textSecondary },
                    ]}
                    numberOfLines={1}
                  >
                    Page {homeMockData.currentlyReading.currentPage} sur{" "}
                    {homeMockData.currentlyReading.totalPages} · Chapitre{" "}
                    {homeMockData.currentlyReading.chapter}
                  </Text>
                </View>
              </View>
              <View
                style={[
                  styles.featuredDivider,
                  { backgroundColor: theme.border },
                ]}
              />
              <View style={styles.featuredActions}>
                <View
                  style={[
                    styles.resumeButton,
                    { backgroundColor: theme.primary },
                  ]}
                >
                  <Ionicons name="book-outline" size={19} color={theme.white} />
                  <Text style={[styles.resumeText, { color: theme.white }]}>
                    Reprendre la lecture
                  </Text>
                </View>
                <View
                  style={[
                    styles.listButton,
                    { backgroundColor: theme.background },
                  ]}
                >
                  <Ionicons
                    name="list-outline"
                    size={21}
                    color={theme.text}
                  />
                </View>
              </View>
            </View>
          </View>
        ) : null}

        <View style={styles.section}>
          <SectionHeading
            title="Récemment ouverts"
            theme={theme}
          />
          {visibleRecentlyOpened.length > 0 ? (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.recentScroll}
            >
              {visibleRecentlyOpened.slice(0, 6).map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  variant="grid"
                  style={styles.homeRecentCard}
                />
              ))}
            </ScrollView>
          ) : (
            <EmptyMessage
              message="Aucun ouvrage ne correspond à cette recherche."
              theme={theme}
            />
          )}
        </View>

        <View style={styles.section}>
          <SectionHeading
            title="Ajouts récents"
            theme={theme}
          />
          {visibleRecentlyAdded.length > 0 ? (
            <View style={styles.addedList}>
              {visibleRecentlyAdded.slice(0, 8).map((book) => (
                <BookCard key={book.id} book={book} variant="list" />
              ))}
            </View>
          ) : (
            <EmptyMessage
              message="Aucun ajout ne correspond à cette recherche."
              theme={theme}
            />
          )}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

function SectionHeading({
  title,
  action,
  theme,
}: {
  title: string;
  action?: string;
  theme: ThemeColors;
}) {
  return (
    <View style={styles.sectionHeading}>
      <View style={styles.sectionTitleRow}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>{title}</Text>
      </View>
      <Text style={[styles.sectionAction, { color: theme.textSecondary }]}>
        {action}
      </Text>
    </View>
  );
}

function ProgressBar({
  progress,
  theme,
}: {
  progress: number;
  theme: ThemeColors;
}) {
  return (
    <View style={[styles.progressTrack, { backgroundColor: theme.border }]}>
      <View
        style={[
          styles.progressFill,
          { backgroundColor: theme.primary, width: `${progress}%` },
        ]}
      />
    </View>
  );
}

function EmptyMessage({
  message,
  theme,
}: {
  message: string;
  theme: ThemeColors;
}) {
  return (
    <Text style={[styles.emptyMessage, { color: theme.textSecondary }]}>
      {message}
    </Text>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
  },
  content: {
    paddingBottom: 130,
  },
  welcome: {
    marginBottom: 8,
    marginHorizontal: 8,
  },
  greeting: {
    fontSize: 30,
    lineHeight: 36,
    fontWeight: "800",
    letterSpacing: -0.5,
    marginBottom: 2,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
  },
  search: {
    marginBottom: 12,
  },
  section: {
    marginTop: 25,
  },
  sectionHeading: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 11,
    gap: 8,
  },
  sectionTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
  },
  sectionAction: {
    fontSize: 10,
    fontWeight: "600",
  },
  featuredCard: {
    marginVertical: 16,
    borderRadius: 20,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 14,
  },
  featuredTop: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 13,
  },
  featuredDetails: {
    flex: 1,
    minWidth: 0,
    paddingTop: 1,
  },
  featuredCover: {
    width: 91,
    height: 132,
    borderRadius: 9,
    flexShrink: 0,
  },
  activeBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 13,
    marginBottom: 7,
  },
  activeBadgeText: {
    fontSize: 9,
    fontWeight: "800",
  },
  featuredTitle: {
    fontSize: 17,
    lineHeight: 21,
    fontWeight: "700",
  },
  featuredAuthor: {
    fontSize: 12,
    marginTop: 3,
    marginBottom: 12,
  },
  progressLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 4,
    marginBottom: 5,
  },
  progressValue: {
    fontSize: 11,
    fontWeight: "700",
  },
  progressHint: {
    fontSize: 10,
  },
  progressTrack: {
    width: "100%",
    height: 5,
    borderRadius: 5,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 5,
  },
  pageProgress: {
    fontSize: 10,
    marginTop: 6,
  },
  bookmarkButton: {
    padding: 4,
    marginTop: 1,
    marginRight: -4,
  },
  featuredDivider: {
    height: StyleSheet.hairlineWidth,
    marginTop: 13,
    marginBottom: 11,
  },
  featuredActions: {
    flexDirection: "row",
    gap: 9,
  },
  resumeButton: {
    flex: 1,
    minHeight: 43,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  resumeText: {
    fontSize: 13,
    fontWeight: "700",
  },
  listButton: {
    width: 43,
    height: 43,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  recentScroll: {
    flexDirection: "row",
    gap: 10,
  },
  homeRecentCard: {
    width: 142,
  },
  emptyMessage: {
    padding: 14,
    borderRadius: 13,
    backgroundColor: "transparent",
    fontSize: 12,
  },
  addedList: {
    gap: 9,
  },
  privacyCard: {
    flexDirection: "row",
    gap: 11,
    borderRadius: 18,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 14,
    marginTop: 26,
  },
  privacyIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  privacyContent: {
    flex: 1,
    minWidth: 0,
  },
  privacyTitle: {
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 3,
  },
  privacyText: {
    fontSize: 12,
    lineHeight: 18,
  },
  importButton: {
    minHeight: 38,
    borderRadius: 10,
    marginTop: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  importText: {
    fontSize: 13,
    fontWeight: "700",
  },
  formatsText: {
    fontSize: 9,
    textAlign: "center",
    marginTop: 5,
  },
});
