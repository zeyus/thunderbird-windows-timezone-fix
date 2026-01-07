#!/bin/bash
set -e

# Thunderbird Windows Timezone Fix - Build Script
# This script packages the extension into an XPI file

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
OUTPUT_DIR="${PROJECT_DIR}/dist"
XPI_NAME="windows-timezone-fix.xpi"

# Files to include in the XPI
FILES=(
  "manifest.json"
  "background.js"
  "implementation.js"
  "schema.json"
)

echo "Building Thunderbird Windows Timezone Fix extension..."
echo "=================================================="

# Create dist directory
mkdir -p "$OUTPUT_DIR"

# Remove old XPI if it exists
if [ -f "$OUTPUT_DIR/$XPI_NAME" ]; then
  echo "Removing old XPI file..."
  rm "$OUTPUT_DIR/$XPI_NAME"
fi

# Check if all required files exist
echo "Checking required files..."
for file in "${FILES[@]}"; do
  if [ ! -f "$PROJECT_DIR/$file" ]; then
    echo "ERROR: Required file '$file' not found!"
    exit 1
  fi
  echo "  ✓ $file"
done

# Create XPI (zip archive)
echo ""
echo "Creating XPI archive..."
cd "$PROJECT_DIR"

# Use zip if available, otherwise fall back to 7z
if command -v zip &> /dev/null; then
  zip -r "$OUTPUT_DIR/$XPI_NAME" "${FILES[@]}" -q
  echo "  ✓ Used zip"
elif command -v 7z &> /dev/null; then
  7z a -tzip "$OUTPUT_DIR/$XPI_NAME" "${FILES[@]}" > /dev/null
  echo "  ✓ Used 7z"
else
  echo "ERROR: Neither 'zip' nor '7z' command found!"
  echo "Please install zip or p7zip package"
  exit 1
fi

# Show result
echo ""
echo "=================================================="
echo "Build successful!"
echo "Output: $OUTPUT_DIR/$XPI_NAME"
echo "Size: $(du -h "$OUTPUT_DIR/$XPI_NAME" | cut -f1)"
echo ""
echo "Installation instructions:"
echo "1. Open Thunderbird"
echo "2. Enable extensions.experiments.enabled in Config Editor"
echo "3. Tools → Add-ons → ⚙️ → Install Add-on From File"
echo "4. Select: $OUTPUT_DIR/$XPI_NAME"
echo "5. Restart Thunderbird"
