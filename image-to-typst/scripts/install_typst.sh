#!/bin/bash

# Typst Installation Script
# Installs Typst binary for Linux systems

set -e

echo "🔧 Checking for existing Typst installation..."

if command -v typst &> /dev/null; then
    TYPST_VERSION=$(typst --version)
    echo "✅ Typst is already installed: $TYPST_VERSION"
    exit 0
fi

echo "📥 Downloading Typst v0.11.1..."

# Download Typst binary
wget -q https://github.com/typst/typst/releases/download/v0.11.1/typst-x86_64-unknown-linux-musl.tar.xz -O /tmp/typst.tar.xz

echo "📦 Installing xz-utils..."
sudo apt-get update -qq && sudo apt-get install -y xz-utils > /dev/null 2>&1

echo "🔓 Extracting Typst binary..."
tar -xf /tmp/typst.tar.xz -C /tmp/

echo "🚀 Installing Typst to /usr/local/bin..."
sudo mv /tmp/typst-x86_64-unknown-linux-musl/typst /usr/local/bin/

echo "🧹 Cleaning up..."
rm -rf /tmp/typst.tar.xz /tmp/typst-x86_64-unknown-linux-musl

echo "✅ Typst installation complete!"
typst --version
