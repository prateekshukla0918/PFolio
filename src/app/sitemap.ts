import { origin } from "../config/site";
export default function sitemap() {
  return ["", "/recruiter"].map((path) => ({
    url: origin + path,
  }));
}
