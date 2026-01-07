# Thunderbird Windows Timezone Fix (Linux)

A Thunderbird extension that adds support for Windows timezone names (like "Romance Standard Time", "GMT Standard Time", etc.) in Exchange/Office 365 calendar subscriptions / ICS on Linux.

## Why??

When subscribing to Exchange/Office 365 calendars in Thunderbird using iCal/ICS URLs, events often fail to display correctly because Exchange uses Windows timezone identifiers (e.g., "Romance Standard Time") while Thunderbird expects IANA timezone identifiers (e.g., "Europe/Paris").

This results in errors like:
```
Could not find definition for Romance Standard Time
Could not find definition for GMT Standard Time
Could not find definition for Eastern Standard Time
```

This extension patches Thunderbird's `CalTimezoneService` to automatically translate Windows timezone names to their IANA equivalents, making Exchange calendars work seamlessly.

## Supported Timezones

**European:**
- GMT Standard Time → Europe/London
- Romance Standard Time → Europe/Paris
- W. Europe Standard Time → Europe/Berlin
- Central European Standard Time → Europe/Warsaw
- And many more...

**North American:**
- Eastern Standard Time → America/New_York
- Central Standard Time → America/Chicago
- Mountain Standard Time → America/Denver
- Pacific Standard Time → America/Los_Angeles
- And many more...

**Other regions:**
- Asian, Australian, African, South American, Atlantic, and Pacific timezones

See `implementation.js` for the complete list of supported mappings.

If you need more, make a PR.

## Installation

### Prerequisites

1. **Thunderbird Beta** (or any version that supports Experiment APIs)
2. **Enable Experiment APIs:**
   - Open Thunderbird
   - Go to Settings → General → Config Editor
   - Click "I accept the risk!"
   - Search for: `extensions.experiments.enabled`
   - Double-click to set it to `true`

### Install the Extension

#### Option 1: Install Pre-built XPI

1. Download the latest `windows-timezone-fix.xpi` from the [releases page](../../releases)
2. In Thunderbird: Tools → Add-ons and Themes (or Ctrl+Shift+A)
3. Click the ⚙️ gear icon → "Install Add-on From File"
4. Select the downloaded XPI file
5. Click "Add" (ignore any warnings about experimental features)
6. Restart Thunderbird

#### Option 2: Build from Source

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/thunderbird-windows-timezone-fix.git
cd thunderbird-windows-timezone-fix

# Build the XPI
./build.sh

# The XPI will be created at: dist/windows-timezone-fix.xpi
```

Then follow the installation steps above using the built XPI.

## Verification

After installation and restart:

1. Open Browser Console (Ctrl+Shift+J)
2. You should see:
   ```
   [TimezoneFix] ✓ Windows timezone mapping successfully installed!
   ```
3. When calendars load, you'll see timezone mappings:
   ```
   [TimezoneFix] Mapping Romance Standard Time to Europe/Paris
   [TimezoneFix] Mapping Eastern Standard Time to America/New_York
   ```
4. The timezone errors should disappear from the console

## Building

Requirements:
- `zip` or `7z` command-line tool

```bash
./build.sh
```

The built extension will be in `dist/windows-timezone-fix.xpi`.

## Adding More Timezones

To add support for additional Windows timezone names:

1. Edit `implementation.js`
2. Add entries to the `WINDOWS_TIMEZONE_MAP` object:
   ```javascript
   "Windows Timezone Name": "IANA/Timezone/ID",
   ```
3. Rebuild the extension: `./build.sh`
4. Reinstall the updated XPI

## Technical Details

This extension uses Thunderbird's Experiment API to:
1. Hook into the `CalTimezoneService` module
2. Override the `getTimezone()` method
3. Translate Windows timezone names to IANA identifiers before lookup

The mapping is based on [Microsoft's official Windows → IANA timezone mappings](https://github.com/unicode-org/cldr/blob/main/common/supplemental/windowsZones.xml).

## Limitations

- **Requires Experiment APIs:** These are deprecated and may be removed in future Thunderbird versions. This is intended as a temporary workaround until Thunderbird adds native Windows timezone support.
- **Beta/Nightly only:** Experiment APIs may not be available in stable Thunderbird releases
- **Not officially supported:** This is just a hack YMMV.

## Alternative Solutions

### Long-term Solution: Use CalDAV

If your Exchange server supports CalDAV (most do), consider switching from ICS subscription to CalDAV:

- Right-click "Calendars" → New Calendar → On the Network → CalDAV
- CalDAV has better timezone handling and is a two-way sync protocol

### Report the Bug

This issue has been tracked since 2012 in [Mozilla Bug #729685](https://bugzilla.mozilla.org/show_bug.cgi?id=729685). Consider adding your details to help prioritize a proper fix.

## Contributing

Contributions welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the Mozilla Public License 2.0 - see the LICENSE file for details.

## Acknowledgments

- Windows timezone mappings based on [Unicode CLDR data](https://github.com/unicode-org/cldr)
- Inspired by the longstanding [Mozilla Bug #729685](https://bugzilla.mozilla.org/show_bug.cgi?id=729685)

## Support

If you encounter issues:

1. Check that `extensions.experiments.enabled` is set to `true`
2. Look for error messages in Browser Console (Ctrl+Shift+J)
3. [Open an issue](../../issues) with:
   - Thunderbird version
   - Console output
   - The Windows timezone name causing problems

## Related Links

- [Mozilla Bug #729685](https://bugzilla.mozilla.org/show_bug.cgi?id=729685) - Original timezone bug report
- [Thunderbird Experiment APIs](https://webextension-api.thunderbird.net/en/latest/experiments.html)
- [IANA Timezone Database](https://www.iana.org/time-zones)
