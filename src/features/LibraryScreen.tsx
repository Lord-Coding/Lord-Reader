import BookCard from "@/components/BookCard";
import ScreenContainer from "@/components/ScreenContainer";
import SearchBar from "@/components/SearchBar";
import { libraryBooks, matchesBookQuery } from "@/constants/data";
import { useTheme } from "@/hooks/use-theme";
import { Ionicons } from "@expo/vector-icons";
import { useMemo, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { RipplePressable } from "@/components/RipplePressable";

type ViewMode = "grid" | "list";
type LibraryFilter = "Tous" | "EPUB" | "PDF" | "Favoris";

const filters: LibraryFilter[] = ["Tous", "EPUB", "PDF", "Favoris"];

export default function LibraryScreen() {
  const theme = useTheme();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<LibraryFilter>("Tous");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const normalizedQuery = query.trim();

  const filteredBooks = useMemo(
    () =>
      libraryBooks.filter((book) => {
        const matchesFilter =
          filter === "Tous" ||
          (filter === "Favoris"
            ? Boolean(book.isFavorite)
            : book.format === filter);
        return matchesFilter && matchesBookQuery(book, normalizedQuery);
      }),
    [filter, normalizedQuery],
  );

  return (
    <ScreenContainer>
      <ScrollView
        style={styles.page}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <View>
            <Text style={[styles.title, { color: theme.text }]}>
              Bibliothèque
            </Text>
            <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
              {libraryBooks.length} ouvrages gardés sur cet appareil
            </Text>
          </View>
        </View>

        <SearchBar
          placeholder="Rechercher un livre ou auteur..."
          value={query}
          onChangeText={setQuery}
        />

        <View style={styles.toolbar}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filters}
          >
            {filters.map((item) => {
              const selected = filter === item;
              return (
                <RipplePressable
                  key={item}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  onPress={() => setFilter(item)}
                  style={[
                    styles.filter,
                    {
                      backgroundColor: selected
                        ? theme.primary
                        : theme.tabBar,
                      borderColor: selected ? theme.primary : theme.border,
                    },
                  ]}
                >
                  {item === "Favoris" ? (
                    <Ionicons
                      name="heart"
                      size={13}
                      color={selected ? theme.white : theme.textSecondary}
                    />
                  ) : null}
                  <Text
                    style={[
                      styles.filterText,
                      { color: selected ? theme.white : theme.textSecondary },
                    ]}
                  >
                    {item}
                  </Text>
                </RipplePressable>
              );
            })}
          </ScrollView>

          <View
            style={[
              styles.viewToggle,
              { backgroundColor: theme.tabBar, borderColor: theme.border },
            ]}
          >
            {(["grid", "list"] as const).map((mode) => (
              <RipplePressable
                key={mode}
                accessibilityRole="button"
                accessibilityLabel={
                  mode === "grid" ? "Affichage en grille" : "Affichage en liste"
                }
                accessibilityState={{ selected: viewMode === mode }}
                onPress={() => setViewMode(mode)}
                style={[
                  styles.viewButton,
                  viewMode === mode && { backgroundColor: theme.secondary },
                ]}
              >
                <Ionicons
                  name={mode === "grid" ? "grid-outline" : "list-outline"}
                  size={17}
                  color={viewMode === mode ? theme.primary : theme.inactive}
                />
              </RipplePressable>
            ))}
          </View>
        </View>

        {filteredBooks.length > 0 ? (
          <View
            style={[
              styles.books,
              viewMode === "grid" ? styles.grid : styles.list,
            ]}
          >
            {filteredBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                variant={viewMode}
                style={viewMode === "grid" ? styles.gridCard : styles.listCard}
              />
            ))}
          </View>
        ) : (
          <View
            style={[
              styles.emptyState,
              { backgroundColor: theme.tabBar, borderColor: theme.border },
            ]}
          >
            <Ionicons
              name="search-outline"
              size={24}
              color={theme.textSecondary}
            />
            <Text style={[styles.emptyTitle, { color: theme.text }]}>
              Aucun ouvrage trouvé
            </Text>
            <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
              Modifiez votre recherche ou choisissez un autre filtre.
            </Text>
          </View>
        )}
      </ScrollView>
    </ScreenContainer>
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
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  eyebrow: {
    fontSize: 10,
    letterSpacing: 1,
    fontWeight: "800",
    marginBottom: 5,
  },
  title: {
    fontSize: 27,
    fontWeight: "800",
  },
  subtitle: {
    fontSize: 12,
    marginTop: 4,
  },
  countBadge: {
    minWidth: 48,
    height: 43,
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    paddingHorizontal: 10,
  },
  countText: {
    fontSize: 13,
    fontWeight: "800",
  },
  toolbar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 14,
    marginBottom: 16,
  },
  filters: {
    gap: 7,
  },
  filter: {
    minHeight: 32,
    borderRadius: 18,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 11,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  filterText: {
    fontSize: 10,
    fontWeight: "700",
  },
  viewToggle: {
    flexDirection: "row",
    borderRadius: 10,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 3,
  },
  viewButton: {
    width: 30,
    height: 28,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 7,
  },
  books: {
    gap: 10,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  list: {
    flexDirection: "column",
  },
  gridCard: {
    width: "48%",
    marginBottom: 4,
  },
  listCard: {
    width: "100%",
  },
  emptyState: {
    alignItems: "center",
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 24,
    marginTop: 8,
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: "700",
    marginTop: 10,
  },
  emptyText: {
    fontSize: 12,
    textAlign: "center",
    lineHeight: 18,
    marginTop: 4,
  },
});
