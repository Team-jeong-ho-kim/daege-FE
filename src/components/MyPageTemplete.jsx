import styled from "@emotion/styled";

export default function MyPageTempletes({ title, Text }) {
  return (
    <>
      <Templete>
        <TempleteBtn>{title}</TempleteBtn>
        <TempleteText>{Text}</TempleteText>
      </Templete>
    </>
  );
}

const TempleteBtn = styled.span`
  font-size: 2em;
`;

const TempleteText = styled.p`
  color: #999;
  margin: 0;
`;

const Templete = styled.button`
  background-color: #f8f8f8;
  border-radius: 8px;
  padding: 8px;
  width: 100%;
  height: 150px;
  box-sizing: border-box;
  border: none;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 8px;
  cursor: pointer;
`;
