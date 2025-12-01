// Main application component for the library application along with route definitions
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/NavBar";
import Home from "./pages/Home";
import BrowseBooks from "./pages/BrowseBooks";
import DetailsBook from "./pages/DetailsBook";
import AddingBook from "./pages/AddingBook";
import NotFound from "./pages/NotFound";


function App() {
  return (
    <>
    <Navbar />
    <div className="container">

    
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/books" element={<BrowseBooks />} />
        <Route path="/books/:category" element={<BrowseBooks />} />
        <Route path="/book/:id" element={<DetailsBook />} />
        <Route path="/add-book" element={<AddingBook />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
    </>
  );
}

export default App;