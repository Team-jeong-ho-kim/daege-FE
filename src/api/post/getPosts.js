import { request } from "@api/client";

export function getPosts({ id }) {
  return request("/posts");
}
