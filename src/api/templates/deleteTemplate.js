import { request } from "@api/client";

export default function deleteTemplate(templateId, data) {
  return request(`/templates/${templateId}`, {
    method: "DELETE",
    body: JSON.stringify(data),
  });
}
