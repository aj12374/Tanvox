import fs from 'node:fs';
import path from 'node:path';
import postcss from 'postcss';

const root = process.cwd();
const src = path.join(root, 'src');
const read = (file) => fs.readFileSync(file, 'utf8');
const write = (file, value) => fs.writeFileSync(file, value);
const filesIn = (dir, extension) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) return filesIn(file, extension);
    return file.endsWith(extension) ? [file] : [];
  });
const jsxFiles = filesIn(src, '.jsx');
const cssFiles = filesIn(src, '.css');
const baseFile = path.join(src, 'styles', 'base.css');
const tokensFile = path.join(src, 'styles', 'tokens.css');
const globalFile = path.join(src, 'styles', 'global.css');

function scopeFromCss(file) {
  const relative = path.relative(src, file).split(path.sep);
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

const cssByPath = new Map(cssFiles.map((file) => [file, scopeFromCss(file)]));
const jsxScopes = new Map();
for (const jsx of jsxFiles) {
  let style = path.join(path.dirname(jsx), `${path.basename(jsx, '.jsx')}.css`);
  if (!fs.existsSync(style)) {
    if (path.basename(jsx) === 'GlobeCanvas.jsx') {
      style = path.join(path.dirname(jsx), 'Hero.css');
    } else if (path.basename(jsx) === 'Marquee.jsx') {
      style = path.join(path.dirname(jsx), 'MarqueeBand.css');
    } else if (path.basename(jsx) === 'Layout.jsx') {
      style = path.join(src, 'app', 'App.css');
    }
  }
  if (cssByPath.has(style)) jsxScopes.set(jsx, cssByPath.get(style));
}

const scopeCss = new Map();
for (const [file, scope] of cssByPath) {
  if (file !== baseFile && file !== tokensFile) scopeCss.set(scope, file);
}
const prefixes = new Map([...scopeCss.keys()].map((scope) => [scope, `tanvox-${scope}`]));
const localDefinitions = new Map([...scopeCss.keys()].map((scope) => [scope, new Set()]));
const ownerSets = new Map();
const classPattern = /\.([_a-zA-Z][\w-]*)/g;

function selectorClasses(selector) {
  return [...selector.matchAll(classPattern)].map((match) => match[1]);
}

for (const [file, scope] of cssByPath) {
  if (!localDefinitions.has(scope)) continue;
  const ast = postcss.parse(read(file), { from: file });
  ast.walkRules((rule) => {
    for (const selector of rule.selectors || [rule.selector]) {
      for (const name of selectorClasses(selector)) {
        localDefinitions.get(scope).add(name);
        if (!ownerSets.has(name)) ownerSets.set(name, new Set());
        ownerSets.get(name).add(scope);
      }
    }
  });
}

const baseAst = postcss.parse(read(baseFile), { from: baseFile });
const baseClasses = new Set();
baseAst.walkRules((rule) => {
  for (const selector of rule.selectors || [rule.selector]) {
    for (const name of selectorClasses(selector)) baseClasses.add(name);
  }
});

function tokensFromClassNameAttrs(source) {
  const result = new Set();
  const attr = /\bclassName\s*=\s*(?:"([^"]*)"|'([^']*)'|\{([^}]*)\})/g;
  for (const match of source.matchAll(attr)) {
    const expression = match[1] ?? match[2];
    const chunks = expression !== undefined
      ? [expression]
      : [...(match[3] || '').matchAll(/(['"`])([\s\S]*?)\1/g)].map((part) => part[2]);
    for (const chunk of chunks) {
      const literal = chunk.replace(/\$\{[^}]*\}/g, ' ');
      for (const token of literal.match(/[A-Za-z_][\w-]*/g) || []) {
        if (token !== 'undefined' && token !== 'className') result.add(token);
      }
    }
  }
  return result;
}

const scopeUses = new Map([...scopeCss.keys()].map((scope) => [scope, new Set()]));
for (const [jsx, scope] of jsxScopes) {
  const uses = scopeUses.get(scope);
  for (const name of tokensFromClassNameAttrs(read(jsx))) uses.add(name);
  for (const name of localDefinitions.get(scope)) uses.add(name);
}

function externalOwner(scope, name) {
  const owners = ownerSets.get(name);
  if (!owners || owners.size !== 1) return null;
  const [owner] = owners;
  return owner === scope ? null : owner;
}

function mappedName(scope, name, allowExternal = true) {
  if (name === 'js' || name === 'lenis') return name;
  if (allowExternal && !scopeUses.get(scope)?.has(name)) {
    const owner = externalOwner(scope, name);
    if (owner) return `${prefixes.get(owner)}-${name}`;
  }
  return `${prefixes.get(scope)}-${name}`;
}

function replaceClassTokens(text, mapper) {
  return text.replace(/(?<![\w-])([_a-zA-Z][\w-]*)(?![\w-])/g, (match, name) => {
    const replacement = mapper(name);
    return replacement || match;
  });
}

function transformJsx(source, scope) {
  const tokenMap = (name) =>
    scopeUses.get(scope)?.has(name) || baseClasses.has(name) || ownerSets.has(name)
      ? `${prefixes.get(scope)}-${name}`
      : null;

  source = source.replace(
    /\bclassName\s*=\s*(?:"[^"]*"|'[^']*'|\{[^}]*\})/g,
    (attribute) => {
      const direct = /^(className\s*=\s*)(["'])(.*?)\2$/.exec(attribute);
      if (direct) {
        return `${direct[1]}${direct[2]}${replaceClassTokens(direct[3], tokenMap)}${direct[2]}`;
      }
      return attribute.replace(/(['"`])([\s\S]*?)\1/g, (literal, quote, value) => {
        const content = value.replace(/\$\{[^}]*\}|[^$]+/g, (chunk) =>
          chunk.startsWith('${') ? chunk : replaceClassTokens(chunk, tokenMap)
        );
        return `${quote}${content}${quote}`;
      });
    }
  );
  source = source.replace(
    /\b(const|let)\s+classes\s*=\s*\[([\s\S]*?)\]/g,
    (declaration, keyword, contents) =>
      `${keyword} classes = [${replaceClassTokens(contents, tokenMap)}]`
  );
  source = source.replace(
    /((?:querySelector(?:All)?|classList\.(?:add|remove|toggle|contains))\s*\(\s*)(['"])(.*?)\2/g,
    (full, start, quote, selector) =>
      `${start}${quote}${replaceClassTokens(selector, (name) => {
        if (scopeUses.get(scope)?.has(name) || baseClasses.has(name)) {
          return `${prefixes.get(scope)}-${name}`;
        }
        const owner = externalOwner(scope, name);
        return owner ? `${prefixes.get(owner)}-${name}` : null;
      })}${quote}`
  );
  return source;
}

for (const [jsx, scope] of jsxScopes) write(jsx, transformJsx(read(jsx), scope));

function transformStylesheet(source, scope) {
  const ast = postcss.parse(source);
  ast.walkRules((rule) => {
    if (!rule.selector) return;
    rule.selector = rule.selector.replace(classPattern, (_, name) => {
      if (name === 'js' || name === 'lenis') return `.${name}`;
      if (scopeUses.get(scope)?.has(name)) return `.${prefixes.get(scope)}-${name}`;
      const owner = externalOwner(scope, name);
      return `.${prefixes.get(owner || scope)}-${name}`;
    });
  });
  return ast.toString();
}

for (const [file, scope] of cssByPath) {
  if (file === baseFile || file === tokensFile) continue;
  write(file, transformStylesheet(read(file), scope));
}

const scopedBase = new Map([...scopeCss.keys()].map((scope) => [scope, postcss.root()]));
const globalAst = postcss.parse(read(baseFile), { from: baseFile });

function addScopedNode(scope, node, parents) {
  let target = scopedBase.get(scope);
  for (const parent of parents) {
    let copy = target.nodes?.find(
      (candidate) =>
        candidate.type === 'atrule' &&
        candidate.name === parent.name &&
        candidate.params === parent.params
    );
    if (!copy) {
      copy = parent.clone({ nodes: [] });
      target.append(copy);
    }
    target = copy;
  }
  target.append(node);
}

function walkBase(container, parents = []) {
  for (const node of container.nodes || []) {
    if (node.type === 'atrule') {
      if (node.name.toLowerCase().includes('keyframes')) {
        const animationName = node.params.trim();
        const relevant = [];
        for (const [scope, file] of scopeCss) {
          const css = read(file);
          if (new RegExp(`animation(?:-name)?\\s*:[^;]*\\b${animationName}\\b`).test(css)) {
            relevant.push(scope);
          }
        }
        for (const scope of relevant) addScopedNode(scope, node.clone(), parents);
        continue;
      }
      if (node.nodes) {
        walkBase(node, [...parents, node]);
      } else {
        addGlobalNode(node.clone(), parents);
      }
      continue;
    }
    if (node.type !== 'rule') {
      addGlobalNode(node.clone(), parents);
      continue;
    }

    const selectors = node.selectors || [node.selector];
    for (const selector of selectors) {
      const names = selectorClasses(selector);
      if (!names.length) {
        addGlobalNode(node.clone({ selector }), parents);
        continue;
      }
      for (const [scope] of scopeCss) {
        const resolvable = names.every((name) => {
          if (name === 'js' || name === 'lenis') return true;
          if (scopeUses.get(scope).has(name)) return true;
          return !!externalOwner(scope, name);
        });
        if (!resolvable) continue;
        const renamed = selector.replace(classPattern, (_, name) => {
          if (scopeUses.get(scope).has(name) || name === 'js' || name === 'lenis') {
            return `.${name === 'js' || name === 'lenis' ? name : `${prefixes.get(scope)}-${name}`}`;
          }
          const owner = externalOwner(scope, name);
          return `.${prefixes.get(owner)}-${name}`;
        });
        addScopedNode(scope, node.clone({ selector: renamed }), parents);
      }
    }
  }
}

function addGlobalNode(node, parents) {
  let target = globalAst;
  for (const parent of parents) {
    let copy = target.nodes?.find(
      (candidate) =>
        candidate.type === 'atrule' &&
        candidate.name === parent.name &&
        candidate.params === parent.params
    );
    if (!copy) {
      copy = parent.clone({ nodes: [] });
      target.append(copy);
    }
    target = copy;
  }
  target.append(node);
}

walkBase(baseAst);

for (const [scope, rootNode] of scopedBase) {
  if (!rootNode.nodes?.length) continue;
  const file = scopeCss.get(scope);
  const componentAst = postcss.parse(read(file), { from: file });
  for (const node of [...rootNode.nodes].reverse()) componentAst.prepend(node);
  write(file, componentAst.toString());
}

const tokens = postcss.parse(read(tokensFile), { from: tokensFile });
const global = postcss.parse(globalAst.toString());
global.prepend(tokens.nodes);
write(globalFile, global.toString());
fs.unlinkSync(baseFile);
fs.unlinkSync(tokensFile);

const main = path.join(src, 'main.jsx');
write(
  main,
  read(main)
    .replace("import './styles/tokens.css';\n", '')
    .replace("import './styles/base.css';", "import './styles/global.css';")
);

console.log(
  JSON.stringify(
    {
      jsxFilesUpdated: jsxScopes.size,
      cssFilesUpdated: cssByPath.size - 2,
      newGlobalStylesheet: path.relative(root, globalFile),
      componentPrefixes: Object.fromEntries(prefixes),
    },
    null,
    2
  )
);
