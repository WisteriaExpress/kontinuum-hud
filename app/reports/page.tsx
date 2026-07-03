import reports from "@/data/reports.json";
import { HudPanel } from "@/components/HudPanel";
import { ReportBlock } from "@/components/ReportBlock";
import { BugReportExport } from "@/components/BugReportExport";

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <HudPanel title="Raporty HUD" subtitle="Klasyfikacje, ostrzeżenia, audyty i statusy systemowe" status={`${reports.length} raportów`}>
        <BugReportExport />
      </HudPanel>
      <div className="grid gap-4 lg:grid-cols-2">
        {reports.map((report) => <ReportBlock key={report.id} report={report} />)}
      </div>
    </div>
  );
}
