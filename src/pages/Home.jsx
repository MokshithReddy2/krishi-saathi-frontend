import { useState } from "react";
import { useNavigate } from "react-router-dom";
import homebg from "../assets/homebg.jpg";

function Home() {
  const navigate = useNavigate();

  const [selectedFile, setSelectedFile] = useState(null);
  const [selectedCrop, setSelectedCrop] = useState("");
  const [waterAvailability, setWaterAvailability] = useState("");
  const [location, setLocation] = useState(null);
  const [locationFetched, setLocationFetched] = useState(false);

  const crops = [
    "Rice (Paddy)", "Wheat", "Maize", "Barley", "Oats",
    "Sorghum (Jowar)", "Pearl Millet (Bajra)", "Finger Millet (Ragi)",
    "Foxtail Millet", "Little Millet", "Kodo Millet", "Proso Millet",
    "Barnyard Millet", "Teff",
    "Red Gram (Pigeon Pea)", "Green Gram (Moong)", "Black Gram (Urad)",
    "Bengal Gram (Chickpea)", "Lentil (Masoor)", "Field Pea",
    "Cowpea", "Horse Gram", "Moth Bean", "Lablab Bean",
    "Rajma (Kidney Bean)", "Soybean",
    "Groundnut", "Mustard", "Rapeseed", "Sunflower",
    "Sesame", "Linseed", "Safflower", "Castor",
    "Niger Seed", "Taramira", "Oil Palm",
    "Sugarcane", "Sugar Beet", "Sweet Potato",
    "Tapioca (Cassava)", "Yam", "Arrowroot",
    "Cotton", "Jute", "Mesta", "Flax",
    "Sunn Hemp", "Ramie", "Kenaf",
    "Tea", "Coffee", "Rubber", "Cocoa",
    "Coconut", "Arecanut", "Cashew", "Walnut",
    "Almond", "Pistachio",
    "Mango", "Banana", "Apple", "Grapes",
    "Orange", "Mandarin", "Sweet Orange",
    "Lemon", "Lime", "Guava", "Papaya",
    "Pineapple", "Pomegranate", "Jackfruit",
    "Sapota", "Custard Apple", "Watermelon",
    "Muskmelon", "Litchi", "Peach", "Plum",
    "Pear", "Fig", "Strawberry", "Kiwi",
    "Amla", "Bael", "Jamun", "Avocado",
    "Dragon Fruit",
    "Tomato", "Brinjal", "Chilli", "Capsicum",
    "Okra", "Cucumber", "Bottle Gourd",
    "Ridge Gourd", "Bitter Gourd", "Snake Gourd",
    "Pumpkin", "Potato", "Onion", "Garlic",
    "Carrot", "Radish", "Beetroot", "Turnip",
    "Cabbage", "Cauliflower", "Broccoli",
    "Knol-khol", "Spinach", "Amaranthus",
    "Fenugreek", "Lettuce", "Drumstick",
    "Turmeric", "Ginger", "Black Pepper",
    "Cardamom", "Clove", "Cinnamon",
    "Nutmeg", "Coriander", "Cumin",
    "Fennel", "Fenugreek Seed", "Ajwain",
    "Mustard Seed", "Asafoetida", "Vanilla",
    "Tulsi", "Ashwagandha", "Aloe Vera",
    "Neem", "Lemongrass", "Vetiver",
    "Isabgol", "Senna", "Kalmegh",
    "Stevia", "Patchouli", "Palmarosa",
    "Fodder Maize", "Fodder Sorghum",
    "Napier Grass", "Guinea Grass",
    "Berseem", "Lucerne",
    "Fodder Cowpea", "Fodder Bajra"
  ];

  const handleLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported ❌");
      return;
    }

    navigator.geolocation.getCurrentPosition(async (position) => {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${position.coords.latitude}&lon=${position.coords.longitude}`
      );

      const data = await response.json();
      const address = data.address;

      setLocation({
        village: address.village || address.suburb || "N/A",
        mandal: address.county || "N/A",
        district: address.state_district || "N/A",
        state: address.state || "N/A",
        country: address.country || "N/A",
        pincode: address.postcode || "N/A"
      });

      setLocationFetched(true);
    });
  };

  const handleRecommendation = () => {
    if (!waterAvailability) {
      alert("Please select water availability 🌊");
      return;
    }
    navigate("/result");
  };

  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        backgroundImage: `url(${homebg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial"
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(0,0,0,0.75)",
          padding: "50px",
          borderRadius: "20px",
          width: "560px",
          textAlign: "center",
          color: "white",
          boxShadow: "0 0 40px rgba(0,0,0,0.6)"
        }}
      >
        <h1 style={{ fontSize: "32px", marginBottom: "10px" }}>
          KRISHI SAATHI <span style={{ color: "#7CFC00" }}>AI</span>
        </h1>

        <p style={{ marginBottom: "25px", color: "#ddd" }}>
          Smart Farming Solutions
        </p>

        <button style={greenButton} onClick={handleLocation}>
          📍 Enable Location
        </button>

        {locationFetched && location && (
          <p style={{ fontSize: "14px", marginBottom: "15px" }}>
            {location.village}(v), {location.mandal}(m),
            {location.district}(dist), {location.state},
            {location.country} - {location.pincode}
          </p>
        )}

        <div style={{ marginBottom: "20px" }}>
          <input
            type="file"
            accept=".pdf,image/*"
            onChange={(e) => setSelectedFile(e.target.files[0])}
          />
        </div>

        <div style={{ marginBottom: "25px" }}>
          <p style={{ marginBottom: "12px" }}>🌊 Water Availability:</p>

          <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
            {["Fully Irrigated", "Partially Irrigated", "Rain Based"].map((option) => (
              <div
                key={option}
                onClick={() => setWaterAvailability(option)}
                style={{
                  padding: "12px 18px",
                  borderRadius: "10px",
                  cursor: "pointer",
                  fontSize: "14px",
                  fontWeight: "bold",
                  border: "2px solid #66bb6a",
                  backgroundColor:
                    waterAvailability === option ? "#2e7d32" : "transparent",
                  color:
                    waterAvailability === option ? "white" : "#66bb6a"
                }}
              >
                {option}
              </div>
            ))}
          </div>
        </div>

        <button style={greenButton} onClick={handleRecommendation}>
          Get Recommendations
        </button>

        <div style={{ margin: "25px 0", color: "#ccc" }}>
          -------- OR --------
        </div>

        <select
          value={selectedCrop}
          onChange={(e) => setSelectedCrop(e.target.value)}
          style={{
            width: "100%",
            padding: "14px",
            borderRadius: "10px",
            border: "2px solid #66bb6a",
            backgroundColor: "#f1f8e9",
            color: "#1b5e20",
            fontWeight: "bold"
          }}
        >
          <option value="">Select Crop Manually</option>
          {crops.map((crop, index) => (
            <option key={index} value={crop}>
              {crop}
            </option>
          ))}
        </select>

        {selectedCrop && (
          <div
            style={{
              marginTop: "12px",
              padding: "10px",
              borderRadius: "8px",
              backgroundColor: "#1b5e20",
              color: "white",
              fontWeight: "bold"
            }}
          >
            🌾 Selected Crop: {selectedCrop}

            <div style={{ marginTop: "10px" }}>
              <button
                style={greenButton}
                onClick={() =>
                  navigate("/varieties", {
                    state: { cropName: selectedCrop }
                  })
                }
              >
                Get Varieties
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const greenButton = {
  width: "100%",
  padding: "15px",
  marginBottom: "20px",
  borderRadius: "10px",
  border: "none",
  background: "linear-gradient(90deg,#2e7d32,#66bb6a)",
  color: "white",
  fontSize: "16px",
  fontWeight: "bold",
  cursor: "pointer"
};

export default Home;