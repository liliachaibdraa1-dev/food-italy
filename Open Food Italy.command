#!/bin/zsh
# Double-click to start the site on this computer and open it in Firefox.
# Keep the window open while using the site; close it to stop the site.
cd "${0:A:h}" || exit 1
# newest Node.js installed with nvm, if any
node=($HOME/.nvm/versions/node/*/bin(Nn))
export PATH="${node[-1]:+${node[-1]}:}/opt/homebrew/bin:/usr/local/bin:$PATH"
URL=http://localhost:5173/
up() { curl -s -m 3 -o /dev/null $URL }
show() { open -a Firefox $URL 2>/dev/null || open $URL }

if ! command -v npm >/dev/null; then echo "Node.js was not found, so the site cannot start."; read -k1; exit 1; fi
[[ -d node_modules ]] || npm install

echo "Food Italy: keep this window open while you use the site."
if up; then
  show
  # another program already runs the site: take over when it stops
  while up; do sleep 3; done
else
  (for i in {1..60}; do up && { show; break }; sleep 0.5; done) &
fi
npm run dev -- --port 5173 --strictPort
echo "The site has stopped. You can close this window."
