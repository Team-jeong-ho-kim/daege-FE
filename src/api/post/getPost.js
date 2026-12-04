import { request } from "@api/client";

export function getPost(id) {
  return request(`/posts/${id}`);
}
