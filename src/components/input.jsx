import React from "react";
import styled from "@emotion/styled";
import EyeIcon from "@assets/eye.svg";
import EyeOFFIcon from "@assets/eye-off.svg";

export default function Input({
  text,
  type = "text",
  value,
  onChange,
  showPasswordToggle = false,
  onIconClick,
}) {
  return (
    <InputWrapper>
      <Label htmlFor="input-1">{text}</Label>
      <InputContainer>
        <StyledInput
          id="input-1"
          placeholder={`${text}를 입력해주세요`}
          type={type}
          value={value}
          onChange={onChange}
        />
        {showPasswordToggle && (
          <Icon
            src={type === "text" ? EyeIcon : EyeOFFIcon}
            alt="비밀번호 토글 아이콘"
            onClick={onIconClick}
          />
        )}
      </InputContainer>
    </InputWrapper>
  );
}

const InputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
`;

const Label = styled.label`
  display: flex;
  justify-content: start;
  align-items: center;
  margin-top: 8px;
  margin-bottom: 4px;
  font-size: 0.85rem;
  font-weight: 400;
  color: #333333;
`;

const InputContainer = styled.div`
  position: relative;
  width: 100%;
`;

const StyledInput = styled.input`
  width: 100%;
  height: 40px;
  padding: 0 42px 0 16px;
  border-radius: 10px;
  box-sizing: border-box;
  font-size: 0.85rem;
  border: none;
  background-color: #f8f8f8;

  &::placeholder {
    color: #c9c9c9;
  }
`;

const Icon = styled.img`
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  cursor: pointer;
  width: 22px;
  height: 22px;
`;
