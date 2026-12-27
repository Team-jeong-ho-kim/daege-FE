import { request } from "@api/client";

export default function getMyPage() {
  return request("/api/profile", {
    method: "GET",
  });
}
