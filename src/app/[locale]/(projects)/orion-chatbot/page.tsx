import { getTranslations } from "next-intl/server";
import { pageMetadata } from "@/lib/metadata";
import Project from "@/components/ui/Project";
import { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const projects = await getTranslations({
    locale,
    namespace: "projects_content",
  });

  return pageMetadata({
    locale,
    path: "/orion-chatbot",
    title: "Orion Chatbot - Melvin Jones Repol",
    description: projects("project_orion_description"),
    keywords: [
      "Orion Chatbot",
      "Facebook Messenger Bot",
      "Chatbot",
      "Multi-account Management",
      "271 Commands",
      "Messenger Automation",
      "AI Chatbot",
      "Orion Bot",
    ],
  });
}

const Images = [
  "/images/orion-1.webp",
  "/images/orion-2.webp",
  "/images/orion-3.webp",
  "/images/orion-4.webp",
  "/images/orion-5.webp",
  "/images/orion-6.webp",
];

const SoftwareApplication = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Orion Chatbot",
  operatingSystem: "CrossPlatform",
  applicationCategory: "Chatbot",
  applicationSubCategory: "MessagingApplication",
  description:
    "Meet the lightning-fast Facebook Messenger chatbot, seamlessly managing multiple accounts with access to 271 commands.",
  creator: {
    "@type": "Person",
    name: "Melvin Jones Repol",
    url: "https://www.melvinjonesrepol.com",
  },
  offers: {
    "@type": "Offer",
    price: "0",
  },
};

const features = [
  {
    title: "Lightning-Fast Performance",
    description:
      "Experience rapid response times and seamless interactions with the Orion Chatbot, designed to provide an efficient messaging experience on Facebook Messenger.",
  },
  {
    title: "Multi-Account Management",
    description:
      "Easily manage multiple Facebook Messenger accounts with Orion Chatbot, allowing you to switch between accounts effortlessly and stay organized.",
  },
  {
    title: "271 Commands at Your Fingertips",
    description:
      "Unlock a wide range of functionalities with access to 271 commands, enabling you to automate responses, manage conversations, and enhance your Messenger experience.",
  },
];

export default function OrionChatbot() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(SoftwareApplication),
        }}
      />

      <Project
        project={{
          title: "Orion Chatbot",
          description:
            "Meet the lightning-fast Facebook Messenger chatbot, seamlessly managing multiple accounts with access to 271 commands.",
          description_long:
            "Orion Chatbot is a powerful Facebook Messenger chatbot designed to provide users with a seamless and efficient messaging experience. With its lightning-fast response times and robust features, Orion Chatbot allows users to manage multiple accounts effortlessly. It boasts an impressive array of 271 commands, enabling users to perform a wide range of tasks and interactions within the Messenger platform. Whether you're looking to automate responses, manage conversations, or access various functionalities, Orion Chatbot is your go-to solution for enhancing your Messenger experience.",
          view_source_url: "https://github.com/mrepol742/project-orion",
          is_open_source: true,
          is_no_longer_maintained: true,
          is_freeware: false,
          license: "GNU General Public License v3.0",
          image_size: { width: 720, height: 1600 },
          preview_image: "/images/orion-1.webp",
          preview_image_alt: "Orion Chatbot Preview Image",
          features,
          images: Images,
          resources: [
            {
              title: "Canis Chatbot is the successor to Orion Chatbot",
              url: "/canis-chatbot",
            },
            {
              title: "View Source Code on Github",
              url: "https://github.com/mrepol742/project-orion",
            },
          ],
        }}
      />
    </>
  );
}
