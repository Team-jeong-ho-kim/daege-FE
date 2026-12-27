import { request } from "@api/client";

export function getPost(boardId) {
  return request(`/api/board/${boardId}`, {
    method: "GET",
  });
}

export function getPosts() {
  return request("/board", {
    method: "GET",
  });
}
