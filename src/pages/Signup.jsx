import { useState } from "react";
import { useNavigate } from "react-router-dom";
import bg from "../assets/bg.jpg";

function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rePassword, setRePassword] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1);

  const [showPassword, setShowPassword] = useState(false);
  const [showRePassword, setShowRePassword] = useState(false);

  const sendOtp = async () => {
    if (!name || !mobile || !email || !password || !rePassword) {
      alert("Fill all fields");
      return;
    }

    if (!/^[0-9]{10}$/.test(mobile)) {
      alert("Mobile must be 10 digits");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert("Invalid email format");
      return;
    }

    if (password !== rePassword) {
      alert("Passwords do not match");
      return;
    }

    const res = await fetch("https://krishi-saathi-backend.onrender.com/send-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email })
    });

    const data = await res.json();

    if (data.message === "OTP Sent Successfully") {
      setStep(2);
    } else {
      alert(data.message);
    }
  };

  const verifyOtp = async () => {
    const res = await fetch("https://krishi-saathi-backend.onrender.com/verify-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        mobile,
        email,
        password,
        otp
      })
    });

    const data = await res.json();

    if (data.message === "Signup Successful") {
      navigate("/");
    } else {
      alert(data.message);
    }
  };

  return (
    <div style={containerStyle(bg)}>
      <div style={cardStyle}>
        <h2>Create Farmer Account</h2>

        {step === 1 && (
          <>
            <input placeholder="Full Name" onChange={(e) => setName(e.target.value)} style={inputStyle} />
            <input placeholder="Mobile" maxLength={10} onChange={(e) => setMobile(e.target.value.replace(/[^0-9]/g, ""))} style={inputStyle} />
            <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} style={inputStyle} />

            <div style={passwordWrapper}>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                onChange={(e) => setPassword(e.target.value)}
                style={passwordInputStyle}
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)} style={eyeButtonStyle}>
                {showPassword ? "🙈" : "👁"}
              </button>
            </div>

            <div style={passwordWrapper}>
              <input
                type={showRePassword ? "text" : "password"}
                placeholder="Retype Password"
                onChange={(e) => setRePassword(e.target.value)}
                style={passwordInputStyle}
              />
              <button type="button" onClick={() => setShowRePassword(!showRePassword)} style={eyeButtonStyle}>
                {showRePassword ? "🙈" : "👁"}
              </button>
            </div>

            <button onClick={sendOtp} style={buttonStyle}>
              Send OTP
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <input placeholder="Enter OTP" onChange={(e) => setOtp(e.target.value)} style={inputStyle} />
            <button onClick={verifyOtp} style={buttonStyle}>
              Verify & Signup
            </button>
          </>
        )}

        <p>
          Already have an account?{" "}
          <span style={linkStyle} onClick={() => navigate("/")}>
            Login
          </span>
        </p>
      </div>
    </div>
  );
}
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
export default Signup;
