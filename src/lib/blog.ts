const BLOG_API_KEY = process.env.BLOG_API_KEY;

export type BlogImage = {
  id: string;
  filename: string;
  mimeType: string;
  meta: {
    storageKey: string;
  };
};

export type BlogItem = {
  id: string;
  slug: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  scheduledAt: null | string;
  locale: string;
  translationGroup: string;
  title: string;
  featured_image: null | BlogImage;
  content: string[];
  excerpt: string;
};

export const BLOG_URL = "https://blog.melvinjonesrepol.com/api/posts?limit=10";

export async function fetchBlog(): Promise<BlogItem[]> {
  if (!BLOG_API_KEY) throw new Error("Missing BLOG_API_KEY in environment");

  const res = await fetch(BLOG_URL, {
    headers: {
      Authorization: "Bearer " + BLOG_API_KEY,
      "User-Agent": "Mozilla/5.0 (compatible; melvinjonesrepol/1.0; blog)",
    },
  });
  if (!res.ok) throw new Error(`Blog API fetch failed: ${res.status}`);

  const data = await res.json();

  return data.posts.map((post: { data: BlogItem[] }) => post.data);
}
