import Navbar from "../components/Navbar";
import { useContext } from "react";
import { FavoriteContext } from "../context/FavoriteContext";

function Favorites() {
  const {
    favorites,
    removeFavorite,
  } = useContext(FavoriteContext);

  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <h2 className="mb-4">
          ❤️ Favorite Songs
        </h2>

        {favorites.length === 0 ? (
          <div className="alert alert-warning">
            Belum ada lagu favorit
          </div>
        ) : (
          <div className="row g-4">
            {favorites.map((song, index) => (
              <div
                className="col-md-4"
                key={index}
              >
                <div className="card music-card p-4 text-white">

                  <h4>{song.title}</h4>

                  <p>{song.artist}</p>

                  <button
                    className="btn btn-danger"
                    onClick={() =>
                      removeFavorite(song.title)
                    }
                  >
                    Hapus
                  </button>

                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default Favorites;