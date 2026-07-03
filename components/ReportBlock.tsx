export function ReportBlock({ report }: { report: any }) {
  return (
    <article className="rounded-2xl border border-cyan-200/20 bg-slate-950/80 p-5 font-mono text-sm text-cyan-50">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-cyan-200/20 pb-3">
        <h3 className="text-base font-semibold text-amber-100">{report.title}</h3>
        <div className="flex gap-2 text-xs uppercase tracking-widest text-cyan-100/60">
          <span>{report.level}</span>
          <span>{report.status}</span>
        </div>
      </div>
      {report.content.target ? <p>CEL: {report.content.target}</p> : null}
      {report.content.classification ? <p>KLASYFIKACJA: {report.content.classification}</p> : null}
      {report.content.certainty ? <p>PEWNOŚĆ: {report.content.certainty}</p> : null}
      {report.content.summary ? <p className="mt-3 whitespace-pre-wrap text-cyan-50/80">{report.content.summary}</p> : null}
      {report.content.lines?.length ? (
        <div className="mt-3 space-y-1 text-amber-100/90">
          {report.content.lines.map((line: string) => <p key={line}>{line}</p>)}
        </div>
      ) : null}
    </article>
  );
}
