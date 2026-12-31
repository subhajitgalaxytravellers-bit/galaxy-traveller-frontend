import { marked } from "marked";

export function parsePolicy(markdown) {
  const tokens = marked.lexer(String(markdown || ""));

  const sections = [];
  let current = null;

  tokens.forEach((token) => {
    if (token.type === "heading" && token.depth <= 3) {
      if (current) sections.push(current);

      current = {
        title: token.text,
        paragraphs: [],
        list: [],
      };
    }

    // Text written before the first heading used to be dropped silently;
    // keep it in an untitled section so it still shows on the page.
    if (!current) {
      if (token.type !== "paragraph" && token.type !== "list") return;
      current = { title: "", paragraphs: [], list: [] };
    }

    if (token.type === "paragraph") {
      current.paragraphs.push(token.text);
    }

    if (token.type === "list") {
      current.list.push(...token.items.map((i) => i.text));
    }
  });

  if (current) sections.push(current);

  return sections;
}
