import hudConfig from "@/data/hud-config.json";
import season1 from "@/data/season-1.json";
import season2Teaser from "@/data/season-2-teaser.json";
import characters from "@/data/characters.json";
import canon from "@/data/canon.json";
import locations from "@/data/locations.json";
import gallery from "@/data/gallery.json";
import heroAssets from "@/data/hero-assets.json";
import visualLinks from "@/data/visual-links.json";
import mapZones from "@/data/map-zones.json";
import storyRoutes from "@/data/story-routes.json";
import reports from "@/data/reports.json";
import bugReporting from "@/data/bug-reporting.json";
import notesConfig from "@/data/notes-config.json";
import exportConfig from "@/data/export-config.json";
import operationalProtocol from "@/data/operational-protocol.json";
import { getBugReports } from "./bugReports";
import { getOperatorNotes } from "./operatorNotes";

export function getStaticOperatorData() {
  return {
    hudConfig,
    season1,
    season2Teaser,
    characters,
    canon,
    locations,
    gallery,
    heroAssets,
    visualLinks,
    mapZones,
    storyRoutes,
    reports,
    bugReporting,
    notesConfig,
    exportConfig,
    operationalProtocol,
  };
}

export function buildOperatorPackage() {
  const staticData = getStaticOperatorData();
  const bugReports = getBugReports();
  const operatorNotes = getOperatorNotes();

  return {
    manifest: {
      packageType: "kontinuum-hud-operator-package",
      packageVersion: "1.0.0-rc.2",
      exportedAt: new Date().toISOString(),
      appName: hudConfig.appName,
      appVersion: hudConfig.appVersion,
      world: hudConfig.world,
      savepoint: hudConfig.system.savepoint,
      localCounts: {
        bugReports: bugReports.length,
        operatorNotes: operatorNotes.length,
      },
      dataCounts: {
        episodes: season1.episodes.length,
        characters: characters.length,
        canon: canon.length,
        locations: locations.length,
        gallery: gallery.length,
        mapZones: mapZones.length,
        storyRoutes: storyRoutes.length,
        reports: reports.length,
        protocol: 1,
      },
      canonNotice: exportConfig.canonRules,
    },
    staticData,
    localData: {
      bugReports,
      operatorNotes,
    },
  };
}

function downloadTextFile(filename: string, content: string, type = "application/json") {
  if (typeof window === "undefined") return;
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export function downloadOperatorPackageJson() {
  const operatorPackage = buildOperatorPackage();
  downloadTextFile("kontinuum-hud-operator-package-v1.0.0-rc.2.json", JSON.stringify(operatorPackage, null, 2));
}

export async function downloadOperatorPackageZip() {
  if (typeof window === "undefined") return;
  const JSZip = (await import("jszip")).default;
  const operatorPackage = buildOperatorPackage();
  const zip = new JSZip();

  zip.file("manifest.json", JSON.stringify(operatorPackage.manifest, null, 2));
  zip.file("full-package.json", JSON.stringify(operatorPackage, null, 2));

  const staticFolder = zip.folder("static-data");
  if (staticFolder) {
    Object.entries(operatorPackage.staticData).forEach(([name, value]) => {
      staticFolder.file(`${name}.json`, JSON.stringify(value, null, 2));
    });
  }

  const localFolder = zip.folder("local-data");
  if (localFolder) {
    localFolder.file("bug-reports.json", JSON.stringify(operatorPackage.localData.bugReports, null, 2));
    localFolder.file("operator-notes.json", JSON.stringify(operatorPackage.localData.operatorNotes, null, 2));
  }

  const docsFolder = zip.folder("docs");
  if (docsFolder) {
    docsFolder.file(
      "README-export.md",
      `# Kontinuum HUD — Pakiet operatorski v1.0.0-rc.2\n\nEksport zawiera dane statyczne aplikacji, Protokół współpracy Monika-HUD, lokalne notatki operatora oraz lokalne raporty nieciągłości HUD.\n\nNotatki i zgłoszenia są robocze. Nie nadpisują kanonu.\n`
    );
  }

  const blob = await zip.generateAsync({ type: "blob" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "kontinuum-hud-operator-package-v1.0.0-rc.2.zip";
  link.click();
  URL.revokeObjectURL(url);
}
