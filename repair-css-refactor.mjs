import fs from 'node:fs';
import path from 'node:path';
import postcss from 'postcss';

const root = path.join(process.cwd(), 'src');
const walk = (dir, extension) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(file, extension);
    return file.endsWith(extension) ? [file] : [];
  });
const cssFiles = walk(root, '.css').filter((file) => !file.endsWith(`${path.sep}global.css`));
const classPattern = /\.([_a-zA-Z][\w-]*)/g;
const foundationClasses = [
  'container',
  'section',
  'section-sm',
  'serif',
  'h2',
  'light',
  'link',
  'reveal',
  'hero-aura',
  'hero-gridlines',
  'hero-eyebrow',
  'pulse',
  'hero-title',
  'line',
  'line-in',
  'dot',
  'hero-copy',
  'hero-ctas',
  'btn',
  'grain',
];

function scopeFromCss(file) {
  const relative = path.relative(root, file).split(path.sep);
  if (relative[0] === 'modules') {
    const area = relative[1];
    if (relative[2] === 'pages') return `${area}-page`;
    return `${area}-${path.basename(file, '.css').replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()}`;
  }
  if (relative[0] === 'components') {
    return `${relative[1]}-${path.basename(file, '.css').replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()}`;
  }
  return path.basename(file, '.css').toLowerCase();
}

for (const file of cssFiles) {
  const scope = scopeFromCss(file);
  const prefix = `tanvox-${scope}`;
  const ast = postcss.parse(fs.readFileSync(file, 'utf8'), { from: file });
  ast.walkRules((rule) => {
    rule.selectors = rule.selectors?.filter((selector) => {
      if (/\bhtml\.lenis\b|\b\.lenis\b/.test(selector)) return false;
      const classes = [...selector.matchAll(classPattern)].map((match) => match[1]);
      for (const name of foundationClasses) {
        const externalClass = classes.find(
          (className) =>
            className.startsWith('tanvox-') &&
            className.endsWith(`-${name}`) &&
            className !== `${prefix}-${name}`
        );
        if (!externalClass) continue;
        if (
          name === 'btn' &&
          fs.existsSync(file.replace(/\.css$/, '.jsx')) &&
          /import\s+\{\s*Button\s*\}.*Button\/Button/.test(
            fs.readFileSync(file.replace(/\.css$/, '.jsx'), 'utf8')
          )
        ) {
          continue;
        }
        return false;
      }
      return true;
    });
    if (rule.selectors && !rule.selectors.length) rule.remove();
  });
  ast.walkAtRules(/^keyframes$/i, (rule) => {
    const original = rule.params.trim();
    const renamed = `${prefix}-${original}`;
    ast.walkDecls(/^(animation|animation-name)$/i, (decl) => {
      decl.value = decl.value.replace(
        new RegExp(`(^|[^\\w-])${original}(?=$|[^\\w-])`, 'g'),
        `$1${renamed}`
      );
    });
    rule.params = renamed;
  });
  fs.writeFileSync(file, ast.toString());
}

const mockup = path.join(root, 'modules', 'home', 'components', 'Industries', 'IndustryMockupUI.jsx');
let mockupSource = fs.readFileSync(mockup, 'utf8');
mockupSource = mockupSource.replace(/className="([^"]*)"/g, (_, classes) => {
  const renamed = classes
    .split(/\s+/)
    .filter(Boolean)
    .map((name) => `tanvox-home-industries-${name}`)
    .join(' ');
  return `className="${renamed}"`;
});
fs.writeFileSync(mockup, mockupSource);

const aboutHeroCss = path.join(root, 'modules', 'about', 'components', 'AboutHero', 'AboutHero.css');
let aboutHero = fs.readFileSync(aboutHeroCss, 'utf8');
aboutHero = aboutHero.replace(
  /\.tanvox-about-about-hero-pulse::after\s*\{([\s\S]*?)\n\}/,
  (rule) => `${rule}\n\n@keyframes tanvox-about-about-hero-pulse {\n  from { transform: scale(0.6); opacity: 1; }\n  to { transform: scale(2.2); opacity: 0; }\n}`
);
aboutHero = aboutHero.replace(/animation:\s*pulse\b/g, 'animation: tanvox-about-about-hero-pulse');
fs.writeFileSync(aboutHeroCss, aboutHero);
