import React, { useState } from "react";
import styled from "@emotion/styled";
import Button from "@components/SelectButton";
import Input from "@components/input";
import bgImage from "@assets/login.png";
import { useNavigate } from "react-router-dom";

export default function SignUp() {
  const [password, setPassword] = useState("");
  const [major, setMajor] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  function isStep2Valid() {
    if (password.trim() == "" || major == null) {
      alert(
        "비밀번호 또는 전공이 올바르게 입력되지않았습니다. 다시 확인해주세요.",
      );
      return;
    }
    alert("회원가입이 완료되었습니다.");
    navigate("/home");
  }

  return (
    <Background>
      <Card>
        <Title>sign up</Title>

        <StepIndicatorContainer>
          <Dot />
          <Dot $active />
        </StepIndicatorContainer>

        <Form
          onSubmit={(e) => {
            e.preventDefault();
            isStep2Valid();
          }}
        >
          <Input
            text="비밀번호"
            /* showPassword 상태에 따라 type을 동적으로 변경 */
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            showPasswordToggle={
              true
            } /* 토스트/아이콘 표시 여부를 true로 전달 */
            onIconClick={() => setShowPassword((p) => !p)}
          />

          <FormGroup>
            <Label>전공을 선택해주세요</Label>
            <MajorButtonGroup>
              <Button
                type="button"
                isSelected={major === "FE"}
                onClick={() => setMajor("FE")}
              >
                FE
              </Button>
              <Button
                type="button"
                isSelected={major === "BE"}
                onClick={() => setMajor("BE")}
              >
                BE
              </Button>
            </MajorButtonGroup>
          </FormGroup>

          <Button type="submit" isSelected={true}>
            회원가입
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
  background-color: #fff;
  padding: 48px 40px;
  border-radius: 20px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
  text-align: center;
  box-sizing: border-box;
`;

const Title = styled.h1`
  font-size: 2rem;
  font-weight: 700;
  color: #111;
  margin: 0 0 12px 0;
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
  transition: background-color 0.2s ease;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 14px;

  & > div:first-of-type {
    margin-top: 32px;
  }

  & > button[type="submit"] {
    height: 44px;
    font-size: 0.95rem;
    margin-top: 40px;
  }
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  width: 100%;
`;

const Label = styled.label`
  font-size: 0.85rem;
  font-weight: 600;
  color: #333;
`;

const MajorButtonGroup = styled.div`
  display: flex;
  gap: 10px;
  width: 100%;

  button {
    height: 42px;
    font-size: 0.9rem;
  }
`;
