import { useState } from "react";
import Home from "./pages/home";
import { Form } from "./pages/form";
import PastDetails from "./pages/PostDetails";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

function App() {
  const [form, setForm] = useState([]);
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Home form={form} setForm={setForm} />} />
          <Route
            path="/form"
            element={<Form form={form} setForm={setForm} />}
          />
          <Route path="/post/:id" element={<PastDetails form={form} />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
