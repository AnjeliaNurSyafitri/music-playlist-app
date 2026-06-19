import Navbar from "../components/Navbar";
import { useContext } from "react";
import { FavoriteContext } from "../context/FavoriteContext";

function Playlist() {

    const { addFavorite } =
  useContext(FavoriteContext);

  const songs = [
    {
      title: "A Thousand Years",
      artist: "Christina Perri",
    },
    {
      title: "Drunk Text",
      artist: "Henry Moodie",
    },
    {
      title: "You're Still The One",
      artist: "Shania Twain",
    },
    {
      title: "Dandelions",
      artist: "Ruth B.",
    },
    {
      title: "Happier",
      artist: "Olivia Rodrigo",
    },
    {
      title: "Risk It All",
      artist: "Bruno Mars",
    },
    {
      title: "Abadi",
      artist: "Dendi Nata",
    },
    {
      title: "Tak Selalu Memiliki",
      artist: "Lyodra",
    },
    {
      title: "Penjaga Hati",
      artist: "Nadhif Basalamah",
    },
    {
      title: "Sesi Potret",
      artist: "enau ft. Ari Lesmana",
    },
    {
      title: "Sampai Jadi Debu",
      artist: "Banda Neira",
    },
    {
      title: "Teramini",
      artist: "Ghea Indrawari",
    },
    {
      title: "Kalah",
      artist: "Aftershine",
    },
    {
      title: "Negoro Angin",
      artist: "Denny Caknan",
    },
    {
      title: "Nresnani",
      artist: "Lavora ft. Damara De",
    },
    {
      title: "Tenanan",
      artist: "Masdddho",
    },
    {
      title: "Raiso Ngapusi",
      artist: "Tekomlaku ft. Ervinsof",
    },
    {
      title: "Jalaraning Tresna",
      artist: "Ilham Pradana",
    },
  ];

  return (
    <>
      <Navbar />

      <div className="container mt-4">

        <h2 className="mb-4">
          🎵 My Playlist
        </h2>

        <div className="row g-4">

          {songs.map((song, index) => (
            <div
              className="col-md-4"
              key={index}
            >
              <div className="card music-card text-white p-4">

                <h4>
                  <i className="bi bi-music-note-beamed me-2"></i>
                  {song.title}
                </h4>

                <p>{song.artist}</p>

                <button
                    className="btn btn-outline-light"
                    onClick={() => addFavorite(song)}
                >
                    ❤️ Favorite
                </button>

              </div>
            </div>
          ))}

        </div>
      </div>
    </>
  );
}

export default Playlist;