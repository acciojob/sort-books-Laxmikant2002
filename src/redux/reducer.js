import {
  FETCH_BOOKS_REQUEST,
  FETCH_BOOKS_SUCCESS,
  FETCH_BOOKS_FAILURE,
  SORT_BOOKS
} from './actionTypes';

const initialState = {
  books: [],
  loading: false,
  error: null,
  sortBy: 'title',
  order: 'asc'
};

const sortBooksArray = (books, sortBy, order) => {
  const sorted = [...books].sort((a, b) => {
    let valueA, valueB;
    
    switch (sortBy) {
      case 'title':
        valueA = a.title.toLowerCase();
        valueB = b.title.toLowerCase();
        break;
      case 'author':
        valueA = a.author.toLowerCase();
        valueB = b.author.toLowerCase();
        break;
      case 'publisher':
        valueA = a.publisher.toLowerCase();
        valueB = b.publisher.toLowerCase();
        break;
      default:
        valueA = a.title.toLowerCase();
        valueB = b.title.toLowerCase();
    }
    
    if (order === 'asc') {
      return valueA > valueB ? 1 : valueA < valueB ? -1 : 0;
    } else {
      return valueA < valueB ? 1 : valueA > valueB ? -1 : 0;
    }
  });
  
  return sorted;
};

const booksReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_BOOKS_REQUEST:
      return {
        ...state,
        loading: true,
        error: null
      };
      
    case FETCH_BOOKS_SUCCESS:
      return {
        ...state,
        loading: false,
        books: sortBooksArray(action.payload, state.sortBy, state.order),
        error: null
      };
      
    case FETCH_BOOKS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload
      };
      
    case SORT_BOOKS:
      return {
        ...state,
        sortBy: action.payload.sortBy,
        order: action.payload.order,
        books: sortBooksArray(state.books, action.payload.sortBy, action.payload.order)
      };
      
    default:
      return state;
  }
};

export default booksReducer;
