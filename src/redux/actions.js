import {
  FETCH_BOOKS_REQUEST,
  FETCH_BOOKS_SUCCESS,
  FETCH_BOOKS_FAILURE,
  SORT_BOOKS
} from './actionTypes';

// Action creators
export const fetchBooksRequest = () => ({
  type: FETCH_BOOKS_REQUEST
});

export const fetchBooksSuccess = (books) => ({
  type: FETCH_BOOKS_SUCCESS,
  payload: books
});

export const fetchBooksFailure = (error) => ({
  type: FETCH_BOOKS_FAILURE,
  payload: error
});

export const sortBooks = (sortBy, order) => ({
  type: SORT_BOOKS,
  payload: { sortBy, order }
});

// Async action to fetch books from NY Times API
export const fetchBooks = () => {
  return (dispatch) => {
    dispatch(fetchBooksRequest());
    
    // Using mock data as NY Times API requires a valid API key
    const mockBooks = [
      {
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        publisher: "Scribner",
        primary_isbn13: "9780743273565"
      },
      {
        title: "To Kill a Mockingbird",
        author: "Harper Lee",
        publisher: "J.B. Lippincott & Co.",
        primary_isbn13: "9780061120084"
      },
      {
        title: "1984",
        author: "George Orwell",
        publisher: "Secker & Warburg",
        primary_isbn13: "9780451524935"
      },
      {
        title: "Pride and Prejudice",
        author: "Jane Austen",
        publisher: "T. Egerton",
        primary_isbn13: "9780141439518"
      },
      {
        title: "The Catcher in the Rye",
        author: "J.D. Salinger",
        publisher: "Little, Brown and Company",
        primary_isbn13: "9780316769174"
      },
      {
        title: "Harry Potter and the Sorcerer's Stone",
        author: "J.K. Rowling",
        publisher: "Scholastic",
        primary_isbn13: "9780590353427"
      },
      {
        title: "The Hobbit",
        author: "J.R.R. Tolkien",
        publisher: "George Allen & Unwin",
        primary_isbn13: "9780547928227"
      },
      {
        title: "Animal Farm",
        author: "George Orwell",
        publisher: "Secker & Warburg",
        primary_isbn13: "9780452284244"
      },
      {
        title: "The Da Vinci Code",
        author: "Dan Brown",
        publisher: "Doubleday",
        primary_isbn13: "9780307474278"
      },
      {
        title: "The Alchemist",
        author: "Paulo Coelho",
        publisher: "HarperOne",
        primary_isbn13: "9780062315007"
      },
      {
        title: "Brave New World",
        author: "Aldous Huxley",
        publisher: "Chatto & Windus",
        primary_isbn13: "9780060850524"
      },
      {
        title: "The Lord of the Rings",
        author: "J.R.R. Tolkien",
        publisher: "George Allen & Unwin",
        primary_isbn13: "9780544003415"
      }
    ];
    
    // Simulate API delay
    setTimeout(() => {
      dispatch(fetchBooksSuccess(mockBooks));
    }, 500);
  };
};
