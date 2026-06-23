import { Route, Routes } from "react-router-dom";
import { Header } from "./components/Header.jsx";
import { Dashboard } from "./pages/Dashboard.jsx";
import { About } from "./pages/About.jsx";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
    </>
  );
}
