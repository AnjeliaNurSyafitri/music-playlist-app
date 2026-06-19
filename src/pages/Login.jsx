import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setError("");

    if (!email || !password) {
      setError("Semua field harus diisi");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      if (
        email === "admin@gmail.com" &&
        password === "admin123"
      ) {
        localStorage.setItem("token", "music123");
        navigate("/dashboard");
      } else {
        setError("Email atau Password salah");
      }

      setLoading(false);
    }, 1500);
  };

  return (
    <div className="login-bg d-flex justify-content-center align-items-center">
      <div
        className="card bg-dark text-white p-4 shadow-lg"
        style={{ width: "400px", borderRadius: "20px" }}
      >
        <h2 className="text-center mb-4 text-purple">
          🎵 Music Playlist
        </h2>

        <input
          type="email"
          className="form-control mb-3"
          placeholder="Masukkan Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="form-control mb-3"
          placeholder="Masukkan Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && (
          <div className="alert alert-danger py-2">
            {error}
          </div>
        )}

        <button
          className="btn btn-primary"
          onClick={handleLogin}
          disabled={loading}
        >
          {loading ? "Loading..." : "Login"}
        </button>

      </div>
    </div>
  );
}

export default Login;