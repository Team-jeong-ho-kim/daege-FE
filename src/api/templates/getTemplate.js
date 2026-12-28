import { request } from "@api/client";

export default function getTemplate(templateId) {
  return request(`/templates/${templateId}`, {
    method: "GET",
  });
}

export default function getTemplates(){
    return request("/templates", {
        method: "GET"
    })
}
