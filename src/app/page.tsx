import fs from "node:fs";
import path from "node:path";
import SiteScripts from "@/components/SiteScripts";
import { urlFor } from "@/site/config";

export const dynamic = "force-static";

/* The landing is static markup (src/site/landing.html) brought to life by the
   scripts in src/site: language switch, industry switch, product views and links.
   It is read once at build time; the page is prerendered. Configured links get
   their real href here, so sign-up and sign-in work before (or without) any script. */
const markup = fs
  .readFileSync(path.join(process.cwd(), "src/site/landing.html"), "utf8")
  .replace(/<a ([^>]*?)data-link="([a-z]+)"/g, (tag, attrs: string, key: string) => {
    const url = urlFor(key);
    return url ? `<a ${attrs}href="${url}" data-link="${key}"` : tag;
  });

export default function Home() {
  return (
    <>
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: markup }} />
      <SiteScripts />
    </>
  );
}
