import { useState } from "react";
import { useNavigate } from "react-router-dom";
import bg from "../assets/bg.jpg";

function ForgotPassword() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [rePassword, setRePassword] = useState("");
  const [step, setStep] = useState(1);

  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showRePassword, setShowRePassword] = useState(false);

  const sendOtp = async () => {
    const res = await fetch("https://krishi-saathi-backend.onrender.com/forgot-password-send-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email })
    });

    const data = await res.json();

    if (data.message === "Reset OTP Sent Successfully") {
      setStep(2);
    } else {
      alert(data.message);
    }
  };

  const resetPassword = async () => {
    const res = await fetch("https://krishi-saathi-backend.onrender.com/forgot-password-verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, otp, newPassword })
    });

    const data = await res.json();

    if (data.message === "Password Updated Successfully") {
      navigate("/");
    } else {
      alert(data.message);
    }
  };

  return (
    <div style={containerStyle(bg)}>
      <div style={cardStyle}>
        <h2>Reset Password</h2>

        {step === 1 && (
          <>
            <input placeholder="Registered Email" onChange={(e) => setEmail(e.target.value)} style={inputStyle} />
            <button onClick={sendOtp} style={buttonStyle}>Send OTP</button>
          </>
        )}

        {step === 2 && (
          <>
            <input placeholder="Enter OTP" onChange={(e) => setOtp(e.target.value)} style={inputStyle} />

            <div style={passwordWrapper}>
              <input
                type={showNewPassword ? "text" : "password"}
                placeholder="New Password"
                onChange={(e) => setNewPassword(e.target.value)}
                style={passwordInputStyle}
              />
              <button type="button" onClick={() => setShowNewPassword(!showNewPassword)} style={eyeButtonStyle}>
                {showNewPassword ? "🙈" : "👁"}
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

            <button onClick={resetPassword} style={buttonStyle}>Reset Password</button>
          </>
        )}

        <p style={linkText} onClick={() => navigate("/")}>
          Back to Login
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
export default ForgotPassword;