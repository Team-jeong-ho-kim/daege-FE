import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import App from "./App.jsx";
import PostPart from "./PostCreate.jsx";
import TempleteSelect from "./TempleteSelect.jsx";
import TempleteChoice from "./TempletesChoice.jsx";
import PostView from "./Post-view.jsx";
import TempleteCreate from "./TempleteCreate.jsx";
import Templeteview from "./Templete-view.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/post/create/:id" element={<PostPart />} />
        <Route path="/post/:id" element={<PostView />} />
        <Route path="/templetes/:id" element={<Templeteview />} />
        <Route path="/templete/select" element={<TempleteSelect />} />
        <Route path="/templete" element={<TempleteChoice />} />
        <Route path="/templete/create/:id" element={<TempleteCreate />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
