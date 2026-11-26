import { RepairHomepage } from "@/components/numunix/RepairHomepage";
import { repairHomepageHead } from "@/content/repair-homepage-meta";
import { toMetadata, StructuredData } from "@/lib/page-seo";
const head = repairHomepageHead("electronics");
export const metadata = toMetadata(head);
export default function ElectronicsPage() {
  return (
    <>
      <StructuredData head={head} />
      <RepairHomepage category="electronics" />
    </>
  );
}
