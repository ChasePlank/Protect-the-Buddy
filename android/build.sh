#!/usr/bin/env bash
# Builds protect-the-buddy.apk with the plain Android SDK tools (no Gradle project needed).
# Usage: android/build.sh <version number> <output.apk>
# Signing: set KEYSTORE_FILE and KEYSTORE_PASS to use your own key (alias "buddy"); otherwise a new one-off key is made.
set -euo pipefail
cd "$(dirname "$0")/.."
CODE=$1 OUT=$(realpath -m "$2") SDK=${ANDROID_HOME:?ANDROID_HOME is not set}
BT=$(ls -d "$SDK"/build-tools/[0-9]* | grep -vE -- '-(rc|alpha|beta)[0-9]*$' | sort -V | tail -1)
JAR=$(ls -d "$SDK"/platforms/android-[0-9]*/android.jar | sort -V | tail -1)
W=$(mktemp -d); trap 'rm -rf "$W"' EXIT
mkdir -p "$W/assets" "$W/classes" "$W/dex" "$(dirname "$OUT")"
cp -r index.html style.css js voice version.json "$W/assets/"
rm -f "$W/assets/voice/README.md"
"$BT/aapt2" compile --dir android/res -o "$W/res.zip"
"$BT/aapt2" link -o "$W/base.apk" -I "$JAR" --manifest android/AndroidManifest.xml -A "$W/assets" \
  --min-sdk-version 26 --target-sdk-version 34 --version-code "$CODE" --version-name "$CODE" "$W/res.zip"
find android/src -name '*.java' > "$W/sources"
javac -source 11 -target 11 -Xlint:-options -classpath "$JAR" -d "$W/classes" @"$W/sources"
"$BT/d8" --release --min-api 26 --lib "$JAR" --output "$W/dex" $(find "$W/classes" -name '*.class')
(cd "$W/dex" && zip -q "$W/base.apk" classes.dex)
"$BT/zipalign" -f 4 "$W/base.apk" "$W/aligned.apk"
if [ -z "${KEYSTORE_FILE:-}" ]; then
  KEYSTORE_FILE="$W/key.jks" KEYSTORE_PASS=$(openssl rand -hex 16)
  keytool -genkeypair -keystore "$KEYSTORE_FILE" -storepass "$KEYSTORE_PASS" -alias buddy -keyalg RSA -keysize 3072 -validity 10000 -dname "CN=Protect the Buddy" 2>/dev/null
fi
export KEYSTORE_PASS
"$BT/apksigner" sign --ks "$KEYSTORE_FILE" --ks-pass env:KEYSTORE_PASS --ks-key-alias buddy --out "$OUT" "$W/aligned.apk"
"$BT/apksigner" verify --print-certs "$OUT" | head -2
"$BT/aapt2" dump badging "$OUT" | head -3
ls -l "$OUT"
