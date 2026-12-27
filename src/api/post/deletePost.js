import { request } from "@api/client";

export function deletePost(boardId, data) {
  return request(`/api/board/${boardId}`, {
    method: "DELETE",
    body: JSON.stringify(data),
  });
}
