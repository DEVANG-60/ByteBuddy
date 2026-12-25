import os
import re

base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src_dir = os.path.join(base_dir, "src")

print("Reading index.html and styles.css...")
# 1. Read index.html
with open(os.path.join(base_dir, "index.html"), "r", encoding="utf-8") as f:
    html = f.read()

# 2. Read styles.css
with open(os.path.join(base_dir, "styles.css"), "r", encoding="utf-8") as f:
    css = f.read()

# Replace css link with style tag (using lambda to prevent escape sequence parsing)
html = re.sub(r'<link\s+rel="stylesheet"\s+href="styles.css"\s*/?>', lambda m: f'<style>\n{css}\n</style>', html)

# Remove PWA manifest and service worker registration code (not supported on file://)
html = re.sub(r'<link\s+rel="manifest"\s+href="manifest.json"\s*/?>', '', html)

# 3. Read and merge JS files in dependencies-first order
js_files = [
    os.path.join(src_dir, "core", "CloudAdapter.js"),
    os.path.join(src_dir, "core", "api.js"),
    os.path.join(src_dir, "core", "Achievements.js"),
    os.path.join(src_dir, "sections", "companion", "PetSVG.js"),
    os.path.join(src_dir, "sections", "companion", "PetAbilities.js"),
    os.path.join(src_dir, "sections", "companion", "EmotionEngine.js"),
    os.path.join(src_dir, "sections", "workspace", "ByteGPT.js"),
    os.path.join(src_dir, "sections", "companion", "MythicCodex.js"),
    os.path.join(src_dir, "sections", "companion", "SanctuaryGames.js"),
    os.path.join(src_dir, "sections", "academy", "FlashcardDrills.js"),
    os.path.join(src_dir, "sections", "onboarding", "Onboarding.js"),
    os.path.join(src_dir, "sections", "dashboard", "Dashboard.js"),
    os.path.join(src_dir, "sections", "companion", "PetRoom.js"),
    os.path.join(src_dir, "sections", "workspace", "ChallengeWorkspace.js"),
    os.path.join(src_dir, "sections", "arena", "ArenaBank.js"),
    os.path.join(src_dir, "sections", "arena", "Arena.js"),
    os.path.join(src_dir, "sections", "clan", "ClanNetwork.js"),
    os.path.join(src_dir, "sections", "clan", "SocialFeed.js"),
    os.path.join(src_dir, "sections", "studio", "ProjectCatalog.js"),
    os.path.join(src_dir, "sections", "studio", "ProjectBuilder.js"),
    os.path.join(src_dir, "sections", "system", "AdminCenter.js"),
    os.path.join(src_dir, "sections", "system", "UpdatesCenter.js"),
    os.path.join(src_dir, "sections", "academy", "AcademyCurriculum.js"),
    os.path.join(src_dir, "sections", "academy", "Academy.js"),
    os.path.join(src_dir, "main.js")
]

bundle_js = ""
for filepath in js_files:
    print(f"Bundling: {os.path.basename(filepath)}")
    with open(filepath, "r", encoding="utf-8") as f:
        content = f.read()
    # Remove top-level ES6 import statements (line-anchored so code strings are untouched)
    content = re.sub(r'^import\s+(?:\{[\s\S]*?\}|[^\n;]+?)\s+from\s+[\'"][^\'"]+[\'"];?[ \t]*\r?\n?', '', content, flags=re.MULTILINE)
    # Remove top-level ES6 export keywords but keep the declarations
    content = re.sub(r'^export\s+function\s+', 'function ', content, flags=re.MULTILINE)
    content = re.sub(r'^export\s+const\s+', 'const ', content, flags=re.MULTILINE)
    content = re.sub(r'^export\s+class\s+', 'class ', content, flags=re.MULTILINE)
    bundle_js += f"\n// --- BUNDLED FROM {os.path.basename(filepath)} ---\n" + content + "\n"

# Remove service worker registration from main.js code (PWA logic runs on local server only)
bundle_js = re.sub(r'this\.registerPWA\(\);', '', bundle_js)

# Escape closing script tags inside JavaScript string literals to prevent early tag closing
bundle_js = re.sub(r'</script', r'<\\/script', bundle_js, flags=re.IGNORECASE)

# Replace modular script tag in html with bundled inline script (using lambda to prevent escape sequence parsing)
html = re.sub(r'<script\s+type="module"\s+src="src/main.js"\s*></script>', lambda m: f'<script>\n{bundle_js}\n</script>', html)

# Write output file
offline_path = os.path.join(base_dir, "ByteBuddyOffline.html")
with open(offline_path, "w", encoding="utf-8") as f:
    f.write(html)

print(f"SUCCESS: Standalone offline app file generated at {offline_path}!")
