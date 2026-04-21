import { BrowserRouter, Route, Routes } from "react-router-dom";
import Counter from "./component/Counter";
import Register from "./component/Register";
import Login from "./component/Login";
import UserManagement from "./pages/UserManagement";
import LocationManagement from "./pages/LocationManagement";
import Navbar from "./component/Navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/counter" element={<Counter />} />
        <Route path="/users" element={<UserManagement />} />
        <Route path="/locations" element={<LocationManagement />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
