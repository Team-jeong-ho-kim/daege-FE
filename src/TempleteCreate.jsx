import styled from "@emotion/styled";
import Header from "@components/header.jsx";
import Text from "@components/TextInput.jsx";

import Profile from "@assets/profile.svg";
import Back from "@assets/left-arrow.svg";
import Trash from "@assets/trash.svg";

import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function TempleteMake() {
  const [isFirstVisit, setIsFirstVisit] = useState(false);
  const { id } = useParams();
  const isNewTemplate = id === "new";
  const navigate = useNavigate();
  const [contents, setContents] = useState([]);
  const [length, setLength] = useState(300);
  const [contentTitle, setContentTitle] = useState("");
  const [texts, setTexts] = useState(() => {
    if (isNewTemplate) return [];
    const templetes = JSON.parse(localStorage.getItem("templetes")) || [];
    const selectedTemplete = templetes.find((item) => String(item.id) === id);
    return selectedTemplete?.fields || [];
  });
  const [isModalOpen, setIsModalOpen] = useState(id === "new");
  const [delModalOpen, setDelModalOpen] = useState(false);
  const [templateName, setTemplateName] = useState("");
  const [description, setDescription] = useState("");
  const date = new Date();
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const handleContentChange = (index, value, contentTitle) => {
    setContents((prev) => {
      const next = [...prev];
      next[index] = {
        title: contentTitle,
        value: value,
      };
      return next;
    });
  };

  const addText = () => {
    if (!contentTitle.trim()) return;

    const newText = {
      id: Date.now(),
      title: contentTitle,
      length: length,
    };

    setTexts((prev) => [...prev, newText]);

    const templetes = JSON.parse(localStorage.getItem("templetes")) || [];

    const updatedTempletes = templetes.map((templete) => {
      if (String(templete.id) === id) {
        return {
          ...templete,
          fields: [...(templete.fields || []), newText],
        };
      }

      return templete;
    });

    localStorage.setItem("templetes", JSON.stringify(updatedTempletes));

    setContentTitle("");
  };

  // async function PostUp() {
  //   try {
  //     const response = await fetch("/board", {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify({
  //         title: title,
  //         contents: contents,
  //         Templete: id,
  //       }),
  //     });

  //     if (!response.ok) {
  //       throw new Error("게시글 저장 실패");
  //     }
  //     const data = await response.json();

  //     navigate(`/post/${data.id}`);
  //   } catch (error) {
  //     console.error(error);
  //   }
  // }

  const saveTemplate = () => {
    console.log("저장 버튼 클릭 시 texts:", texts);
    if (!templateName.trim()) {
      alert("템플릿 이름을 입력해주세요.");
      return;
    }

    const templetes = JSON.parse(localStorage.getItem("templetes")) || [];

    const newTemplate = {
      id: Date.now(),
      title: templateName,
      description: description,
      fields: texts,
      type: "template",
    };
    templetes.push(newTemplate);

    localStorage.setItem("templetes", JSON.stringify(templetes));

    setIsModalOpen(false);
    setDelModalOpen(false);
    navigate(`/templete/create/${newTemplate.id}`);
  };

  function PostUp() {
    try {
      const templetes = JSON.parse(localStorage.getItem("templetes")) || [];

      const template = templetes.find((item) => String(item.id) === id);

      if (!template) {
        alert("템플릿을 찾을 수 없습니다.");
        return;
      }

      const newPost = {
        id: Date.now(),
        type: "post",
        title: template.title,
        description: template.description,
        contents: contents,
        fields: template.fields,
        Templete: id,
      };

      templetes.push(newPost);

      localStorage.setItem("templetes", JSON.stringify(templetes));

      navigate(`/templete`);
    } catch (error) {
      console.error(error);
    }
  }

  const deleteTemplate = (id) => {
    const templetes = JSON.parse(localStorage.getItem("templetes")) || [];

    const updatedTempletes = templetes.filter(
      (item) => String(item.id) !== String(id),
    );

    localStorage.setItem("templetes", JSON.stringify(updatedTempletes));
    navigate("/templete");
  };

  useEffect(() => {
    const visited = localStorage.getItem(`visited_${id}`);

    if (!visited) {
      setIsFirstVisit(true);
      localStorage.setItem(`visited_${id}`, "true");
    }
  }, [id]);

  return (
    <>
      <HeaderStyle>
        <Header />
      </HeaderStyle>
      <BackBtn
        src={Back}
        width="32px"
        height="32px"
        onClick={() => navigate("-1", { replace: true })}
      />
      <Trashcan
        onClick={() => {
          setDelModalOpen(true);
        }}
      >
        <img src={Trash} width="24px" height="24px" />
        <span>삭제</span>
      </Trashcan>
      <SideBar>
        <nav>
          <label htmlFor="contentTitle">본문 제목 : </label>
          <br />
          <input
            type="text"
            name="contentTitle"
            id="contentTitle"
            placeholder="ex) 8교시"
            value={contentTitle}
            onChange={(e) => setContentTitle(e.target.value)}
          />
        </nav>
        <nav>
          <label htmlFor="content">본문 길이 : </label>
          <br />
          <input
            name="content"
            id="content"
            type="number"
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
          />
        </nav>
        <button type="button" onClick={addText}>
          입력창 생성
        </button>
      </SideBar>
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          if (isNewTemplate) {
            setIsModalOpen(true);
          } else {
            PostUp();
          }
        }}
      >
        <ProfileContainer>
          <img src={Profile} />
          <Info>
            <Name>
              <span>최재우</span>
              <Major>FE</Major>
            </Name>
            <Dates>{`${year}-${month}-${day}`}</Dates>
          </Info>
        </ProfileContainer>
        <BorderLine />
        <Align>
          {(isNewTemplate ? texts : texts).map((text, index) => (
            <Text
              key={text.id}
              title={text.title}
              length={text.length}
              onValueChange={(value) =>
                handleContentChange(index, value, text.title)
              }
            />
          ))}
        </Align>
        <BorderLine />
        <Align>
          <Btn>
            <SubmitBtn type="submit">제작하기</SubmitBtn>
          </Btn>
        </Align>
      </form>
      {isModalOpen && (
        <ModalOverlay>
          <ModalBox>
            <h2>게시물 제작</h2>

            <nav>
              <label htmlFor="templateName">템플릿 이름</label>
              <input
                id="templateName"
                value={templateName}
                onChange={(e) => setTemplateName(e.target.value)}
                placeholder="템플릿 이름"
              />
            </nav>

            <nav>
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="템플릿 설명"
              />
            </nav>

            <div>
              <button
                type="button"
                onClick={() => {
                  setIsModalOpen(false);
                  navigate("/templete");
                }}
              >
                취소
              </button>

              <button type="button" onClick={saveTemplate}>
                저장
              </button>
            </div>
          </ModalBox>
        </ModalOverlay>
      )}
      {delModalOpen && (
        <ModalOverlay>
          <ModalBox>
            <div>
              <button
                type="button"
                onClick={() => {
                  setDelModalOpen(false);
                }}
              >
                취소
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  deleteTemplate(id);
                }}
              >
                확인
              </button>
            </div>
          </ModalBox>
        </ModalOverlay>
      )}
    </>
  );
}

const HeaderStyle = styled.div`
  background-color: #fce7e3;
`;

const BorderLine = styled.hr`
  width: 70%;
`;

const Align = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

const SubmitBtn = styled.button`
  background-color: #eb5757;
  border: none;
  border-radius: 8px;
  padding: 4px;
  width: 8%;
  height: 40px;
  color: white;
  cursor: pointer;
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 5px 5px #ff8181;
  }
`;

const Btn = styled.div`
  display: flex;
  justify-content: flex-end;
  width: 70%;
  margin: 8px;
`;

const ProfileContainer = styled.div`
  margin: 0 auto;
  width: 70%;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  padding: 12px;
  gap: 16px;
`;

const Info = styled.div`
  display: flex;
  flex-direction: column;
`;

const Dates = styled.span`
  color: #999;
  font-size: 16px;
`;

const Name = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
`;

const Major = styled.span`
  color: #eb5757;
`;

const BackBtn = styled.img`
  margin: 0 8%;
  padding-top: 24px;
  cursor: pointer;
`;

const SideBar = styled.aside`\
  display: flex;
  position: absolute;
  flex-direction: column;
  gap: 16px;
  top: 300px;
  right: 25px;
  border: 1px solid black;
  border-radius: 20px;
  padding: 8px;

  input:focus{
    outline:none;
  }
  input{
    border:none;
  }
  button{
    background-color:#eb5757;
    border:none;
    border-radius: 20px;
    padding:4px;
    color: white;
  }
`;

const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
`;

const ModalBox = styled.div`
  background: white;
  width: 400px;
  padding: 24px;
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;

  nav {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  input,
  textarea {
    padding: 10px;
    border: 1px solid #ddd;
    border-radius: 8px;
  }

  textarea {
    resize: vertical;
    min-height: 100px;
  }
`;

const Trashcan = styled.div`
  display: flex;
  gap: 8px;
  position: absolute;
  top: 80px;
  right: 250px;
  color: red;
  cursor: pointer;
  &:hover {
    color: #f77272;
  }
`;
