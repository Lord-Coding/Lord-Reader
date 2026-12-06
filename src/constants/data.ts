export type BookFormat = "EPUB" | "PDF";

export interface HomeBook {
  id: string;
  title: string;
  author: string;
  format: BookFormat;
  coverUrl: string;
  progress?: number;
  currentPage?: number;
  totalPages?: number;
  chapter?: string;
  remainingTime?: string;
  fileSize: string;
  isFavorite?: boolean;
}

function openLibraryCover(isbn: string) {
  return `https://covers.openlibrary.org/b/isbn/${isbn}-L.jpg`;
}

export const libraryBooks = [
  {
    id: "le-comte-de-monte-cristo",
    title: "Le Comte de Monte-Cristo",
    author: "Alexandre Dumas",
    format: "EPUB",
    coverUrl: openLibraryCover("9780140449266"),
    progress: 68,
    currentPage: 412,
    totalPages: 604,
    chapter: "XLII",
    remainingTime: "1h45",
    fileSize: "2,8 Mo",
    isFavorite: true,
  },
  {
    id: "systemes-distribues",
    title: "Systèmes Distribués",
    author: "Martin Kleppmann",
    format: "PDF",
    coverUrl: openLibraryCover("9781449373320"),
    progress: 34,
    fileSize: "18,4 Mo",
  },
  {
    id: "letranger",
    title: "L'Étranger",
    author: "Albert Camus",
    format: "EPUB",
    coverUrl: openLibraryCover("9780679720201"),
    progress: 92,
    fileSize: "1,2 Mo",
    isFavorite: true,
  },
  {
    id: "dune-tome-1",
    title: "Dune — Tome 1",
    author: "Frank Herbert",
    format: "EPUB",
    coverUrl: openLibraryCover("9780441172719"),
    progress: 0,
    fileSize: "3,6 Mo",
  },
  {
    id: "principes-cryptographiques",
    title: "Principes Cryptographiques",
    author: "Bruce Schneier",
    format: "PDF",
    coverUrl: openLibraryCover("9781119096726"),
    progress: 0,
    fileSize: "4,1 Mo",
  },
  {
    id: "1984",
    title: "1984",
    author: "George Orwell",
    format: "EPUB",
    coverUrl: openLibraryCover("9780451524935"),
    progress: 0,
    fileSize: "1,5 Mo",
    isFavorite: true,
  },
  {
    id: "fondation",
    title: "Fondation",
    author: "Isaac Asimov",
    format: "EPUB",
    coverUrl: openLibraryCover("9780553293357"),
    progress: 0,
    fileSize: "2,1 Mo",
  },
  {
    id: "le-hobbit",
    title: "Le Hobbit",
    author: "J. R. R. Tolkien",
    format: "EPUB",
    coverUrl: openLibraryCover("9780547928227"),
    progress: 0,
    fileSize: "5,2 Mo",
  },
  {
    id: "le-petit-prince",
    title: "Le Petit Prince",
    author: "Antoine de Saint-Exupéry",
    format: "EPUB",
    coverUrl: openLibraryCover("9780156012195"),
    progress: 0,
    fileSize: "0,9 Mo",
  },
  {
    id: "sapiens",
    title: "Sapiens",
    author: "Yuval Noah Harari",
    format: "PDF",
    coverUrl: openLibraryCover("9780062316097"),
    progress: 0,
    fileSize: "8,7 Mo",
    isFavorite: true,
  },
  {
    id: "clean-code",
    title: "Clean Code",
    author: "Robert C. Martin",
    format: "PDF",
    coverUrl: openLibraryCover("9780132350884"),
    progress: 0,
    fileSize: "6,3 Mo",
  },
  {
    id: "neuromancien",
    title: "Neuromancien",
    author: "William Gibson",
    format: "EPUB",
    coverUrl: openLibraryCover("9780441569595"),
    progress: 0,
    fileSize: "1,8 Mo",
  },
  {
    id: "atomic-habits",
    title: "Un rien peut tout changer",
    author: "James Clear",
    format: "EPUB",
    coverUrl: openLibraryCover("9780735211292"),
    progress: 0,
    fileSize: "2,4 Mo",
  },
  {
    id: "crime-et-chatiment",
    title: "Crime et Châtiment",
    author: "Fiodor Dostoïevski",
    format: "EPUB",
    coverUrl: openLibraryCover("9780140449136"),
    progress: 0,
    fileSize: "2,7 Mo",
  },
  {
    id: "the-pragmatic-programmer",
    title: "The Pragmatic Programmer",
    author: "David Thomas, Andrew Hunt",
    format: "PDF",
    coverUrl: openLibraryCover("9780135957059"),
    progress: 0,
    fileSize: "9,6 Mo",
  },
  {
    id: "les-miserables",
    title: "Les Misérables",
    author: "Victor Hugo",
    format: "EPUB",
    coverUrl: openLibraryCover("9780451419439"),
    progress: 0,
    fileSize: "1,6 Mo",
  },
  {
    id: "seul-sur-mars",
    title: "Seul sur Mars",
    author: "Andy Weir",
    format: "EPUB",
    coverUrl: openLibraryCover("9780553418026"),
    progress: 0,
    fileSize: "3,2 Mo",
  },
  {
    id: "lalchimiste",
    title: "L'Alchimiste",
    author: "Paulo Coelho",
    format: "EPUB",
    coverUrl: openLibraryCover("9780062315007"),
    progress: 0,
    fileSize: "4,8 Mo",
  },
  {
    id: "design-patterns",
    title: "Design Patterns",
    author: "Erich Gamma et al.",
    format: "PDF",
    coverUrl: openLibraryCover("9780201633610"),
    progress: 0,
    fileSize: "2,3 Mo",
  },
  {
    id: "fahrenheit-451",
    title: "Fahrenheit 451",
    author: "Ray Bradbury",
    format: "EPUB",
    coverUrl: openLibraryCover("9781451673319"),
    progress: 0,
    fileSize: "7,1 Mo",
  },
] satisfies HomeBook[];

const recentBookIds = [
  "systemes-distribues",
  "letranger",
  "dune-tome-1",
  "principes-cryptographiques",
  "1984",
  "fondation",
];

const recentlyAddedBookIds = [
  "dune-tome-1",
  "principes-cryptographiques",
  "1984",
  "fondation",
  "le-hobbit",
  "le-petit-prince",
  "sapiens",
  "clean-code",
];

export const homeCategories = [
  { name: "Tous", count: libraryBooks.length },
  {
    name: "EPUB",
    count: libraryBooks.filter((book) => book.format === "EPUB").length,
  },
  {
    name: "PDF",
    count: libraryBooks.filter((book) => book.format === "PDF").length,
  },
  {
    name: "Favoris",
    count: libraryBooks.filter((book) => book.isFavorite).length,
  },
] as const;

export const homeMockData = {
  firstName: "Julien",
  stats: {
    totalBooks: libraryBooks.length,
    inProgress: 3,
    readingHours: 42,
  },
  currentlyReading: libraryBooks[0],
  recentlyOpened: libraryBooks.filter((book) =>
    recentBookIds.includes(book.id),
  ),
  recentlyAdded: libraryBooks.filter((book) =>
    recentlyAddedBookIds.includes(book.id),
  ),
};

function normalizeSearchText(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase();
}

export function matchesBookQuery(book: HomeBook, query: string) {
  const searchText = normalizeSearchText(
    `${book.title} ${book.author} ${book.format}`,
  );
  return searchText.includes(normalizeSearchText(query.trim()));
}
