#!/usr/bin/env bash
set -euo pipefail

version_file=mobile/kmp/ui/build.gradle.kts
subject_prefix='chore(common): version bump to '
source_marker="KMP-Release-Source: ${MERGE_COMMIT_SHA:?}"
expected_head=$(git rev-parse HEAD)
git merge-base --is-ancestor "$MERGE_COMMIT_SHA" "$expected_head"

revision=$(git log -1 --format=%H --fixed-strings --grep="$source_marker" -- "$version_file")
if [[ -n "$revision" ]]; then
  subject=$(git show -s --format=%s "$revision")
  version=${subject#"$subject_prefix"}
else
  bump_output=$(cd mobile/kmp && ./gradlew bumpVersion -Pmodule=ui -Pbump=minor --no-daemon)
  version=$(sed -n 's/^VERSION=//p' <<< "$bump_output")
  [[ "$version" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]]

  contents=$(base64 < "$version_file" | tr -d '\n')
  query="mutation(\$input: CreateCommitOnBranchInput!) {
    createCommitOnBranch(input: \$input) { commit { oid } }
  }"
  revision=$(jq -n \
    --arg query "$query" \
    --arg repository "${GITHUB_REPOSITORY:?}" \
    --arg expected "$expected_head" \
    --arg headline "$subject_prefix$version" \
    --arg marker "$source_marker" \
    --arg path "$version_file" \
    --arg contents "$contents" \
    '{query:$query,variables:{input:{branch:{repositoryNameWithOwner:$repository,branchName:"master"},expectedHeadOid:$expected,message:{headline:$headline,body:$marker},fileChanges:{additions:[{path:$path,contents:$contents}]}}}}' \
    | gh api graphql --input - --jq '.data.createCommitOnBranch.commit.oid')
fi

[[ "$revision" =~ ^[[:xdigit:]]{40}$ && "$version" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]]
printf 'revision=%s\nversion=%s\n' "$revision" "$version" >> "${GITHUB_OUTPUT:?}"
