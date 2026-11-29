#!/bin/bash
# Builds the website into _site: the DocC documentation, with the landing page on top.
#
# Usage: scripts/build-website.sh [hosting-base-path]
#
# Pass the path the site is served from, such as /Containers for a GitHub project site. Leave it
# out to serve the site from the root, such as with `python3 -m http.server --directory _site`.

set -euo pipefail

cd "$(dirname "$0")/.."

output=_site
base_path=""
if [ -n "${1:-}" ]; then
    base_path="/${1#/}"
    base_path="${base_path%/}"
fi

rm -rf "$output"

xcrun docc convert Containers.docc \
    --fallback-display-name Containers \
    --fallback-bundle-identifier app.containers.Containers \
    --transform-for-static-hosting \
    --experimental-enable-custom-templates \
    --enable-experimental-device-frame-support \
    ${base_path:+--hosting-base-path "$base_path"} \
    --warnings-as-errors \
    --output-path "$output"

# Copied over the documentation, so the landing page replaces DocC's root index.html.
cp -R site/. "$output/"

# DocC's theme settings only cover fonts and icons, so a stylesheet sets the heading weights,
# and a script applies the saved appearance, which DocC's own footer would otherwise do.
additions="<link rel=\"stylesheet\" href=\"$base_path/styles/docs.css\"><script src=\"$base_path/scripts/docs.js\" defer></script>"
find "$output/documentation" -name index.html -exec sed -i '' "s#</head>#$additions</head>#" {} +

# The custom footer's links need the base path, which only this script knows.
find "$output/documentation" -name index.html -exec sed -i '' "s#__BASE_PATH__#$base_path#g" {} +
