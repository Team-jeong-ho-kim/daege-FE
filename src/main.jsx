import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "@/App.jsx";
import Signup1 from "@pages/signup/SignUp.jsx";
import Signup2 from "@pages/signup/SignUp2.jsx";
import Login from "@pages/login/login.jsx";
import MyPage from "@pages/mypage/MyPage.jsx";
import SuperAdmin from "@pages/admin/SuperAdmin.jsx";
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
        <Route path="/" element={<App />}></Route>
        <Route path="/mypage" element={<MyPage />}></Route>
        <Route path="/superadmin" element={<SuperAdmin />}></Route>
        <Route path="/login" element={<Login />} />
        <Route path="/signup1" element={<Signup1 />} />
        <Route path="/signup2" element={<Signup2 />} />
        <Route path="/main" element={<Main />} />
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
