import React, { useState } from "react";
import styled from "@emotion/styled";
import { useNavigate } from "react-router-dom";
import Button from "@components/SelectButton";
import Input from "@components/input";
import bgImage from "@assets/login.png";

export default function SignUp() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [userId, setUserId] = useState("");

  function isStep2Valid() {
    if (name.trim() == "" || userId.trim() == "") {
      alert(
        "이름 또는 아이디가 올바르게 입력되지않았습니다. 다시 확인해주세요.",
      );
      return;
    }
    navigate("/signup2");
  }

  return (
    <Background>
      <Card>
        <Title>sign up</Title>

        <StepIndicatorContainer>
          <Dot $active />
          <Dot />
        </StepIndicatorContainer>

        <Form
          onSubmit={(e) => {
            e.preventDefault();
            isStep2Valid();
          }}
        >
          <Input
            text="이름"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <Input
            text="아이디"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
          />

          {/* isSelected={true}를 전달하여 항상 빨간색 고정 */}
          <Button type="submit" isSelected={true}>
            다음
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
  background: url(${bgImage}) center/cover no-repeat;
`;

const Card = styled.div`
  width: 420px;
  height: 500px;
  background-color: #ffffff;
  padding: 48px 40px;
  border-radius: 20px;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.08);
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const Title = styled.h1`
  font-size: 2rem;
  font-weight: 700;
  color: #111111;
  margin: 0 0 12px;
`;

const StepIndicatorContainer = styled.div`
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-bottom: 28px;
`;

const Dot = styled.div`
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background-color: ${({ $active }) => ($active ? "#ff6b6b" : "#e0e0e0")};
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: 10px;

  & > div:first-of-type {
    margin-top: 32px;
  }

  & > button[type="submit"] {
    height: 44px;
    font-size: 0.95rem;
    margin-top: 50px;
  }
`;
