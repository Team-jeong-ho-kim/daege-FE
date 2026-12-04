import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Main from "@pages/home/main.jsx";
import PostCreate from "@pages/createPost/PostCreate.jsx";
import TempleteChoice from "@pages/createPost/TempletesChoice.jsx";
import TempleteSelect from "@pages/createTemplate/TempleteSelect.jsx";
import TempleteCreate from "@pages/createTemplate/TempleteCreate.jsx";
import PostView from "@pages/view/Post-view.jsx";
import Templeteview from "@pages/view/Templete-view.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/templete" element={<TempleteChoice />} />
        <Route path="/post/create/:id" element={<PostCreate />} />
        <Route path="/post/:id" element={<PostView />} />
        <Route path="/templetes/:id" element={<Templeteview />} />
        <Route path="/templete/select" element={<TempleteSelect />} />
        <Route path="/templete/create/:id" element={<TempleteCreate />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
