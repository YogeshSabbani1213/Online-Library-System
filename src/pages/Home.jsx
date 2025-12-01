//page for the home screen of the library application(home.jsx)
import Navbar from "../components/NavBar";
import { useSelector } from "react-redux";
import CardforBook from "../components/CardforBook";

function Home() {
  const books = useSelector((state) => state.books.list);
  const categories = ["Fiction", "Non-Fiction", "Sci-Fi", "Others"];

  const popularBooks = books.slice(0, 3);

  return (
    <>
      {/* <Navbar /> */}
      <main className="container">
        <section>
          <h1>Welcome to the Online Library</h1>
          <p>Browse books by category, search, and add your own favorites.</p>
        </section>

        <section>
          <h2>Book Categories</h2>
          <ul className="category-list">
            {categories.map((cat) => (
              <li key={cat}>{cat}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Popular Books</h2>
          <div className="book-grid">
            {popularBooks.map((book) => (
              <CardforBook key={book.id} book={book} />
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
export default Home