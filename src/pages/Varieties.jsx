import bg from "../assets/bg.jpg";

function Varieties() {

  const varieties = [
    {
      name: "Variety 1",
      duration: "120-130 days",
      yield: "8.0 tons/acre",
      percent: 92
    },
    {
      name: "Variety 2",
      duration: "130-140 days",
      yield: "7.5 tons/acre",
      percent: 89
    },
    {
      name: "Variety 3",
      duration: "125-135 days",
      yield: "7.8 tons/acre",
      percent: 85
    },
    {
      name: "Variety 4",
      duration: "135-145 days",
      yield: "7.5 tons/acre",
      percent: 82
    }
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100vw",
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        padding: "60px 0",
        fontFamily: "Arial"
      }}
    >
      {/* Top Banner */}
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
        Suitable Seed Varieties
      </div>

      {/* Variety Cards */}
      {varieties.map((variety, index) => (
        <div
          key={index}
          style={{
            width: "950px",
            margin: "25px auto",
            display: "flex",
            alignItems: "center",
            backgroundColor: "rgba(255,255,255,0.95)",
            borderRadius: "15px",
            padding: "25px 30px",
            boxShadow: "0 6px 18px rgba(0,0,0,0.3)"
          }}
        >
          {/* Image Placeholder */}
          <div
            style={{
              width: "150px",
              height: "110px",
              borderRadius: "12px",
              backgroundColor: "#e0e0e0",
              marginRight: "35px"
            }}
          />

          {/* Seed Info */}
          <div style={{ flex: 1 }}>
            <h2
              style={{
                margin: 0,
                fontSize: "24px",
                fontWeight: "bold",
                color: "#1b5e20"
              }}
            >
              {variety.name}
            </h2>

            <p style={{ margin: "8px 0" }}>
              ⏳ Duration: {variety.duration}
            </p>

            <p style={{ margin: "8px 0" }}>
              🌾 Expected Yield: {variety.yield}
            </p>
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
                strokeDasharray={`${variety.percent * 1.57} 157`}
              />

              {/* Percentage Text */}
              <text
                x="65"
                y="55"
                textAnchor="middle"
                fontSize="20"
                fontWeight="bold"
                fill="#2e7d32"
              >
                {variety.percent}%
              </text>
            </svg>
          </div>

        </div>
      ))}

      {/* Bottom Button */}
      <div style={{ textAlign: "center", marginTop: "40px" }}>
        <button
          style={{
            padding: "16px 40px",
            borderRadius: "12px",
            border: "none",
            backgroundColor: "#2e7d32",
            color: "white",
            fontSize: "18px",
            fontWeight: "bold",
            cursor: "pointer"
          }}
        >
          Get Yield & Fertilizer Guide
        </button>
      </div>

    </div>
  );
}

export default Varieties;