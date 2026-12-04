import React, { useState } from "react";
import styled from "@emotion/styled";
import Input from "@components/input";
import Button from "@components/SelectButton";
import bgImage from "@assets/login.png";
import { useNavigate } from "react-router-dom";

export default function Login({ onNavigateToSignUp }) {
  const navigate = useNavigate();
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("로그인 시도:", { userId, password });
  };

  return (
    <Background>
      <Card>
        <Title>Login</Title>
        <Subtitle>대마고 동아리 게시판</Subtitle>

        <Form onSubmit={handleSubmit}>
          <Input
            text="아이디"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
          />

          <Input
            text="비밀번호"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            showPasswordToggle={true}
            onIconClick={() => setShowPassword((prev) => !prev)}
          />

          <SignupPrompt>
            아직 계정이 없으신가요?{" "}
            <button type="button" onClick={() => navigate("/signup1")}>
              회원가입
            </button>
          </SignupPrompt>

          <Button type="submit" isSelected={true}>
            로그인
          </Button>
        </Form>
      </Card>
    </Background>
  );
}

const Background = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  width: 100vw;
  background-image: url(${bgImage});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
`;

const Card = styled.div`
  width: 420px;
  height: 500px;
  background-color: #ffffff;
  padding: 48px 40px;
  border-radius: 20px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
  text-align: center;
  box-sizing: border-box;
  flex-shrink: 0;
`;

const Title = styled.h1`
  font-size: 2rem;
  font-weight: 700;
  color: #111111;
  margin: 0 0 12px 0;
`;

const Subtitle = styled.p`
  font-size: 1.25rem;
  color: #999999;
  margin: 0 0 36px 0;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;

  /* 로그인 버튼 스타일 및 여백 */
  & > button[type="submit"] {
    height: 44px;
    font-size: 0.95rem;
  }
`;

const SignupPrompt = styled.div`
  font-size: 0.8rem;
  color: #888888;
  margin-top: -4px;
  margin-bottom: 8px;

  button {
    color: #ff6b6b;
    background: none;
    border: none;
    padding: 0;
    margin-left: 4px;
    font-size: inherit;
    cursor: pointer;
  }
`;
