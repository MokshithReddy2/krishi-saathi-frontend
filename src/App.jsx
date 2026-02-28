import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import Home from "./pages/Home";
import Result from "./pages/Result";
import Varieties from "./pages/Varieties";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Authentication Routes */}
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Main Application Routes */}
        <Route path="/home" element={<Home />} />
        <Route path="/result" element={<Result />} />
        <Route path="/varieties" element={<Varieties />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;