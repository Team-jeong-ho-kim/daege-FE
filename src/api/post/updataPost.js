import { request } from "@api/client";

export function updatePost(boardId, data) {
  return request(`/board/${boardId}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}
