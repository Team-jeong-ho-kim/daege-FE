import { request } from "@api/client";

export default function getMyPage() {
  return request("/profile", {
    method: "GET",
  });
}
