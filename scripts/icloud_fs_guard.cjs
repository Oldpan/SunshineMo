// Guard for running Remotion / Webpack inside an iCloud Drive workspace on macOS.
// 1. Prevents upward directory crawlers (browserslist, enhanced-resolve, Node package-config)
//    from opening files in parent iCloud directories outside the SunshineMo repository
//    (e.g. ~/Library/Mobile Documents/com~apple~CloudDocs/work-station/package.json), which
//    can block indefinitely in the kernel open() syscall, while still allowing stat/lstat on
//    the ancestor directory nodes themselves.
// 2. Forces enableCaching: false in @remotion/bundler so Webpack's PackFileCacheStrategy
//    does not hang on iCloud Drive file locks inside node_modules.nosync/.cache/webpack.
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');

process.env.BROWSERSLIST = process.env.BROWSERSLIST || 'defaults';

const SM_ROOT = path.resolve(__dirname, '..');
const CLOUD_MARKER = '/Library/Mobile Documents/com~apple~CloudDocs';
const cloudIdx = SM_ROOT.indexOf(CLOUD_MARKER);
const CLOUD_ROOT = cloudIdx !== -1 ? SM_ROOT.slice(0, cloudIdx + CLOUD_MARKER.length) : null;

function isBlocked(p) {
  if (!CLOUD_ROOT) return false;
  const raw = typeof p === 'string' ? p : (p && p.pathname ? decodeURIComponent(p.pathname) : String(p));
  const s = raw.replace(/^file:\/\//, '').replace(/\/+$/, '');
  // Block files/siblings inside iCloud Drive that are outside SM_ROOT,
  // but allow ancestor directories of SM_ROOT (where SM_ROOT.startsWith(s + '/')).
  return s.startsWith(CLOUD_ROOT) && !s.startsWith(SM_ROOT) && !SM_ROOT.startsWith(s + '/') && s !== CLOUD_ROOT;
}

function enoent(p) {
  const err = new Error('ENOENT: no such file or directory, open ' + p);
  err.code = 'ENOENT';
  err.errno = -2;
  err.syscall = 'open';
  err.path = String(p);
  return err;
}

const origExistsSync = fs.existsSync;
fs.existsSync = function (p) {
  if (isBlocked(p)) return false;
  return origExistsSync.call(this, p);
};

for (const fn of ['openSync', 'statSync', 'lstatSync', 'readFileSync', 'readdirSync']) {
  const orig = fs[fn];
  if (!orig) continue;
  fs[fn] = function (p, ...args) {
    if (isBlocked(p)) {
      if (args[0] && args[0].throwIfNoEntry === false) return undefined;
      throw enoent(p);
    }
    return orig.call(this, p, ...args);
  };
}

for (const fn of ['open', 'stat', 'lstat', 'readFile', 'readdir']) {
  const orig = fs[fn];
  if (orig) {
    fs[fn] = function (p, ...args) {
      if (isBlocked(p)) {
        const cb = args[args.length - 1];
        if (typeof cb === 'function') return process.nextTick(() => cb(enoent(p)));
      }
      return orig.call(this, p, ...args);
    };
  }
  if (fs.promises && fs.promises[fn]) {
    const origP = fs.promises[fn];
    fs.promises[fn] = async function (p, ...args) {
      if (isBlocked(p)) throw enoent(p);
      return origP.call(this, p, ...args);
    };
  }
}

const origLoad = Module._load;
Module._load = function (request, parent, isMain) {
  const exp = origLoad.call(this, request, parent, isMain);
  if (exp && typeof exp.computeHashAndFinalConfig === 'function' && !exp.__patchedNoCache) {
    const origCompute = exp.computeHashAndFinalConfig;
    exp.computeHashAndFinalConfig = function (conf, options) {
      return origCompute.call(this, conf, { ...options, enableCaching: false });
    };
    exp.__patchedNoCache = true;
  }
  return exp;
};
