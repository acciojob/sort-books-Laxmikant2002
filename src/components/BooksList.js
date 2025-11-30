import React, { useEffect } from 'react';
import { connect } from 'react-redux';
import { fetchBooks, sortBooks } from '../redux/actions';

const BooksList = ({ books, loading, error, sortBy, order, fetchBooks, sortBooks }) => {
  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  const handleSortByChange = (e) => {
    sortBooks(e.target.value, order);
  };

  const handleOrderChange = (e) => {
    sortBooks(sortBy, e.target.value);
  };

  if (loading) {
    return <div className="loading">Loading books...</div>;
  }

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  return (
    <div className="books-container">
      <h1>Book Sorting App</h1>
      
      <div className="controls">
        <div className="control-group">
          <label htmlFor="sortBy">Sort By:</label>
          <select id="sortBy" value={sortBy} onChange={handleSortByChange}>
            <option value="title">Title</option>
            <option value="author">Author</option>
            <option value="publisher">Publisher</option>
          </select>
        </div>
        
        <div className="control-group">
          <label htmlFor="order">Order:</label>
          <select id="order" value={order} onChange={handleOrderChange}>
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Publisher</th>
            <th>ISBN</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book, index) => (
            <tr key={index}>
              <td>{book.title}</td>
              <td>{book.author}</td>
              <td>{book.publisher}</td>
              <td>{book.primary_isbn13}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const mapStateToProps = (state) => ({
  books: state.books.books,
  loading: state.books.loading,
  error: state.books.error,
  sortBy: state.books.sortBy,
  order: state.books.order
});

const mapDispatchToProps = {
  fetchBooks,
  sortBooks
};

export default connect(mapStateToProps, mapDispatchToProps)(BooksList);
