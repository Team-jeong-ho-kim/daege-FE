import { request } from "@api/client";

export default function createTemplate(data) {
  return request("/templates", {
    method: "POST",
    body: JSON.stringify(data),
  });
}
