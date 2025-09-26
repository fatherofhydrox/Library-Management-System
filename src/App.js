import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Books from "./Pages/Books.jsx";
import Add from "./Pages/Add.jsx";
import Update from "./Pages/Update.jsx";
import "./style.css";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Books />} />
          <Route path="/add" element={<Add />} />
          <Route path="/update/:id" element={<Update />} />
          <Route path="*" element={<h2>Page Not Found</h2>} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
