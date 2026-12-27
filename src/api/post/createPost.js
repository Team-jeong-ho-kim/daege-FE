import { request } from "@api/client";

export function createPost(data) {
  return request("/api/board", {
    method: "POST",
    body: JSON.stringify(data),
  });
}
