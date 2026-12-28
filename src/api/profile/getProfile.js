import { request } from "@api/client";

export default function getProfile(id) {
  return request(`/profile/${id}`, {
    method: "GET",
  });
}
