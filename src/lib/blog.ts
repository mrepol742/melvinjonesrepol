export type BlogItem = {
  title: string;
  link: string;
  pubDate: string;
  description: string;
};

export const BLOG_URL = "https://blog.melvinjonesrepol.com";

/** Browser only: the feed sits behind a Cloudflare check that rejects servers. */
export async function fetchBlog(): Promise<BlogItem[]> {
  const res = await fetch(`${BLOG_URL}/rss.xml`, {
    headers: { Accept: "application/rss+xml, application/xml, text/xml" },
  });
  if (!res.ok) throw new Error(`RSS fetch failed: ${res.status}`);

  const parser = new DOMParser();
  const xml = parser.parseFromString(await res.text(), "text/xml");
  if (xml.querySelector("parsererror")) {
    throw new Error("RSS response was not XML (likely a Cloudflare challenge)");
  }

  const plain = (html: string) =>
    parser.parseFromString(html, "text/html").body.textContent?.trim() ?? "";

  return [...xml.querySelectorAll("item")].flatMap((item) => {
    const read = (tag: string) =>
      item.getElementsByTagName(tag)[0]?.textContent?.trim() ?? "";
    const link = read("link");
    if (!/^https?:\/\//.test(link)) return [];

    return {
      title: plain(read("title")),
      link,
      pubDate: read("pubDate"),
      description: plain(read("description")),
    };
  });
}
