#!/usr/bin/env bash
set -euo pipefail

expected_version=${RELEASE_VERSION:?}
cd mobile/kmp

./gradlew --no-daemon --stacktrace :ui:generatePomFileForKotlinMultiplatformPublication
pom=ui/build/publications/kotlinMultiplatform/pom-default.xml
actual_version=$(xmllint --xpath 'string(/*[local-name()="project"]/*[local-name()="version"])' "$pom")
if [[ "$actual_version" != "$expected_version" ]]; then
  printf 'KMP POM version is %s, expected %s\n' "$actual_version" "$expected_version" >&2
  exit 1
fi

./gradlew --no-daemon --stacktrace :ui:publishAllPublicationsToGitHubPackagesRepository
