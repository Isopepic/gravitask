
#!/bin/bash
set -e

# Source: inner gravitask folder
SOURCE="$(pwd)"

# Destination: XAMPP's htdocs folder
DEST="/Applications/XAMPP/xamppfiles/htdocs"

# Check source exists
if [ ! -d "$SOURCE" ]; then
    echo "Error: Inner gravitask folder not found!"
    exit 1
fi

# Copy new version first
cp -R "$SOURCE" "$DEST/gravitask-copy"

# Move old version to Trash
if [ -d "$DEST/gravitask" ]; then
    mv "$DEST/gravitask" "$HOME/.Trash/gravitask-$(date +%Y%m%d-%H%M%S)"
fi

# Rename new version
mv "$DEST/gravitask-copy" "$DEST/gravitask"

echo "Gravitask successfully updated in XAMPP!"

