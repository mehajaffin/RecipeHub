
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import RecipeDetails from "./Pages/RecipeDetails";
import Favorites from "./Pages/Favorites";

import { FavoritesProvider } from "./Context/FavoritesContext";

function App() {
  return (
    <FavoritesProvider>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/recipe/:id"
            element={<RecipeDetails />}
          />

          <Route
            path="/favorites"
            element={<Favorites />}
          />
        </Routes>
      </BrowserRouter>
    </FavoritesProvider>
  );
}

export default App;
