import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const DataContext = createContext();

export default function DataProvider({ children }) {
  const [characters, setCharacters] = useState([]);
  const [houses, setHouses] = useState([]);
  const [books, setBooks] = useState([]);
  const [spells, setSpells] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [charRes, houseRes, bookRes, spellRes] = await Promise.all([
          axios.get("https://potterapi-fedeperin.vercel.app/en/characters"),
          axios.get("https://potterapi-fedeperin.vercel.app/en/houses"),
          axios.get("https://potterapi-fedeperin.vercel.app/en/books"),
          axios.get("https://potterapi-fedeperin.vercel.app/en/spells"),
        ]);

        setCharacters(charRes.data);
        setHouses(houseRes.data);
        setBooks(bookRes.data);
        setSpells(spellRes.data);
      } catch (err) {
        setError(err.message || "Failed to fetch data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <DataContext.Provider
      value={{
        characters,
        houses,
        books,
        spells,
        loading,
        error,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}
