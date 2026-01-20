import { BrowserRouter, Route, Routes } from "react-router";
import "./App.css";
import Registration from "./components/Registration";
import Navbar from "./components/Navbar";
import { Home } from "./pages/Home";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add-staff" element={<Registration />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
