import { request } from "@api/client";

export default function updateMyPage(data) {
  return request("/api/profile", {
    method: "PUT",
    body: JSON.stringify(data),
  });
}
