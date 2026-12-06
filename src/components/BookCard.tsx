import { useTheme } from "@/hooks/use-theme";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import type { HomeBook } from "@/constants/data";

type BookCardProps = {
  book: HomeBook;
  variant: "grid" | "list";
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
};

export function BookCoverImage({
  book,
  style,
}: {
  book: HomeBook;
  style: StyleProp<ViewStyle>;
}) {
  const theme = useTheme();
  const [hasError, setHasError] = useState(false);

  return (
    <View style={[styles.cover, { backgroundColor: theme.secondary }, style]}>
      {hasError ? (
        <View style={styles.coverFallback}>
          <Ionicons name="book-outline" size={26} color={theme.primary} />
        </View>
      ) : (
        <Image
          accessibilityLabel={`Couverture de ${book.title}`}
          source={{ uri: book.coverUrl }}
          contentFit="cover"
          transition={150}
          onError={() => setHasError(true)}
          style={styles.image}
        />
      )}
    </View>
  );
}

export default function BookCard({
  book,
  variant,
  onPress,
  style,
}: BookCardProps) {
  const theme = useTheme();
  const progress = book.progress ?? 0;
  const isGrid = variant === "grid";

  return (
    <Pressable
      accessibilityRole={onPress ? "button" : undefined}
      accessibilityLabel={`${book.title}, ${book.author}, ${book.format}`}
      onPress={onPress}
      style={[
        styles.card,
        isGrid ? styles.gridCard : styles.listCard,
        { backgroundColor: theme.tabBar, borderColor: theme.border },
        style,
      ]}
    >
      <View style={[styles.coverWrap, isGrid ? styles.gridCover : styles.listCover, {backgroundColor: theme.danger}]}>
        <BookCoverImage book={book} style={styles.coverImage} />
        {isGrid ? (
          <Text
            style={[
              styles.formatBadge,
              {
                backgroundColor:
                  book.format === "PDF" ? theme.danger : theme.inactive,
                color: theme.white,
              },
            ]}
          >
            {book.format}
          </Text>
        ) : null}
        {book.isFavorite ? (
          <View style={[styles.favoriteBadge, { backgroundColor: theme.inactive }]}>
            <Ionicons name="heart" size={16} color={theme.danger} />
          </View>
        ) : null}
      </View>
      <View style={styles.details}>
        <View style={styles.titleRow}>
          <Text
            style={[styles.title, { color: theme.text }]}
            numberOfLines={1}
          >
            {book.title}
          </Text>
          {!isGrid ? (
            <Text
              style={[
                styles.listFormatBadge,
                { backgroundColor: book.format === "PDF" ? theme.danger : theme.inactive, color:  theme.white },
              ]}
            >
              {book.format}
            </Text>
          ) : null}
        </View>
        <Text
          style={[styles.author, { color: theme.textSecondary }]}
          numberOfLines={1}
        >
          {book.author}
        </Text>
        <View style={styles.progressLabels}>
          <Text style={[styles.progressValue, { color: theme.text }]}>
            {progress}%
          </Text>
          <Text
            style={[styles.status, { color: theme.textSecondary }]}
            numberOfLines={1}
          >
            {book.fileSize}
          </Text>
        </View>
        <View style={[styles.progressTrack, { backgroundColor: theme.border }]}>
          <View
            style={[
              styles.progressFill,
              { backgroundColor: theme.primary, width: `${progress}%` },
            ]}
          />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    overflow: "hidden",
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
  },
  gridCard: {
    width: 148,
    padding: 9,
  },
  listCard: {
    minHeight: 94,
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    padding: 9,
  },
  coverWrap: {
    position: "relative",
    overflow: "hidden",
    borderRadius: 9,
  },
  gridCover: {
    width: "100%",
    aspectRatio: 0.7,
    marginBottom: 9,
  },
  listCover: {
    width: 54,
    height: 76,
  },
  cover: {
    overflow: "hidden",
    borderRadius: 8,
  },
  coverImage: {
    width: "100%",
    height: "100%",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  coverFallback: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  formatBadge: {
    position: "absolute",
    top: 6,
    left: 6,
    borderRadius: 4,
    paddingHorizontal: 5,
    paddingVertical: 3,
    overflow: "hidden",
    fontSize: 10,
    fontWeight: "800",
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  listFormatBadge: {
    flexShrink: 0,
    overflow: "hidden",
    borderRadius: 5,
    paddingHorizontal: 6,
    paddingVertical: 3,
    fontSize: 9,
    fontWeight: "800",
  },
  favoriteBadge: {
    position: "absolute",
    top: 5,
    right: 5,
    width: 30,
    height: 30,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 99,
  },
  details: {
    flex: 1,
    minWidth: 0,
  },
  title: {
    flex: 1,
    fontSize: 14,
    fontWeight: "800",
  },
  author: {
    fontSize: 12,
    marginTop: 3,
  },
  progressLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 5,
    marginTop: 8,
    marginBottom: 5,
  },
  progressValue: {
    fontSize: 10,
    fontWeight: "700",
  },
  status: {
    flexShrink: 1,
    fontSize: 9,
  },
  progressTrack: {
    width: "100%",
    height: 4,
    borderRadius: 4,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 4,
  },
});
