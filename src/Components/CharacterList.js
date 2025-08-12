import React from "react";

const CharacterList = ({ characters }) => {
  return (
    <ul style={{listStyle:"none"}}>
      {characters?.length ? (
        characters.map((ch, index) => {
          return  <li key={index} className="characters-list"> ⚡ {" "}{ch.fullName}</li>;
        })
      ) : (
        <p>No characters to show</p>
      )}
    </ul>
  );
};

export default CharacterList;
