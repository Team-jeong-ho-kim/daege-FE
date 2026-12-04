import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "@/App.jsx";
import Signup1 from "@pages/signup/SignUp.jsx";
import Signup2 from "@pages/signup/SignUp2.jsx";
import Login from "@pages/login/login.jsx";
import MyPage from "@pages/mypage/MyPage.jsx";
import SuperAdmin from "@pages/admin/SuperAdmin.jsx";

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
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
// 컨트롤 슬래시 주석
