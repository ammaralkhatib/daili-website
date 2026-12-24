#!/usr/bin/env bash
# Build on this Mac, ship dist/ to the server. Run from the repo root.
#
# The server cannot build this site — the subscription chroot has no node, no
# npm and no git — so the build happens here and only the finished files travel.
# Same shape as daili-web/deploy.sh, and for the same reasons.
#
# NOTE: Plesk's git deployment for this domain is set to MANUAL on purpose
# (`plesk ext git --info -domain daili.app -name daili.git`). It used to be
# `auto`, which checked the repo root out into httpdocs on every push — that
# would overwrite everything rsync puts there. If a future push ever mysteriously
# reverts the live site, that setting is the first thing to check.
set -euo pipefail

HOST=root@46.252.196.20
# Verified against the generated vhost config, not assumed:
#   grep -im1 DocumentRoot /var/www/vhosts/system/daili.app/conf/httpd.conf
# The apex domain has an httpdocs level; the app.daili.app subdomain does not.
DOC=/var/www/vhosts/daili.app/httpdocs
OWNER=daili.app_ntw9dsdjnu:psacln

cd "$(dirname "$0")"

# --- Never two uploads at once, never an old copy -------------------------
# On 2026-12-22 two lane folders uploaded at the same time. The later one did
# not have the 29 new help films yet, and its `rsync --delete` removed them
# from the live site, although the first upload had said "ok".
# Proof that both stops work: tools/test-deploy.mjs.

# The lock file is in the .git folder that the main copy and all lanes share.
# The lock is on the open file (fd 9), not on the file being there: macOS drops
# it when this script and its children end, also after a crash or kill -9. So
# an old lock file never blocks anything, and nobody ever has to delete it.
LOCK="$(git rev-parse --path-format=absolute --git-common-dir)/website-upload.lock"
exec 9>>"$LOCK"
rc=0; /usr/bin/lockf -s -t 0 9 || rc=$?
if [ "$rc" = 75 ]; then # EX_TEMPFAIL: somebody else holds it
  echo "STOP: another website upload is running: $(cat "$LOCK")"
  echo "      Nothing was uploaded. Wait until it is done, then start again."
  exit 1
elif [ "$rc" != 0 ]; then
  echo "STOP: the upload lock $LOCK does not work (lockf: $rc). Nothing was uploaded."
  exit 1
fi
echo "process $$, since $(date '+%H:%M:%S'), folder $PWD" > "$LOCK"

BUILT=$(git rev-parse HEAD)
# The folder must be exactly origin/main. Commits that are not in main stop it
# too: they would be live only until the next upload from main removes them.
must_be_main() {
  local how="git pull --ff-only" task changes
  case "$PWD" in
    */lanes/*/website) task=${PWD%/website}; how="lane sync ${task##*/}" ;;
  esac
  git fetch -q origin main || {
    echo "STOP: git fetch failed, so nobody knows if this copy is new. Nothing was uploaded. Try again."; exit 1; }
  changes=$(git status --porcelain) # on its own line: a failing git stops the script here
  if [ -n "$changes" ]; then
    echo "STOP: open changes in this folder. Nothing was uploaded. Commit them and ship them to main first:"
    git status --short | head -10
    exit 1
  fi
  local missing extra
  missing=$(git rev-list --count HEAD..origin/main)
  extra=$(git rev-list --count origin/main..HEAD)
  if [ "$missing" != 0 ]; then
    echo "STOP: old copy, $missing commit(s) of main are missing here. Nothing was uploaded. Run: $how"
    exit 1
  fi
  if [ "$extra" != 0 ]; then
    echo "STOP: $extra commit(s) here are not in main yet. Nothing was uploaded. Ship them to main first (lane ship)."
    exit 1
  fi
  if [ "$(git rev-parse HEAD)" != "$BUILT" ]; then
    echo "STOP: this folder got new commits during the build, so dist/ is old. Nothing was uploaded. Start again."
    exit 1
  fi
}

echo "==> is this the newest main?"
must_be_main

echo "==> build (content check -> build -> output check)"
npm run build

# A build that silently skipped the static copy would deploy a site with no
# redirects, no cache headers and no sitemap, and nothing would say so.
for required in dist/.htaccess dist/sitemap.xml dist/robots.txt dist/index.html dist/404.html; do
  test -f "$required" || { echo "$required missing — the build is wrong"; exit 1; }
done

echo "==> still the newest main?"
# Again, because the build takes a while. Before the first server command, so a
# stop here leaves the live site and its rollback copy as they are.
must_be_main

echo "==> keep the current build as the rollback copy"
# The docroot must already exist: Plesk created it with the ownership Plesk
# expects. rsync would happily create it with the wrong owner and earn us a 403,
# so stop instead.
ssh "$HOST" "test -d $DOC || { echo 'docroot $DOC does not exist'; exit 1; }
             rm -rf $DOC.prev && cp -a $DOC $DOC.prev"

echo "==> upload"
# -rltz, not -a: -a implies -o -g, and the receiving side is root, so every file
# would be stamped with this Mac's uid 501. Content, symlinks and times only;
# the chown below sets the ownership Plesk expects.
rsync -rltz --delete dist/ "$HOST:$DOC/"

echo "==> ownership"
# -mindepth 1 chowns everything INSIDE the document root and never the document
# root itself, which must stay …:psaserv 750 or Apache returns 403.
ssh "$HOST" "find $DOC -mindepth 1 -exec chown $OWNER {} +"
# Files the Mac saved as owner-only (mode 600) keep that mode through rsync,
# and Apache then answers 403 (qr.svg, 2026-09-28). Make every file readable.
ssh "$HOST" "find $DOC -mindepth 1 -type f ! -perm -o+r -exec chmod 644 {} +"

echo "==> smoke"
fail=0
check() { # check <path> <expected-code> [label]
  local code
  # --retry and a generous timeout on purpose: this host intermittently drops a
  # TLS connection, and a transient blip used to print "SMOKE FAILED" plus a
  # rollback command for a deploy that was perfectly fine. A smoke test that
  # cries wolf gets ignored, and then it is worth nothing on the day it is right.
  # -s not -sS: with --retry, curl prints a message for every attempt it had to
  # retry, so a recovered blip printed a scary connection error right above
  # "==> ok". A hard failure is still reported — it comes back as 000 and is
  # caught by the comparison below.
  code=$(curl -s --max-time 30 --retry 3 --retry-delay 2 --retry-all-errors \
              -o /dev/null -w '%{http_code}' "https://daili.app$1" || echo 000)
  if [ "$code" != "$2" ]; then
    printf '  FAIL %-34s got %s, want %s %s\n' "$1" "$code" "$2" "${3:-}"
    fail=1
  fi
}
check_to() { # check_to <path> <expected-location-path> — must be ONE 301 to it
  local got want="https://daili.app$2"
  # Same retry flags as check. No -L: the first answer is what is checked.
  got=$(curl -s --max-time 30 --retry 3 --retry-delay 2 --retry-all-errors \
             -o /dev/null -w '%{http_code} %{redirect_url}' "https://daili.app$1" || echo 000)
  if [ "$got" != "301 $want" ]; then
    printf '  FAIL %-34s got %s, want 301 %s\n' "$1" "$got" "$want"
    fail=1
  fi
}

# Every built locale, derived from the config so this list can never fall behind.
for path in $(node -e '
  import("./site.config.mjs").then(c => {
    const out = [];
    for (const loc of c.LOCALES) {
      out.push(c.dirFor(loc));
      out.push(loc === c.DEFAULT_LOCALE ? "/support.html" : c.dirFor(loc) + "support.html");
    }
    console.log(out.join(" "));
  })'); do
  check "$path" 200
done

check /sitemap.xml 200
check /robots.txt  200
check /terms.html  200
check /nutzungsbedingungen.html 200
check /impressum.html 200

# These three are printed in the live App Store and Play Store listings.
# A failure here is not a broken page, it is a broken store listing.
for u in /privacy.html /datenschutz.html /support.html; do
  check "$u" 200 "<-- STORE LISTING URL"
done

# Legacy paths must redirect, not 404.
check /de.html    301
check /index.html 301
check /en/        301

# Short legal links (#313): one 301 straight to the real .html page.
check_to /en/privacy /privacy.html
check_to /en/terms   /terms.html
check_to /privacy    /privacy.html
check_to /terms      /terms.html
check_to /fr/privacy /fr/privacy.html
check_to /de/privacy /datenschutz.html

# A junk path must reach the real 404 page, not Plesk's default.
check /this-does-not-exist 404

# The check that catches the Plesk "serve static files directly by nginx"
# regression: if that toggle is ever switched on, every Header rule dies
# silently and this is the only symptom.
css=$(curl -s --max-time 30 --retry 3 --retry-delay 2 --retry-all-errors https://daili.app/ | grep -o '/assets/style\.[a-f0-9]*\.css' | head -1)
if [ -n "$css" ]; then
  if ! curl -sI --max-time 30 --retry 3 --retry-delay 2 --retry-all-errors "https://daili.app$css" | grep -qi 'cache-control'; then
    echo "  FAIL no Cache-Control on $css — nginx is serving static files directly,"
    echo "       so every .htaccess Header rule is dead. Fix in Plesk > Apache & nginx Settings."
    fail=1
  fi
fi

# A real page load is a GET, and nginx can answer that one itself while HEAD
# (curl -I, above) still reaches Apache with every header. Only a warning: the
# pages work, and the fix is a Plesk setting, not a roll back.
if ! curl -s -o /dev/null -D - --max-time 30 --retry 3 --retry-delay 2 --retry-all-errors https://daili.app/ | grep -qi '^content-security-policy'; then
  echo "  WARN the security headers (.htaccess) are missing on a normal page load:"
  echo "       nginx serves the pages directly. Plesk > daili.app > Apache & nginx Settings."
fi

if [ "$fail" != 0 ]; then
  echo "SMOKE FAILED — roll back with:"
  echo "  ssh $HOST \"rm -rf $DOC && cp -a $DOC.prev $DOC\""
  exit 1
fi
echo "==> ok"
