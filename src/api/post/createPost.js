import { request } from "@api/client";

export function createPost(data) {
  return request("/board", {
    method: "POST",
    body: JSON.stringify(data),
  });
}
