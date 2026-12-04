import Header from "./components/Header.jsx";
import MovieList from "./components/MovieList.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  return (
    <main>
      <Header />
      <MovieList />
      <h1>CinemaClub</h1>
      <p>קטלוג הסרטים שלנו</p>
      <Footer />
    </main>
  );
}

export default App;