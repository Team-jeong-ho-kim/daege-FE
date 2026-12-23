import { request } from "@api/client";

export function updatePost(boardId, data) {
  return request(`/board/${boardId}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}
