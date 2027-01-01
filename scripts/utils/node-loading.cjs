// Installed by sdk-config. Run on fresh tsc-multi output, before package smoke tests.
const fs = require('node:fs');
const path = require('node:path');

// Keep enumerable own properties and assignment (including before first access).
// A closure also works when a consumer seals or freezes the client before reading.
function defineLazyResource(owner, key, load) {
  let value;
  Object.defineProperty(owner, key, {
    configurable: true,
    enumerable: true,
    get() {
      if (load) {
        value = load();
        load = undefined;
      }
      return value;
    },
    set(next) {
      if (this !== owner) {
        Object.defineProperty(this, key, {
          value: next,
          writable: true,
          enumerable: true,
          configurable: true,
        });
        return;
      }
      if (Object.isFrozen(owner)) throw new TypeError('Cannot assign to frozen resource ' + key);
      value = next;
      load = undefined;
    },
  });
}

function optimize(source) {
  const barrel = /^const API = tslib_1\.__importStar\(require\("\.\/resources\/index\.js"\)\);$/gm;
  const direct = /^const (\w+) = (require\("\.\/resources\/[\w./-]+\.js"\));$/gm;
  const statics = /^Telnyx\.(\w+) = (\w+)\.(\w+);$/gm;
  const fields = /^( +)this\.(\w+) = new API\.(\w+)\(this\);$/gm;
  const imports = new Map();
  const classes = new Map();
  const seen = new Set();
  function check(condition) {
    if (!condition) throw new Error('Unexpected Telnyx resource layout in client.js');
  }

  check([...source.matchAll(barrel)].length === 1 && !source.includes('defineLazyResource'));
  // Preserve generated line numbers. Hoist the helper after the mapped code.
  let output = source.replace(barrel, '').replace(direct, (_, binding, request) => {
    check(!imports.has(binding));
    imports.set(binding, request);
    return '';
  });
  output = output.replace(statics, (line, name, binding, member) => {
    if (!imports.has(binding)) return line;
    check(name === member && !classes.has(name));
    classes.set(name, binding);
    return `defineLazyResource(Telnyx, "${name}", () => ${imports.get(binding)}.${member});`;
  });
  output = output.replace(fields, (_, indent, field, name) => {
    check(classes.has(name) && !seen.has(name));
    seen.add(name);
    const request = imports.get(classes.get(name));
    return `${indent}defineLazyResource(this, "${field}", () => new (${request}.${name})(this));`;
  });
  check(seen.size > 0 && seen.size === classes.size && new Set(classes.values()).size === imports.size);
  // Reject new runtime uses of removed bindings, even outside the constructor.
  for (const line of output.split('\n')) {
    if (/^\s*(?:\/\/|\/\*|\*)/.test(line)) continue;
    for (const [token] of line.matchAll(/\b\w+\b/g)) {
      check(token !== 'API' && !imports.has(token));
    }
    if (!line.includes('defineLazyResource(')) check(!line.includes('./resources/'));
  }
  const marker = '//# sourceMappingURL=client.js.map';
  check(output.endsWith(marker) || output.endsWith(marker + '\n'));
  return output.replace(marker, () => defineLazyResource.toString() + '\n' + marker);
}

if (require.main === module) {
  const file = path.join(process.env.DIST_PATH || path.resolve(__dirname, '../../dist'), 'client.js');
  fs.writeFileSync(file, optimize(fs.readFileSync(file, 'utf8')));
}
module.exports = { optimize };
