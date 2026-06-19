import Navbar from "../components/Navbar";
import profile from "../assets/profile.jpeg";

function Profile() {
  return (
    <>
      <Navbar />

      <div className="container mt-5">

        <div
          className="card music-card text-white p-5 mx-auto"
          style={{ maxWidth: "500px" }}
        >

          <div className="text-center">

            <img
              src={profile}
              alt="profile"
              className="profile-image mb-3"
            />

            <h3>Admin Music</h3>

            <p className="text-secondary">
              Music Playlist Administrator
            </p>

          </div>

          <hr />

          <p>
            <strong>Email:</strong>
            {" "}
            admin@gmail.com
          </p>

          <p>
            <strong>Phone:</strong>
            {" "}
            08xxxxxxxxxxx
          </p>

          <p>
            <strong>Role:</strong>
            {" "}
            Administrator
          </p>

        </div>
      </div>
    </>
  );
}

export default Profile;