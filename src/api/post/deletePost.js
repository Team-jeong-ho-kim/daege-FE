import { request } from "@api/client";

export function deletePost(boardId, data) {
  return request(`/board/${boardId}`, {
    method: "DELETE",
    body: JSON.stringify(data),
  });
}
