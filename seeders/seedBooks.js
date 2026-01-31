const Book = require('../models/Book');
const { initializeDatabase } = require('../config/database');
require('dotenv').config();

const books = [
  {
    name: "The Great Gatsby",
    description: "A classic novel about the American Dream in the Jazz Age.",
    author: "F. Scott Fitzgerald",
    publishDate: "1925-04-10"
  },
  {
    name: "To Kill a Mockingbird",
    description: "A story about racial injustice and moral growth in the American South.",
    author: "Harper Lee",
    publishDate: "1960-07-11"
  },
  {
    name: "1984",
    description: "A dystopian social science fiction novel about totalitarianism.",
    author: "George Orwell",
    publishDate: "1949-06-08"
  },
  {
    name: "Pride and Prejudice",
    description: "A romantic novel that charts the emotional development of protagonist Elizabeth Bennet.",
    author: "Jane Austen",
    publishDate: "1813-01-28"
  },
  {
    name: "The Catcher in the Rye",
    description: "A story about teenage rebellion and alienation.",
    author: "J.D. Salinger",
    publishDate: "1951-07-16"
  },
  {
    name: "The Hobbit",
    description: "A fantasy novel about Bilbo Baggins and his adventure.",
    author: "J.R.R. Tolkien",
    publishDate: "1937-09-21"
  },
  {
    name: "Fahrenheit 451",
    description: "A dystopian novel about a future society where books are banned.",
    author: "Ray Bradbury",
    publishDate: "1953-10-19"
  },
  {
    name: "Moby-Dick",
    description: "The voyage of the whaling ship Pequod and its captain's obsessive quest for revenge.",
    author: "Herman Melville",
    publishDate: "1851-10-18"
  },
  {
    name: "War and Peace",
    description: "A historical novel that chronicles the French invasion of Russia.",
    author: "Leo Tolstoy",
    publishDate: "1869-01-01"
  },
  {
    name: "The Odyssey",
    description: "One of two major ancient Greek epic poems attributed to Homer.",
    author: "Homer",
    publishDate: "1700-01-01"  // Fixed: Changed from '-0800-01-01'
  },
  {
    name: "Crime and Punishment",
    description: "A novel about the mental anguish and moral dilemmas of a poor ex-student.",
    author: "Fyodor Dostoevsky",
    publishDate: "1866-01-01"
  },
  {
    name: "The Brothers Karamazov",
    description: "A passionate philosophical novel that enters deeply into ethical debates.",
    author: "Fyodor Dostoevsky",
    publishDate: "1880-01-01"
  },
  {
    name: "Brave New World",
    description: "A dystopian social science fiction novel about a technologically advanced future society.",
    author: "Aldous Huxley",
    publishDate: "1932-01-01"
  },
  {
    name: "Animal Farm",
    description: "An allegorical novella about a group of farm animals who rebel against their human farmer.",
    author: "George Orwell",
    publishDate: "1945-08-17"
  },
  {
    name: "Wuthering Heights",
    description: "A story about the all-consuming passion between Catherine Earnshaw and Heathcliff.",
    author: "Emily Brontë",
    publishDate: "1847-12-01"
  }
];

async function seedDatabase() {
  try {
    await initializeDatabase();
    
    console.log('Seeding database with books...');
    
    for (const book of books) {
      await Book.create(book);
      console.log(`Created book: ${book.name}`);
    }
    
    console.log('Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();