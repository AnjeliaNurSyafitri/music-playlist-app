import Navbar from "../components/Navbar";
import { useContext } from "react";
import { FavoriteContext } from "../context/FavoriteContext";

function Dashboard() {

    const { favorites } =
  useContext(FavoriteContext);
  
  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <h2 className="mb-4">
          Welcome Back 🎵
        </h2>

        <div className="row g-4">

          <div className="col-md-4">
            <div className="card music-card text-white p-4">
              <h1>18</h1>
              <p>Total Playlist</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card music-card text-white p-4">
              <h1>{favorites.length}</h1>
              <p>Favorite Songs</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card music-card text-white p-4">
              <h1>4</h1>
              <p>Recently Played</p>
            </div>
          </div>

        </div>

        <h3 className="mt-5 mb-3">
          Trending Songs 🔥
        </h3>

        <div className="row g-4">

          <div className="col-md-4">
            <div className="card music-card p-3 text-white">
              <h5>Risk It All</h5>
              <p>Bruno Mars</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card music-card p-3 text-white">
              <h5>Sesi Potret</h5>
              <p>enau ft. Ari Lesmana</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card music-card p-3 text-white">
              <h5>Negoro Angin</h5>
              <p>Denny Caknan</p>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}

export default Dashboard;