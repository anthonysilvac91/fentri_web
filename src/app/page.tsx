import fs from "node:fs";
import path from "node:path";
import SiteScripts from "@/components/SiteScripts";

export const dynamic = "force-static";

/* The landing is static markup (src/site/landing.html) brought to life by the
   scripts in src/site: language switch, industry switch, product views and links.
   It is read once at build time; the page is prerendered. */
const markup = fs.readFileSync(path.join(process.cwd(), "src/site/landing.html"), "utf8");

export default function Home() {
  return (
    <>
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: markup }} />
      <SiteScripts />
    </>
  );
}
