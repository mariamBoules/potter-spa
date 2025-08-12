import { BrowserRouter, Routes, Route } from "react-router-dom";

import "bootstrap/dist/css/bootstrap.min.css";
import LandingPage from "./Pages/LandingPage";
import DataProvider from "./Context/DataContext";
import NavigationBar from "./Components/NavigationBar";
import CharactersPage from "./Pages/CharactersPage";
import HousesPage from "./Pages/HousesPage";
import BooksPage from "./Pages/BooksPage";
import SpellsPage from "./Pages/SpellsPage";
import SingleHousePage from "./Pages/SingleHousePage";
import SingleCharacterPage from "./Pages/SingleCharacterPage";
import SingleBookPage from "./Pages/SingleBookPage";

function App() {
  return (
    <div>
      <NavigationBar />
      <DataProvider>
        <BrowserRouter>
          <Routes>
            <Route index element={<LandingPage />} />
            <Route path="/characters" element={<CharactersPage />} />
            <Route path="/houses" element={<HousesPage />} />
            <Route path="/books" element={<BooksPage />} />
            <Route path="/spells" element={<SpellsPage />} />
            <Route path="/houses/:id" element={<SingleHousePage/>}/>
            <Route path="/characters/:id" element={<SingleCharacterPage/>}/>
            <Route path="/books/:id" element={<SingleBookPage/>}/>
          </Routes>
        </BrowserRouter>
      </DataProvider>
    </div>
  );
}

export default App;
