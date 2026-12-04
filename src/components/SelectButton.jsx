import React from "react";
import styled from "@emotion/styled";

export default function Button({
  children,
  isSelected = false,
  onClick,
  type = "button",
  ...props
}) {
  return (
    <StyledButton
      type={type}
      $isSelected={isSelected}
      onClick={onClick}
      {...props}
    >
      {children}
    </StyledButton>
  );
}

const StyledButton = styled.button`
  width: 100%;
  border: none;
  border-radius: 10px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;

  background-color: ${({ $isSelected }) =>
    $isSelected ? "#ff6b6b" : "#f8f8f8"};
  color: ${({ $isSelected }) => ($isSelected ? "#ffffff" : "#c9c9c9")};

  &:hover {
    opacity: 0.9;
  }
`;
