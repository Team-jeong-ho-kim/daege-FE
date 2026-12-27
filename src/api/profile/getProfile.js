import { request } from "@api/client";

export default function getProfile(id) {
  return request(`/api/profile/${id}`, {
    method: "GET",
  });
}
