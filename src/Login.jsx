import { useState } from "react";
import { useNavigate } from "react-router-dom";
import bg from "./assets/bg.jpg";

function Login() {
  const navigate = useNavigate();

  const [loginType, setLoginType] = useState("email");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!identifier || !password) {
      alert("Email or Mobile required");
      return;
    }

    try {
      const res = await fetch("https://krishi-saathi-backend.onrender.com/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          loginType,
          identifier,
          password
        })
      });

      const data = await res.json();

      if (data.message === "Login Successful") {
        alert("Login Successful 🌾");
        navigate("/home");
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert("Server Error");
    }
  };

  return (
    <div style={containerStyle(bg)}>
      <div style={cardStyle}>
        <h2>KRISHI SAATHI AI</h2>

        <div style={toggleWrapper}>
          <button
            style={loginType === "email" ? activeToggle : toggleStyle}
            onClick={() => setLoginType("email")}
          >
            Email
          </button>
          <button
            style={loginType === "mobile" ? activeToggle : toggleStyle}
            onClick={() => setLoginType("mobile")}
          >
            Mobile
          </button>
        </div>

        <input
          placeholder={loginType === "email" ? "Email" : "Mobile Number"}
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          style={inputStyle}
        />

        <div style={passwordWrapper}>
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={passwordInputStyle}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            style={eyeButtonStyle}
          >
            {showPassword ? "🙈" : "👁"}
          </button>
        </div>

        <button onClick={handleLogin} style={buttonStyle}>
          Login
        </button>

        <p style={linkText} onClick={() => navigate("/forgot-password")}>
          Forgot Password?
        </p>

        <p>
          Don’t have an account?{" "}
          <span style={linkStyle} onClick={() => navigate("/signup")}>
            Signup
          </span>
        </p>
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const containerStyle = (bg) => ({
  height: "100vh",
  width: "100vw",
  backgroundImage: `url(${bg})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  fontFamily: "Arial"
});

const cardStyle = {
  backgroundColor: "rgba(0,0,0,0.7)",
  padding: "50px",
  borderRadius: "20px",
  width: "420px",
  textAlign: "center",
  color: "white"
};

const inputStyle = {
  width: "100%",
  padding: "14px",
  marginBottom: "12px",
  borderRadius: "8px",
  border: "none"
};

const passwordWrapper = {
  display: "flex",
  alignItems: "center",
  backgroundColor: "white",
  borderRadius: "8px",
  marginBottom: "12px",
  overflow: "hidden"
};

const passwordInputStyle = {
  flex: 1,
  padding: "14px",
  border: "none",
  outline: "none"
};

const eyeButtonStyle = {
  background: "transparent",
  border: "none",
  padding: "0 15px",
  cursor: "pointer",
  fontSize: "18px"
};

const buttonStyle = {
  width: "100%",
  padding: "14px",
  background: "linear-gradient(90deg, #4CAF50, #8BC34A)",
  border: "none",
  borderRadius: "8px",
  fontSize: "16px",
  fontWeight: "bold",
  cursor: "pointer",
  color: "white",
  marginTop: "10px"
};

const toggleWrapper = {
  display: "flex",
  marginBottom: "15px"
};

const toggleStyle = {
  flex: 1,
  padding: "10px",
  border: "none",
  cursor: "pointer"
};

const activeToggle = {
  ...toggleStyle,
  backgroundColor: "#4CAF50",
  color: "white"
};

const linkStyle = {
  color: "#7CFC00",
  cursor: "pointer",
  fontWeight: "bold"
};

const linkText = {
  marginTop: "15px",
  cursor: "pointer",
  color: "#7CFC00"
};

export default Login;