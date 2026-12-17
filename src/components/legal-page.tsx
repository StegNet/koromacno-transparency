import { Container, PageHeader } from "@/components/page-header";
import { site } from "@/config/site";
import { formatDate } from "@/lib/format";

export function LegalPage({ title, lead, children }: { title: string; lead?: React.ReactNode; children: React.ReactNode }) {
  return (
    <>
      <PageHeader title={title} lead={lead} />
      <Container>
        <div className="prose-hr">
          {children}
          <p className="mt-12 text-sm text-muted-ink">Vrijedi od: {formatDate(site.updated)}</p>
        </div>
      </Container>
    </>
  );
}
