//page to browse and search books in the library (BrowseBooks.jsx)
import { useSelector } from "react-redux";
import { useParams, useSearchParams } from "react-router-dom";
import Navbar from "../components/NavBar";
import CardforBook from "../components/CardforBook";
import { useState, useEffect } from "react";

function BrowseBooks() {
  const { category } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get("q") || "");
  const books = useSelector((state) => state.books.list);

  const filteredByCategory = category
    ? books.filter((b) => b.category.toLowerCase() === category.toLowerCase())
    : books;

  const filteredBooks = filteredByCategory.filter((book) => {
    const term = searchTerm.toLowerCase();
    return (
      book.title.toLowerCase().includes(term) ||
      book.author.toLowerCase().includes(term)
    );
  });

  useEffect(() => {
    if (searchTerm) {
      setSearchParams({ q: searchTerm });
    } else {
      setSearchParams({});
    }
  }, [searchTerm, setSearchParams]);

  return (
    <>
      {/* <Navbar /> */}
      <main className="container">
        <h1>Browse Books</h1>
        {category && (
          <p>
            Filtering by category: <strong>{category}</strong>
          </p>
        )}

        <div className="search-bar">
          <input
            type="text"
            placeholder="Search by title or author..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="book-grid">
          {filteredBooks.length > 0 ? (
            filteredBooks.map((book) => <CardforBook key={book.id} book={book} />)
          ) : (
            <p>No books found.</p>
          )}
        </div>
      </main>
    </>
  )
}

export default BrowseBooks