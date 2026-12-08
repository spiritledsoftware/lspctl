#!/bin/sh
# Renders Formula/lspctl.rb for spiritledsoftware/homebrew-tap from a release's
# SHA-256 checksums file. .github/workflows/homebrew.yml invokes this on every
# stable release and opens + squash-merges a PR in the tap.
#
#   scripts/release/homebrew_formula.sh VERSION SUMS
set -eu

if [ $# -ne 2 ]; then
  echo "usage: $0 VERSION SUMS" >&2
  exit 2
fi

version=$1
sums=$2

case $version in
v*)
  echo "$0: VERSION must be bare (e.g. 0.1.2), not $version" >&2
  exit 2
  ;;
esac

base="https://github.com/spiritledsoftware/lspctl/releases/download/v$version"

sum() {
  file="lspctl-v$version-$1.tar.gz"
  s=$(awk -v f="$file" '$2 == f || $2 == ("*" f) || $2 == ("./" f) { print $1 }' "$sums" | head -n1)
  case $s in
  *[!0-9a-fA-F]* | "")
    echo "$0: no sha256 for $file in $sums" >&2
    exit 1
    ;;
  esac
  if [ ${#s} -ne 64 ]; then
    echo "$0: invalid sha256 length for $file in $sums: $s" >&2
    exit 1
  fi
  printf '%s\n' "$s" | tr 'A-F' 'a-f'
}

mac_arm=$(sum aarch64-apple-darwin)
mac_intel=$(sum x86_64-apple-darwin)
linux_arm=$(sum aarch64-unknown-linux-gnu)
linux_intel=$(sum x86_64-unknown-linux-gnu)

cat <<EOF
class Lspctl < Formula
  desc "Agent-facing Language Server Protocol command-line client"
  homepage "https://github.com/spiritledsoftware/lspctl"
  license any_of: ["MIT", "Apache-2.0"]

  on_macos do
    if Hardware::CPU.arm?
      url "$base/lspctl-v$version-aarch64-apple-darwin.tar.gz"
      sha256 "$mac_arm"
    else
      url "$base/lspctl-v$version-x86_64-apple-darwin.tar.gz"
      sha256 "$mac_intel"
    end
  end

  on_linux do
    if Hardware::CPU.arm?
      url "$base/lspctl-v$version-aarch64-unknown-linux-gnu.tar.gz"
      sha256 "$linux_arm"
    else
      url "$base/lspctl-v$version-x86_64-unknown-linux-gnu.tar.gz"
      sha256 "$linux_intel"
    end
  end

  def install
    bin.install "lspctl"
  end

  test do
    assert_match '"version":"$version"', shell_output("#{bin}/lspctl version")
  end
end
EOF
