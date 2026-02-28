import resultbg from "../assets/bg.jpg";
import { useNavigate } from "react-router-dom";

function Result() {

  const navigate = useNavigate();   // ✅ enable navigation

  const crops = [
    { name: "Crop 1", percent: 87 },
    { name: "Crop 2", percent: 79 },
    { name: "Crop 3", percent: 75 },
    { name: "Crop 4", percent: 72 },
    { name: "Crop 5", percent: 68 }
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100vw",
        backgroundImage: `url(${resultbg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        padding: "50px 0",
        fontFamily: "Arial"
      }}
    >

      {/* TOP BANNER */}
      <div
        style={{
          width: "750px",
          margin: "0 auto 40px auto",
          backgroundColor: "#2e7d32",
          padding: "15px",
          borderRadius: "8px",
          textAlign: "center",
          color: "white",
          fontSize: "22px",
          fontWeight: "bold"
        }}
      >
        Best Suitable Crops for Your Soil
      </div>

      {/* 5 CROP CARDS */}
      {crops.map((crop, index) => (
        <div
          key={index}
          style={{
            width: "950px",
            margin: "25px auto",
            display: "flex",
            alignItems: "center",
            backgroundColor: "rgba(255,255,255,0.95)",
            borderRadius: "15px",
            padding: "20px 30px",
            boxShadow: "0 6px 18px rgba(0,0,0,0.3)"
          }}
        >

          {/* IMAGE PLACEHOLDER */}
          <div
            style={{
              width: "150px",
              height: "100px",
              borderRadius: "10px",
              backgroundColor: "#e0e0e0",
              marginRight: "30px"
            }}
          />

          {/* CROP NAME */}
          <div style={{ flex: 1 }}>
            <h2
              style={{
                margin: 0,
                fontSize: "26px",
                fontWeight: "bold",
                color: "#1b5e20"
              }}
            >
              {crop.name}
            </h2>
          </div>

          {/* SEMI-CIRCLE SVG */}
          <div style={{ marginRight: "30px" }}>
            <svg width="120" height="70">
              {/* Background Arc */}
              <path
                d="M10 60 A50 50 0 0 1 110 60"
                fill="none"
                stroke="#e0e0e0"
                strokeWidth="10"
              />

              {/* Progress Arc */}
              <path
                d="M10 60 A50 50 0 0 1 110 60"
                fill="none"
                stroke="#2e7d32"
                strokeWidth="10"
                strokeDasharray={`${crop.percent * 1.57} 157`}
              />

              {/* Percentage Text */}
              <text
                x="60"
                y="50"
                textAnchor="middle"
                fontSize="18"
                fontWeight="bold"
                fill="#2e7d32"
              >
                {crop.percent}%
              </text>
            </svg>
          </div>

          {/* VIEW VARIETIES BUTTON */}
          <button
            onClick={() => navigate("/varieties")}   // ✅ navigate here
            style={{
              padding: "10px 20px",
              borderRadius: "8px",
              border: "none",
              backgroundColor: "#2e7d32",
              color: "white",
              fontWeight: "bold",
              cursor: "pointer"
            }}
          >
            View Varieties
          </button>

        </div>
      ))}

    </div>
  );
}

export default Result;