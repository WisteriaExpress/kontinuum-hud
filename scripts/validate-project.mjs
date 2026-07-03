import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const errors = [];
const warnings = [];

function fail(message) { errors.push(message); }
function warn(message) { warnings.push(message); }
function exists(rel) { return fs.existsSync(path.join(root, rel)); }
function readJson(rel) {
  const abs = path.join(root, rel);
  try {
    return JSON.parse(fs.readFileSync(abs, 'utf8'));
  } catch (error) {
    fail(`JSON_PARSE: ${rel}: ${error.message}`);
    return null;
  }
}

const requiredFiles = [
  'package.json',
  'next.config.mjs',
  'tsconfig.json',
  'tailwind.config.ts',
  'postcss.config.mjs',
  'app/layout.tsx',
  'app/page.tsx',
  'app/archive/page.tsx',
  'app/timeline/page.tsx',
  'app/archive/[episodeId]/page.tsx',
  'app/characters/page.tsx',
  'app/characters/[characterId]/page.tsx',
  'app/locations/page.tsx',
  'app/locations/[locationId]/page.tsx',
  'app/map/page.tsx',
  'app/routes/page.tsx',
  'app/canon/page.tsx',
  'app/canon/[canonId]/page.tsx',
  'app/gallery/page.tsx',
  'app/reports/page.tsx',
  'app/notes/page.tsx',
  'app/export/page.tsx',
  'app/audit/page.tsx',
  'app/protocol/page.tsx',
  'app/release/page.tsx',
  'app/depths/page.tsx',
  'app/graph/page.tsx',
  'components/BugReportModal.tsx',
  'components/BugReportProvider.tsx',
  'components/BugReportExport.tsx',
  'components/HudPanel.tsx',
  'components/EpisodeCard.tsx',
  'components/EpisodeReaderClient.tsx',
  'components/OperatorNotesPanel.tsx',
  'components/OperatorNotesManager.tsx',
  'components/OperatorPackageExport.tsx',
  'components/CanonAuditPanel.tsx',
  'components/ReleaseCandidatePanel.tsx',
  'components/OperationalProtocolPanel.tsx',
  'components/ReportBlock.tsx',
  'components/EmptyAssetFrame.tsx',
  'components/GalleryFrame.tsx',
  'components/HeroAsset.tsx',
  'components/VisualAsset.tsx',
  'components/MapAtlasClient.tsx',
  'components/StoryRoutesClient.tsx',
  'lib/bugReports.ts',
  'lib/data.ts',
  'lib/types.ts',
  'data/hud-config.json',
  'data/season-1.json',
  'data/season-2-teaser.json',
  'data/characters.json',
  'data/canon.json',
  'data/gallery.json',
  'data/hero-assets.json',
  'data/visual-links.json',
  'data/locations.json',
  'data/map-zones.json',
  'data/story-routes.json',
  'data/reports.json',
  'data/bug-reporting.json',
  'data/notes-config.json',
  'data/export-config.json',
  'data/release-checklist.json',
  'data/operational-protocol.json',
  'docs/audits/content-audit-v1.0.0-rc.5.md',
];

for (const file of requiredFiles) {
  if (!exists(file)) fail(`MISSING_FILE: ${file}`);
}

const episodeReaderPath = path.join(root, 'components/EpisodeReaderClient.tsx');
if (fs.existsSync(episodeReaderPath)) {
  const reader = fs.readFileSync(episodeReaderPath, 'utf8');
  for (const token of ['Tryb czytania', 'Tryb HUD', 'Spis sekcji', 'progress', 'scroll']) {
    if (!reader.includes(token)) fail(`EPISODE_READER: missing ${token}`);
  }
}

const packageJson = readJson('package.json');
const hudConfig = readJson('data/hud-config.json');
const season1 = readJson('data/season-1.json');
const season2 = readJson('data/season-2-teaser.json');
const characters = readJson('data/characters.json');
const canon = readJson('data/canon.json');
const gallery = readJson('data/gallery.json');
const heroAssets = readJson('data/hero-assets.json');
const visualLinks = readJson('data/visual-links.json');
const locations = readJson('data/locations.json');
const mapZones = readJson('data/map-zones.json');
const storyRoutes = readJson('data/story-routes.json');
const reports = readJson('data/reports.json');
const bugConfig = readJson('data/bug-reporting.json');
const notesConfig = readJson('data/notes-config.json');
const exportConfig = readJson('data/export-config.json');
const releaseChecklist = readJson('data/release-checklist.json');
const operationalProtocol = readJson('data/operational-protocol.json');

if (packageJson) {
  for (const script of ['dev', 'build', 'start', 'lint', 'validate']) {
    if (!packageJson.scripts?.[script]) fail(`PACKAGE_SCRIPT_MISSING: ${script}`);
  }
  if (packageJson.version !== '1.0.0-rc.5') fail(`PACKAGE_VERSION: expected 1.0.0-rc.5 got ${packageJson.version}`);
  if (!packageJson.dependencies?.jszip) fail('PACKAGE_DEPENDENCY_MISSING: jszip');
}

if (hudConfig) {
  if (hudConfig.language !== 'POLISH') fail('HUD_CONFIG: language should be POLISH');
  if (!hudConfig.world?.tagline?.includes('Miasto')) fail('HUD_CONFIG: missing world tagline');
}

const episodeIds = new Set();
if (season1) {
  if (!Array.isArray(season1.episodes)) fail('SEASON1: episodes must be an array');
  else {
    if (season1.episodes.length !== 12) fail(`SEASON1: expected 12 episodes, got ${season1.episodes.length}`);
    for (const episode of season1.episodes) {
      if (!episode.id) fail(`SEASON1: episode without id: ${episode.title ?? 'unknown'}`);
      if (episodeIds.has(episode.id)) fail(`SEASON1: duplicate episode id ${episode.id}`);
      episodeIds.add(episode.id);
      for (const field of ['number', 'title', 'knowledgeLayer', 'summary', 'status', 'mysteryTrace']) {
        if (episode[field] === undefined || episode[field] === '') fail(`SEASON1:${episode.id}: missing ${field}`);
      }
    }
    const requiredSections = ['kronikaLadyHudington', 'scenaGlowna', 'raportHud', 'sladTajemnicy', 'echaCodziennosci', 'thomasCnappic', 'cristinaSzczytowna', 'komentarzHud', 'cliffhanger'];
    for (const episode of season1.episodes) {
      if (episode.status !== 'available') fail(`SEASON1:${episode.id}: expected status available after full import`);
      for (const section of requiredSections) {
        if (!episode.sections?.[section]) fail(`SEASON1:${episode.id}: missing section ${section}`);
      }
    }
  }
}

const characterIds = new Set();
if (Array.isArray(characters)) {
  for (const character of characters) {
    if (characterIds.has(character.id)) fail(`CHARACTERS: duplicate id ${character.id}`);
    characterIds.add(character.id);
    for (const field of ['id', 'name', 'type', 'role', 'shortDescription']) {
      if (!character[field]) fail(`CHARACTERS:${character.id ?? 'unknown'}: missing ${field}`);
    }
    if (!Array.isArray(character.canonRules)) fail(`CHARACTERS:${character.id}: canonRules must be an array`);
  }
  const requiredCharacters = ['monika', 'hud', 'nervous', 'mossby', 'summer-bloom', 'cedric-rowe', 'percy', 'brine'];
  for (const id of requiredCharacters) if (!characterIds.has(id)) fail(`CHARACTERS: missing ${id}`);
}

const canonIds = new Set();
if (Array.isArray(canon)) {
  for (const entry of canon) {
    if (canonIds.has(entry.id)) fail(`CANON: duplicate id ${entry.id}`);
    canonIds.add(entry.id);
    for (const field of ['id', 'title', 'category', 'summary', 'description']) {
      if (!entry[field]) fail(`CANON:${entry.id ?? 'unknown'}: missing ${field}`);
    }
    if (!Array.isArray(entry.rules)) fail(`CANON:${entry.id}: rules must be an array`);
  }
  for (const id of ['kontinuum', 'hud', 'ardeni', 'stary-system', 'glebiny', 'piza']) {
    if (!canonIds.has(id)) fail(`CANON: missing ${id}`);
  }
  const ardeni = canon.find((entry) => entry.id === 'ardeni');
  const ardenText = JSON.stringify(ardeni ?? {}).toLowerCase();
  if (!ardeni || !ardeni.rules?.some((rule) => rule.toLowerCase().includes('nie są magiczni'))) {
    fail('CANON: Ardeni must explicitly not be magic');
  }
  if (ardenText.includes('okult') && !ardeni.rules?.some((rule) => rule.toLowerCase().includes('nie są okultystyczni'))) {
    warn('CANON: Ardeni mention occult but no explicit anti-occult rule found');
  }
}


// Cross-reference audit for written content consistency.
if (season1 && Array.isArray(season1.episodes)) {
  const characterIdsForEpisodes = new Set((characters ?? []).map((item) => item.id));
  const canonIdsForEpisodes = new Set((canon ?? []).map((item) => item.id));
  const locationIdsForEpisodes = new Set((locations ?? []).map((item) => item.id));
  const galleryIdsForEpisodes = new Set((gallery ?? []).map((item) => item.id));
  for (const episode of season1.episodes) {
    for (const id of episode.relatedCharacters ?? []) if (!characterIdsForEpisodes.has(id)) fail(`SEASON1:${episode.id}: related character not found ${id}`);
    for (const id of episode.relatedCanon ?? []) if (!canonIdsForEpisodes.has(id)) fail(`SEASON1:${episode.id}: related canon not found ${id}`);
    for (const id of episode.relatedLocations ?? []) if (!locationIdsForEpisodes.has(id)) fail(`SEASON1:${episode.id}: related location not found ${id}`);
    for (const id of episode.relatedGallery ?? []) if (!galleryIdsForEpisodes.has(id)) fail(`SEASON1:${episode.id}: related gallery item not found ${id}`);
  }
}

if (Array.isArray(gallery)) {
  if (gallery.length < 50) warn(`GALLERY: expected imported artwork set, got ${gallery.length}`);
  for (const item of gallery) {
    for (const field of ['id', 'title', 'category', 'canonStatus', 'description']) {
      if (!item[field]) fail(`GALLERY:${item.id ?? 'unknown'}: missing ${field}`);
    }
    if (item.src && item.src.startsWith('/')) {
      const assetPath = item.src.slice(1);
      if (!exists(`public/${assetPath}`)) fail(`GALLERY:${item.id}: missing asset ${item.src}`);
    }
  }
}


if (Array.isArray(heroAssets)) {
  const galleryIds = new Set((gallery ?? []).map((item) => item.id));
  const requiredHeroSlots = ['home', 'hud', 'archive', 'timeline', 'city', 'monika', 'arden', 'depths', 'brine', 'wisteria'];
  const slots = new Set(heroAssets.map((item) => item.slot));
  for (const slot of requiredHeroSlots) {
    if (!slots.has(slot)) fail(`HERO_ASSETS: missing slot ${slot}`);
  }
  for (const item of heroAssets) {
    for (const field of ['id', 'slot', 'label', 'galleryId', 'title', 'src', 'canonStatus', 'description']) {
      if (!item[field]) fail(`HERO_ASSETS:${item.id ?? 'unknown'}: missing ${field}`);
    }
    if (!galleryIds.has(item.galleryId)) fail(`HERO_ASSETS:${item.id}: galleryId not found ${item.galleryId}`);
    if (item.src && item.src.startsWith('/')) {
      const assetPath = item.src.slice(1);
      if (!exists(`public/${assetPath}`)) fail(`HERO_ASSETS:${item.id}: missing asset ${item.src}`);
    }
    const riskyText = `${item.title} ${item.description}`.toLowerCase();
    if ((riskyText.includes('magic') || riskyText.includes('magicz')) && item.canonStatus !== 'inspiration') {
      warn(`HERO_ASSETS:${item.id}: magic-like source text should remain inspiration`);
    }
  }
} else {
  fail('HERO_ASSETS: hero-assets.json must be an array');
}


if (Array.isArray(visualLinks)) {
  const galleryIds = new Set((gallery ?? []).map((item) => item.id));
  const characterIdsForVisual = new Set((characters ?? []).map((item) => item.id));
  const locationIdsForVisual = new Set((locations ?? []).map((item) => item.id));
  for (const item of visualLinks) {
    for (const field of ['entityType', 'entityId', 'galleryId', 'title', 'src', 'canonStatus', 'visualRole', 'canonNote']) {
      if (!item[field]) fail(`VISUAL_LINKS:${item.entityType ?? 'unknown'}:${item.entityId ?? 'unknown'}: missing ${field}`);
    }
    if (!galleryIds.has(item.galleryId)) fail(`VISUAL_LINKS:${item.entityType}:${item.entityId}: galleryId not found ${item.galleryId}`);
    if (item.entityType === 'character' && !characterIdsForVisual.has(item.entityId)) fail(`VISUAL_LINKS: character not found ${item.entityId}`);
    if (item.entityType === 'location' && !locationIdsForVisual.has(item.entityId)) fail(`VISUAL_LINKS: location not found ${item.entityId}`);
    if (item.src && item.src.startsWith('/')) {
      const assetPath = item.src.slice(1);
      if (!exists(`public/${assetPath}`)) fail(`VISUAL_LINKS:${item.entityType}:${item.entityId}: missing asset ${item.src}`);
    }
    const riskyText = `${item.title} ${item.visualRole} ${item.canonNote}`.toLowerCase();
    if ((riskyText.includes('magic') || riskyText.includes('magicz') || riskyText.includes('zaczar')) && !item.canonNote.toLowerCase().includes('nie') && item.canonStatus !== 'inspiration') {
      warn(`VISUAL_LINKS:${item.entityType}:${item.entityId}: magic-like text should be explicitly neutralized or inspiration`);
    }
  }
  for (const id of ['monika', 'hud', 'mossby', 'percy', 'brine']) {
    if (!visualLinks.some((item) => item.entityType === 'character' && item.entityId === id)) fail(`VISUAL_LINKS: missing character asset ${id}`);
  }
  for (const id of ['kontinuum-city', 'wisteria-express', 'poziom-dolny', 'podwodne-obserwatorium-brzegowe']) {
    if (!visualLinks.some((item) => item.entityType === 'location' && item.entityId === id)) fail(`VISUAL_LINKS: missing location asset ${id}`);
  }
} else {
  fail('VISUAL_LINKS: visual-links.json must be an array');
}

if (Array.isArray(locations)) {
  for (const item of locations) {
    for (const field of ['id', 'name', 'type', 'summary']) {
      if (!item[field]) fail(`LOCATIONS:${item.id ?? 'unknown'}: missing ${field}`);
    }
  }
}



if (Array.isArray(mapZones)) {
  const locationIdsForMap = new Set((locations ?? []).map((item) => item.id));
  const canonIdsForMap = new Set((canon ?? []).map((item) => item.id));
  const zoneIds = new Set(mapZones.map((zone) => zone.id));
  if (mapZones.length < 5) fail(`MAP_ZONES: expected at least 5 zones, got ${mapZones.length}`);
  for (const zone of mapZones) {
    for (const field of ['id', 'name', 'subtitle', 'description', 'tone']) {
      if (!zone[field]) fail(`MAP_ZONES:${zone.id ?? 'unknown'}: missing ${field}`);
    }
    if (!Array.isArray(zone.locationIds) || !zone.locationIds.length) fail(`MAP_ZONES:${zone.id}: locationIds must be a non-empty array`);
    if (!Array.isArray(zone.canonIds)) fail(`MAP_ZONES:${zone.id}: canonIds must be an array`);
    if (!Array.isArray(zone.connections)) fail(`MAP_ZONES:${zone.id}: connections must be an array`);
    for (const id of zone.locationIds ?? []) {
      if (!locationIdsForMap.has(id)) fail(`MAP_ZONES:${zone.id}: location not found ${id}`);
    }
    for (const id of zone.canonIds ?? []) {
      if (!canonIdsForMap.has(id)) fail(`MAP_ZONES:${zone.id}: canon not found ${id}`);
    }
    for (const id of zone.connections ?? []) {
      if (!zoneIds.has(id)) fail(`MAP_ZONES:${zone.id}: connected zone not found ${id}`);
    }
  }
  for (const id of ['city-core', 'wisteria-line', 'lower-threshold', 'depths-rim']) {
    if (!zoneIds.has(id)) fail(`MAP_ZONES: missing required zone ${id}`);
  }
} else {
  fail('MAP_ZONES: map-zones.json must be an array');
}

if (Array.isArray(storyRoutes)) {
  const storyRouteIds = new Set(storyRoutes.map((route) => route.id));
  const episodeIdsForRoutes = new Set((season1?.episodes ?? []).map((episode) => episode.id));
  const characterIdsForRoutes = new Set((characters ?? []).map((item) => item.id));
  const canonIdsForRoutes = new Set((canon ?? []).map((item) => item.id));
  const locationIdsForRoutes = new Set((locations ?? []).map((item) => item.id));
  const mapZoneIdsForRoutes = new Set((mapZones ?? []).map((item) => item.id));
  const requiredStoryRoutes = ['route-wisteria', 'route-ardeni', 'route-brine', 'route-monika', 'route-mossby-summer'];
  if (storyRoutes.length < 5) fail(`STORY_ROUTES: expected at least 5 routes, got ${storyRoutes.length}`);
  for (const id of requiredStoryRoutes) {
    if (!storyRouteIds.has(id)) fail(`STORY_ROUTES: missing required route ${id}`);
  }
  for (const route of storyRoutes) {
    for (const field of ['id', 'title', 'subtitle', 'tone', 'status', 'summary']) {
      if (!route[field]) fail(`STORY_ROUTES:${route.id ?? 'unknown'}: missing ${field}`);
    }
    for (const arrayField of ['episodeIds', 'characterIds', 'canonIds', 'locationIds', 'mapZoneIds', 'steps']) {
      if (!Array.isArray(route[arrayField])) fail(`STORY_ROUTES:${route.id}: ${arrayField} must be an array`);
    }
    for (const id of route.episodeIds ?? []) if (!episodeIdsForRoutes.has(id)) fail(`STORY_ROUTES:${route.id}: episode not found ${id}`);
    for (const id of route.characterIds ?? []) if (!characterIdsForRoutes.has(id)) fail(`STORY_ROUTES:${route.id}: character not found ${id}`);
    for (const id of route.canonIds ?? []) if (!canonIdsForRoutes.has(id)) fail(`STORY_ROUTES:${route.id}: canon not found ${id}`);
    for (const id of route.locationIds ?? []) if (!locationIdsForRoutes.has(id)) fail(`STORY_ROUTES:${route.id}: location not found ${id}`);
    for (const id of route.mapZoneIds ?? []) if (!mapZoneIdsForRoutes.has(id)) fail(`STORY_ROUTES:${route.id}: map zone not found ${id}`);
    for (const step of route.steps ?? []) {
      for (const field of ['id', 'label', 'summary', 'hudNote']) {
        if (!step[field]) fail(`STORY_ROUTES:${route.id}: step missing ${field}`);
      }
      if (step.episodeId && !episodeIdsForRoutes.has(step.episodeId)) fail(`STORY_ROUTES:${route.id}: step episode not found ${step.episodeId}`);
    }
  }
} else {
  fail('STORY_ROUTES: story-routes.json must be an array');
}

if (Array.isArray(reports)) {
  for (const report of reports) {
    for (const field of ['id', 'title', 'type', 'level', 'status', 'content']) {
      if (!report[field]) fail(`REPORTS:${report.id ?? 'unknown'}: missing ${field}`);
    }
  }
}

if (!exists('app/search/page.tsx')) fail('SEARCH: missing app/search/page.tsx');
if (!exists('components/SearchClient.tsx')) fail('SEARCH: missing components/SearchClient.tsx');
if (!exists('lib/search.ts')) fail('SEARCH: missing lib/search.ts');



if (exportConfig) {
  if (exportConfig.moduleId !== 'operator-package-export') fail('EXPORT_CONFIG: invalid moduleId');
  const formatIds = new Set((exportConfig.formats ?? []).map((item) => item.id));
  for (const id of ['json', 'zip']) {
    if (!formatIds.has(id)) fail(`EXPORT_CONFIG: missing format ${id}`);
  }
  if (!exportConfig.storage?.bugReportsKey) fail('EXPORT_CONFIG: missing storage.bugReportsKey');
  if (!exportConfig.storage?.operatorNotesKey) fail('EXPORT_CONFIG: missing storage.operatorNotesKey');
}

if (!exists('app/relations/page.tsx')) fail('RELATIONS: missing app/relations/page.tsx');
if (!exists('components/RelationsClient.tsx')) fail('RELATIONS: missing components/RelationsClient.tsx');
if (!exists('lib/relations.ts')) fail('RELATIONS: missing lib/relations.ts');


if (!exists('app/graph/page.tsx')) fail('GRAPH: missing app/graph/page.tsx');
if (!exists('components/CanonGraphClient.tsx')) fail('GRAPH: missing components/CanonGraphClient.tsx');
if (!exists('lib/graph.ts')) fail('GRAPH: missing lib/graph.ts');

if (!exists('app/timeline/page.tsx')) fail('TIMELINE: missing app/timeline/page.tsx');
if (!exists('components/TimelineClient.tsx')) fail('TIMELINE: missing components/TimelineClient.tsx');
if (!exists('lib/timeline.ts')) fail('TIMELINE: missing lib/timeline.ts');

if (bugConfig) {
  const categoryIds = new Set((bugConfig.categories ?? []).map((item) => item.id));
  for (const id of ['technical', 'canon-conflict', 'character-conflict', 'piza']) {
    if (!categoryIds.has(id)) fail(`BUG_CONFIG: missing category ${id}`);
  }
  if (!bugConfig.storage?.localStorageKey) fail('BUG_CONFIG: missing storage.localStorageKey');
}


if (notesConfig) {
  const scopeIds = new Set((notesConfig.scopes ?? []).map((item) => item.id));
  const categoryIds = new Set((notesConfig.categories ?? []).map((item) => item.id));
  for (const id of ['episode', 'character', 'canon', 'general']) {
    if (!scopeIds.has(id)) fail(`NOTES_CONFIG: missing scope ${id}`);
  }
  for (const id of ['observation', 'canon', 'todo', 'question', 'piza']) {
    if (!categoryIds.has(id)) fail(`NOTES_CONFIG: missing category ${id}`);
  }
  if (!notesConfig.storage?.localStorageKey) fail('NOTES_CONFIG: missing storage.localStorageKey');
}



if (releaseChecklist) {
  if (releaseChecklist.version !== '1.0.0-rc.5') fail(`RELEASE: expected version 1.0.0-rc.5, got ${releaseChecklist.version}`);
  if (releaseChecklist.status !== 'showcase-ready') fail('RELEASE: status should be showcase-ready');
  if (!Array.isArray(releaseChecklist.goNoGo) || releaseChecklist.goNoGo.length < 5) fail('RELEASE: goNoGo checklist too short');
  if (!Array.isArray(releaseChecklist.showcaseFlow) || releaseChecklist.showcaseFlow.length < 8) fail('RELEASE: showcaseFlow too short');
  const statuses = new Set(releaseChecklist.goNoGo.map((item) => item.status));
  if (!statuses.has('pass')) fail('RELEASE: expected pass checks');
  if (!statuses.has('manual')) warn('RELEASE: no manual checks declared');
}


if (operationalProtocol) {
  if (operationalProtocol.id !== 'monika-hud-protocol-v1') fail('PROTOCOL: invalid id');
  if (operationalProtocol.status !== 'active') fail('PROTOCOL: status should be active');
  for (const field of ['title', 'version', 'coreSentence', 'operationalRelation', 'activationCommand']) {
    if (!operationalProtocol[field]) fail(`PROTOCOL: missing ${field}`);
  }
  const modeIds = new Set((operationalProtocol.modes ?? []).map((item) => item.id));
  for (const id of ['hud-mode', 'canon-mode', 'dev-mode', 'audyt-mode', 'panika-mode', 'kuchnia-mode']) {
    if (!modeIds.has(id)) fail(`PROTOCOL: missing mode ${id}`);
  }
  const commandText = JSON.stringify(operationalProtocol.commands ?? []).toLowerCase();
  for (const token of ['zrób kolejny krok', 'komenda lenia', 'hud mode on']) {
    if (!commandText.includes(token)) fail(`PROTOCOL: missing command token ${token}`);
  }
  const continuumText = JSON.stringify(operationalProtocol.continuumRules ?? []).toLowerCase();
  for (const token of ['okultyzmu', 'pseudonauki', 'ardeni', 'wypiętrzeniu']) {
    if (!continuumText.includes(token)) fail(`PROTOCOL: missing continuum rule token ${token}`);
  }
}

const routeChecks = [
  ['app/archive/[episodeId]/page.tsx', 'generateStaticParams'],
  ['app/characters/[characterId]/page.tsx', 'generateStaticParams'],
  ['app/locations/[locationId]/page.tsx', 'generateStaticParams'],
  ['app/canon/[canonId]/page.tsx', 'generateStaticParams'],
  ['components/BugReportModal.tsx', 'usePathname'],
  ['components/BugReportExport.tsx', 'exportBugReports'],
  ['app/search/page.tsx', 'SearchClient'],
  ['components/SearchClient.tsx', 'searchHud'],
  ['lib/search.ts', 'getSearchIndex'],
  ['app/relations/page.tsx', 'RelationsClient'],
  ['components/RelationsClient.tsx', 'getRelationGraph'],
  ['lib/relations.ts', 'getRelationGraph'],
  ['app/graph/page.tsx', 'CanonGraphClient'],
  ['components/CanonGraphClient.tsx', 'getVisualGraph'],
  ['components/CanonGraphClient.tsx', 'useSearchParams'],
  ['components/CanonGraphClient.tsx', 'graphPresets'],
  ['app/graph/page.tsx', 'Suspense'],
  ['lib/graph.ts', 'getVisualGraph'],
  ['lib/graph.ts', 'graphPresets'],
  ['app/timeline/page.tsx', 'TimelineClient'],
  ['app/gallery/page.tsx', 'GalleryFrame'],
  ['components/GalleryFrame.tsx', 'onError'],
  ['components/TimelineClient.tsx', 'getTimelineEvents'],
  ['components/TimelineClient.tsx', 'timelinePhases'],
  ['components/HeroAsset.tsx', 'heroAssets'],
  ['components/VisualAsset.tsx', 'visualLinks'],
  ['app/characters/page.tsx', 'VisualAsset'],
  ['app/locations/page.tsx', 'VisualAsset'],
  ['app/gallery/page.tsx', 'HeroAsset'],
  ['lib/timeline.ts', 'getTimelineEvents'],
  ['lib/timeline.ts', 'timelinePhases'],
  ['lib/search.ts', 'map-zone'],
  ['lib/map.ts', 'getMapZones'],
  ['components/MapAtlasClient.tsx', 'AtlasDiagram'],
  ['components/MapAtlasClient.tsx', 'getMapZones'],
  ['app/map/page.tsx', 'MapAtlasClient'],
  ['app/routes/page.tsx', 'StoryRoutesClient'],
  ['components/StoryRoutesClient.tsx', 'getStoryRoutes'],
  ['components/StoryRoutesClient.tsx', 'route-wisteria'],
  ['lib/storyRoutes.ts', 'getStoryRoutes'],
  ['lib/search.ts', 'story-route'],
  ['app/notes/page.tsx', 'OperatorNotesManager'],
  ['app/export/page.tsx', 'OperatorPackageExport'],
  ['app/audit/page.tsx', 'CanonAuditPanel'],
  ['app/release/page.tsx', 'ReleaseCandidatePanel'],
  ['app/protocol/page.tsx', 'OperationalProtocolPanel'],
  ['components/OperationalProtocolPanel.tsx', 'operationalRelation'],
  ['lib/search.ts', 'protocol'],
  ['components/ReleaseCandidatePanel.tsx', 'showcaseFlow'],
  ['components/CanonAuditPanel.tsx', 'getCanonAuditGroups'],
  ['components/CanonAuditPanel.tsx', 'Ardeni'],
  ['lib/canonAuditDashboard.ts', 'getCanonAuditSummary'],
  ['lib/canonAuditDashboard.ts', 'Brine nie mówi'],
  ['lib/canonAuditDashboard.ts', 'Percy pozostaje jamnikiem'],
  ['components/OperatorPackageExport.tsx', 'downloadOperatorPackageJson'],
  ['components/OperatorPackageExport.tsx', 'downloadOperatorPackageZip'],
  ['lib/operatorPackage.ts', 'buildOperatorPackage'],
  ['lib/operatorPackage.ts', 'jszip'],
];
for (const [file, token] of routeChecks) {
  if (exists(file)) {
    const text = fs.readFileSync(path.join(root, file), 'utf8');
    if (!text.includes(token)) fail(`STATIC_CHECK:${file}: missing token ${token}`);
  }
}

const report = {
  generatedAt: new Date().toISOString(),
  status: errors.length ? 'FAILED' : 'OK',
  errors,
  warnings,
  counts: {
    episodes: season1?.episodes?.length ?? 0,
    characters: Array.isArray(characters) ? characters.length : 0,
    canon: Array.isArray(canon) ? canon.length : 0,
    gallery: Array.isArray(gallery) ? gallery.length : 0,
    locations: Array.isArray(locations) ? locations.length : 0,
    mapZones: Array.isArray(mapZones) ? mapZones.length : 0,
    storyRoutes: Array.isArray(storyRoutes) ? storyRoutes.length : 0,
    reports: Array.isArray(reports) ? reports.length : 0,
    heroAssets: Array.isArray(heroAssets) ? heroAssets.length : 0,
    visualLinks: Array.isArray(visualLinks) ? visualLinks.length : 0,
    noteScopes: notesConfig?.scopes?.length ?? 0,
    noteCategories: notesConfig?.categories?.length ?? 0,
    exportFormats: exportConfig?.formats?.length ?? 0,
    auditModule: exists('app/audit/page.tsx') && exists('components/CanonAuditPanel.tsx') && exists('lib/canonAuditDashboard.ts') ? 1 : 0,
    releaseModule: exists('app/release/page.tsx') && exists('components/ReleaseCandidatePanel.tsx') && exists('data/release-checklist.json') ? 1 : 0,
    protocolModule: exists('app/protocol/page.tsx') && exists('components/OperationalProtocolPanel.tsx') && exists('data/operational-protocol.json') ? 1 : 0,
    searchIndexMinimum: (season1?.episodes?.length ?? 0) + (Array.isArray(characters) ? characters.length : 0) + (Array.isArray(canon) ? canon.length : 0) + (Array.isArray(locations) ? locations.length : 0) + (Array.isArray(mapZones) ? mapZones.length : 0) + (Array.isArray(storyRoutes) ? storyRoutes.length : 0) + (Array.isArray(gallery) ? gallery.length : 0) + (Array.isArray(reports) ? reports.length : 0) + (operationalProtocol ? 1 : 0),
  },
};

fs.mkdirSync(path.join(root, 'docs', 'audits'), { recursive: true });
fs.writeFileSync(path.join(root, 'docs', 'audits', 'validate-project-latest.json'), JSON.stringify(report, null, 2));

console.log(`Kontinuum HUD validation: ${report.status}`);
console.log(`Episodes: ${report.counts.episodes}; Characters: ${report.counts.characters}; Canon: ${report.counts.canon}; Locations: ${report.counts.locations}; Map zones: ${report.counts.mapZones}; Story routes: ${report.counts.storyRoutes}; Reports: ${report.counts.reports}; Hero assets: ${report.counts.heroAssets}; Visual links: ${report.counts.visualLinks}; Note scopes: ${report.counts.noteScopes}; Note categories: ${report.counts.noteCategories}; Export formats: ${report.counts.exportFormats}; Audit module: ${report.counts.auditModule}; Release module: ${report.counts.releaseModule}; Protocol module: ${report.counts.protocolModule}; Search minimum: ${report.counts.searchIndexMinimum}; Full S1 sections: ${season1?.episodes?.filter?.((episode) => episode.status === 'available')?.length ?? 0}`);
if (warnings.length) {
  console.warn('\nWarnings:');
  for (const warning of warnings) console.warn(`- ${warning}`);
}
if (errors.length) {
  console.error('\nErrors:');
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}
