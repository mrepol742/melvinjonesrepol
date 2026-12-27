import Link from "next/link";

type SmartLinkProps = Omit<React.ComponentProps<"a">, "href"> & {
  href: string;
};

/**
 * Pages go through next/link. Files and other sites use a plain anchor, because
 * next/link would prefetch them (several MB for a certificate scan).
 */
export default function SmartLink({ href, ...props }: SmartLinkProps) {
  const isPage = href.startsWith("/") && !/\.\w+$/.test(href);

  return isPage ? (
    <Link href={href} {...props} />
  ) : (
    <a href={href} target="_blank" rel="noopener" {...props} />
  );
}
