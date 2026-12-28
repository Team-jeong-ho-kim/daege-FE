import { request } from "@api/client";

export default function updateTemplate(templateId, data) {
  return request(`/templates/${templateId}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}
