import { ContentPage } from "@/components/routes/content-page";
import { RouteFareTable } from "@/components/routes/route-fare-table";
import { landingPages } from "@/content/landing-pages";
import { pageMetadata } from "@/lib/seo/metadata";

const path = "/services/intercity-transfers/";
const content = landingPages[path];

export const metadata = pageMetadata(path, content.title, content.description);

export default function Page() {
  return <ContentPage path={path} content={content}><RouteFareTable /></ContentPage>;
}
