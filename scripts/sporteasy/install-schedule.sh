#!/bin/bash
# Installe (ou retire avec --remove) la tâche planifiée macOS du robot SportEasy.
# Lancement chaque jour à 8 h et à 23 h 30. Journal : ~/Library/Logs/punjab-sporteasy.log
set -euo pipefail
LABEL="net.punjabfc.sporteasy"
PLIST="$HOME/Library/LaunchAgents/$LABEL.plist"
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"

launchctl bootout "gui/$(id -u)/$LABEL" 2>/dev/null || true
if [[ "${1:-}" == "--remove" ]]; then rm -f "$PLIST"; echo "Tâche retirée."; exit 0; fi

NODE_DIR="$(dirname "$(command -v node)")"
mkdir -p "$HOME/Library/LaunchAgents"
cat > "$PLIST" <<PL
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
  <key>Label</key><string>$LABEL</string>
  <key>WorkingDirectory</key><string>$ROOT</string>
  <key>ProgramArguments</key><array><string>$NODE_DIR/npm</string><string>run</string><string>sporteasy</string></array>
  <key>EnvironmentVariables</key><dict><key>PATH</key><string>$NODE_DIR:/usr/bin:/bin</string></dict>
  <key>StartCalendarInterval</key><array>
    <dict><key>Hour</key><integer>8</integer><key>Minute</key><integer>0</integer></dict>
    <dict><key>Hour</key><integer>23</integer><key>Minute</key><integer>30</integer></dict>
  </array>
  <key>StandardOutPath</key><string>$HOME/Library/Logs/punjab-sporteasy.log</string>
  <key>StandardErrorPath</key><string>$HOME/Library/Logs/punjab-sporteasy.log</string>
</dict></plist>
PL
launchctl bootstrap "gui/$(id -u)" "$PLIST"
echo "Tâche installée : $PLIST (8 h et 23 h 30). Lancer tout de suite : launchctl kickstart gui/$(id -u)/$LABEL"
