#!/usr/bin/env node
// Proves that deploy.sh stops when another upload is running and when the
// folder is not exactly the newest main (2026-12-22: two uploads at once took
// 29 help films off the live site). Uploads nothing: it runs a copy of
// deploy.sh in throwaway git repos, with a fake ssh, rsync, curl and npm first
// in PATH and a server name that does not exist.
//
// Runs in `npm run build` and `npm test`.

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const REPO = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
if (process.platform !== 'darwin') {
  console.log('test-deploy: skipped, deploy.sh runs on the Mac only');
  process.exit(0);
}
const TMP = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'daili-deploy-test-')));
process.on('exit', () => fs.rmSync(TMP, { recursive: true, force: true }));

const failures = [];
let count = 0;
const expect = (name, ok, detail = '') => { count++; if (!ok) failures.push(`${name}\n${detail}`); };

const until = async (what, test) => {
  for (let i = 0; i < 200; i++) { if (test()) return; await new Promise((r) => setTimeout(r, 50)); }
  throw new Error(`test-deploy: waited 10 seconds for: ${what}`);
};

/** One throwaway world: its own repos, fakes and lock, so the groups below can run side by side. */
function world(id) {
  const ROOT = path.join(TMP, id);
  const BIN = path.join(ROOT, 'bin');
  const CALLS = path.join(ROOT, 'calls');   // one line per fake command
  const HOOK = path.join(ROOT, 'hook.sh');  // runs inside the fake build
  const HOLD = path.join(ROOT, 'hold');     // while it exists, the fake rsync waits
  const ORIGIN = path.join(ROOT, 'origin.git');
  const MAIN = path.join(ROOT, 'daili-website');
  const lane = (name) => path.join(ROOT, 'lanes', name, 'website');

  const env = { ...process.env };
  for (const k of Object.keys(env)) if (k.startsWith('GIT_')) delete env[k];
  Object.assign(env, {
    PATH: `${BIN}:${process.env.PATH}`,
    GIT_CONFIG_GLOBAL: '/dev/null', GIT_CONFIG_SYSTEM: '/dev/null',
    GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@example.invalid',
    GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@example.invalid',
  });
  const git = (dir, ...a) => execFileSync('git', a, { cwd: dir, env, encoding: 'utf8', stdio: 'pipe' }).trim();
  const write = (file, text, mode) => {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, text, { mode });
  };

  // ---------------------------------------------------------------- the fakes
  const fake = (name, body) => write(path.join(BIN, name), `#!/bin/bash\necho "${name} $*" >> "${CALLS}"\n${body}\n`, 0o755);
  fake('ssh', 'exit 0');
  fake('rsync', `for i in $(seq 300); do [ -e "${HOLD}" ] || exit 0; sleep 0.1; done; exit 1`);
  fake('npm', `mkdir -p dist
for f in .htaccess sitemap.xml robots.txt index.html 404.html; do echo x > dist/$f; done
if [ -f "${HOOK}" ]; then . "${HOOK}"; fi`);
  // Answers like a healthy live site, so a good upload ends with "==> ok".
  fake('curl', `url="\${!#}"; p="\${url#https://daili.app}"
case " $* " in
  *redirect_url*) case "$p" in
      /en/privacy|/privacy) to=/privacy.html ;; /en/terms|/terms) to=/terms.html ;;
      /fr/privacy) to=/fr/privacy.html ;; /de/privacy) to=/datenschutz.html ;; esac
    printf '301 https://daili.app%s' "$to" ;;
  *http_code*) case "$p" in
      /de.html|/index.html|/en/) printf 301 ;; /this-does-not-exist) printf 404 ;; *) printf 200 ;; esac ;;
  *" -sI "*) echo 'Cache-Control: max-age=1' ;;
  *) echo '<link href="/assets/style.abc123.css">' ;;
esac`);

  // ---------------------------------------------------------------- the repos
  const real = fs.readFileSync(path.join(REPO, 'deploy.sh'), 'utf8');
  const script = real.replace(/^HOST=.*$/m, 'HOST=nobody@example.invalid');
  if (script === real) throw new Error('test-deploy: no HOST line in deploy.sh');
  execFileSync('git', ['init', '-q', '--bare', '-b', 'main', ORIGIN], { env });
  execFileSync('git', ['clone', '-q', ORIGIN, MAIN], { env, stdio: 'pipe' });
  write(path.join(MAIN, 'deploy.sh'), script, 0o755);
  write(path.join(MAIN, '.gitignore'), 'dist/\n');
  write(path.join(MAIN, 'site.config.mjs'),
    "export const LOCALES = ['en', 'de'];\nexport const DEFAULT_LOCALE = 'en';\nexport const dirFor = (l) => (l === 'en' ? '/' : `/${l}/`);\n");
  git(MAIN, 'checkout', '-q', '-B', 'main');
  git(MAIN, 'add', '.');
  git(MAIN, 'commit', '-qm', 'start');
  git(MAIN, 'push', '-q', 'origin', 'main');
  for (const name of ['one', 'two']) git(MAIN, 'worktree', 'add', '-q', '-b', `task/${name}`, lane(name), 'origin/main');

  let n = 0;
  const commit = (dir) => { write(path.join(dir, `film-${++n}.txt`), 'x'); git(dir, 'add', '.'); git(dir, 'commit', '-qm', `film ${n}`); };
  /** A new commit on main, shipped from another folder. */
  const ship = (dir) => { commit(dir); git(dir, 'push', '-q', 'origin', 'HEAD:main'); };
  /** Every folder exactly on the newest main, no old calls, no hook. */
  const reset = () => {
    for (const f of [CALLS, HOOK, HOLD]) fs.rmSync(f, { force: true });
    for (const d of [MAIN, lane('one'), lane('two')]) {
      git(d, 'fetch', '-q', 'origin'); git(d, 'reset', '-q', '--hard', 'origin/main'); git(d, 'clean', '-qfd');
    }
  };
  const calls = () => (fs.existsSync(CALLS) ? fs.readFileSync(CALLS, 'utf8') : '');
  const start = (dir) => {
    const child = spawn('/bin/bash', ['./deploy.sh'], { cwd: dir, env, stdio: ['ignore', 'pipe', 'pipe'] });
    let out = '';
    child.stdout.on('data', (b) => { out += b; });
    child.stderr.on('data', (b) => { out += b; });
    const done = new Promise((ok) => { child.on('exit', (code) => setTimeout(() => ok({ code, out }), 50)); });
    return { child, done };
  };
  const deploy = (dir) => start(dir).done;

  const uploaded = (name, r) => expect(name, r.code === 0 && /==> ok/.test(r.out) && /^rsync .*--delete/m.test(calls()), r.out);
  /** Stopped with this message, and no server command at all ran. */
  const stopped = (name, r, message, built) => {
    expect(`${name}: stops with its message`, r.code === 1 && message.test(r.out), r.out);
    expect(`${name}: no server command`, !/^(ssh|rsync|curl) /m.test(calls()), calls());
    expect(`${name}: ${built ? 'after' : 'before'} the build`, /^npm run build/m.test(calls()) === built, calls());
  };
  return { env, git, write, lane, commit, ship, reset, calls, start, deploy, uploaded, stopped, MAIN, ORIGIN, HOOK, HOLD, GONE: path.join(ROOT, 'gone.git') };
}

// ---------------------------------------------------------------- the cases
async function goodAndOld() {
  const { git, write, lane, commit, ship, reset, deploy, uploaded, stopped, MAIN, ORIGIN, GONE } = world('old');
  reset();
  uploaded('the main copy on the newest main uploads', await deploy(MAIN));
  reset();
  uploaded('a lane on the newest main uploads', await deploy(lane('one')));

  reset(); ship(lane('two'));
  stopped('lane without the newest commit', await deploy(lane('one')), /old copy, 1 commit.*lane sync one$/m, false);
  reset(); ship(lane('two'));
  stopped('main copy without the newest commit', await deploy(MAIN), /old copy, 1 commit.*git pull --ff-only$/m, false);
  reset(); commit(lane('one')); ship(lane('two'));
  stopped('own commits and old', await deploy(lane('one')), /old copy.*lane sync one$/m, false);
  reset(); commit(lane('one'));
  stopped('commits that are not in main', await deploy(lane('one')), /1 commit\(s\) here are not in main/, false);
  reset(); fs.appendFileSync(path.join(lane('one'), 'site.config.mjs'), '// x\n');
  stopped('a changed file', await deploy(lane('one')), /open changes[^]*site\.config\.mjs/, false);
  reset(); write(path.join(lane('one'), 'new.txt'), 'x');
  stopped('a new file nobody committed', await deploy(lane('one')), /open changes[^]*new\.txt/, false);
  reset(); git(MAIN, 'remote', 'set-url', 'origin', GONE);
  const offline = await deploy(lane('one'));
  git(MAIN, 'remote', 'set-url', 'origin', ORIGIN);
  stopped('no answer from GitHub', offline, /git fetch failed/, false);
}

/** The second check: the world changes while the build runs. */
async function duringTheBuild() {
  const { git, write, lane, ship, reset, deploy, stopped, HOOK } = world('during');
  const during = `cd "${lane('two')}" && echo x > late.txt && git add . && git commit -qm late && git push -q origin HEAD:main`;
  reset(); write(HOOK, `( ${during} )\n`);
  stopped('main moves during the build', await deploy(lane('one')), /old copy, 1 commit/, true);
  reset(); write(HOOK, 'echo x > surprise.txt\n');
  stopped('a file changes during the build', await deploy(lane('one')), /open changes/, true);
  reset(); ship(lane('two')); git(lane('one'), 'fetch', '-q'); git(lane('one'), 'reset', '-q', '--hard', 'origin/main');
  write(HOOK, `( cd "${lane('two')}" && echo y > sync.txt && git add . && git commit -qm sync && git push -q origin HEAD:main )\ngit fetch -q origin && git merge -q --ff-only origin/main\n`);
  stopped('the folder is synced during the build', await deploy(lane('one')), /new commits during the build/, true);
}

async function twoAtOnce() {
  const { write, lane, reset, calls, start, deploy, uploaded, MAIN, HOLD } = world('two');
  reset(); write(HOLD, '');
  const first = start(lane('one'));
  await until('the first upload', () => /^rsync /m.test(calls()));
  const before = calls();
  for (const [who, dir] of [['another lane', lane('two')], ['the main copy', MAIN]]) {
    const r = await deploy(dir);
    expect(`two at once, ${who}: stops and names the holder`,
      r.code === 1 && r.out.includes(`another website upload is running: process ${first.child.pid}, since `) && r.out.includes(lane('one')), r.out);
}
expect('two at once: the second one runs nothing', calls() === before, calls());
fs.rmSync(HOLD);
uploaded('two at once: the first one finishes', await first.done);
reset();
uploaded('after it the next one uploads', await deploy(lane('two')));
}

/** A killed upload. As long as its rsync still sends files the lock stays; then it is free by itself. */
async function killedUpload() {
  const { write, lane, reset, calls, start, deploy, uploaded, MAIN, HOLD } = world('killed');
  reset(); write(HOLD, '');
  const killed = start(lane('one'));
  await until('the upload to kill', () => /^rsync /m.test(calls()));
  killed.child.kill('SIGKILL');
  await killed.done;
  const still = await deploy(lane('two'));
  expect('killed, but its rsync still runs: stops', still.code === 1 && /another website upload is running/.test(still.out), still.out);
  fs.rmSync(HOLD);
  // Waits (at most 10 seconds) until macOS has dropped the lock; fails if it never does.
  execFileSync('/usr/bin/lockf', ['-k', '-s', '-t', '10', path.join(MAIN, '.git/website-upload.lock'), 'true']);
  reset();
  uploaded('a dead upload blocks nobody', await deploy(lane('two')));
}

await Promise.all([goodAndOld(), duringTheBuild(), twoAtOnce(), killedUpload()]);
if (failures.length) {
  console.error(`test-deploy: ${failures.length} of ${count} FAILED\n\n${failures.join('\n\n')}`);
  process.exit(1);
}
console.log(`test-deploy: ${count} checks ok (lock, old copy, nothing uploaded)`);
