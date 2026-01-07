var { ExtensionParent } = ChromeUtils.importESModule(
  "resource://gre/modules/ExtensionParent.sys.mjs"
);

// Windows to IANA timezone mapping
// Based on Microsoft's Windows Time Zone mapping to IANA
const WINDOWS_TIMEZONE_MAP = {
  // European timezones
  "GMT Standard Time": "Europe/London",
  "Greenwich Standard Time": "Atlantic/Reykjavik",
  "Romance Standard Time": "Europe/Paris",
  "W. Europe Standard Time": "Europe/Berlin",
  "Central European Standard Time": "Europe/Warsaw",
  "Central Europe Standard Time": "Europe/Prague",
  "E. Europe Standard Time": "Europe/Bucharest",
  "FLE Standard Time": "Europe/Helsinki",
  "GTB Standard Time": "Europe/Athens",
  "Russian Standard Time": "Europe/Moscow",
  "West Asia Standard Time": "Asia/Tashkent",

  // North American timezones
  "Eastern Standard Time": "America/New_York",
  "Central Standard Time": "America/Chicago",
  "Mountain Standard Time": "America/Denver",
  "Pacific Standard Time": "America/Los_Angeles",
  "Alaskan Standard Time": "America/Anchorage",
  "Hawaiian Standard Time": "Pacific/Honolulu",
  "US Eastern Standard Time": "America/Indianapolis",
  "US Mountain Standard Time": "America/Phoenix",
  "Canada Central Standard Time": "America/Regina",
  "Mexico Standard Time": "America/Mexico_City",

  // Asian timezones
  "China Standard Time": "Asia/Shanghai",
  "Tokyo Standard Time": "Asia/Tokyo",
  "Korea Standard Time": "Asia/Seoul",
  "Singapore Standard Time": "Asia/Singapore",
  "India Standard Time": "Asia/Kolkata",
  "Israel Standard Time": "Asia/Jerusalem",
  "Arabian Standard Time": "Asia/Dubai",

  // Australian timezones
  "AUS Eastern Standard Time": "Australia/Sydney",
  "AUS Central Standard Time": "Australia/Darwin",
  "Cen. Australia Standard Time": "Australia/Adelaide",
  "E. Australia Standard Time": "Australia/Brisbane",
  "Tasmania Standard Time": "Australia/Hobart",
  "W. Australia Standard Time": "Australia/Perth",

  // African timezones
  "South Africa Standard Time": "Africa/Johannesburg",
  "W. Central Africa Standard Time": "Africa/Lagos",
  "Egypt Standard Time": "Africa/Cairo",

  // South American timezones
  "SA Pacific Standard Time": "America/Bogota",
  "SA Western Standard Time": "America/La_Paz",
  "SA Eastern Standard Time": "America/Cayenne",
  "E. South America Standard Time": "America/Sao_Paulo",
  "Argentina Standard Time": "America/Buenos_Aires",

  // Atlantic timezones
  "Atlantic Standard Time": "America/Halifax",
  "Azores Standard Time": "Atlantic/Azores",
  "Cape Verde Standard Time": "Atlantic/Cape_Verde",

  // Pacific timezones
  "New Zealand Standard Time": "Pacific/Auckland",
  "Fiji Standard Time": "Pacific/Fiji",
  "Samoa Standard Time": "Pacific/Apia",

  // UTC variants
  "UTC": "UTC",
  "UTC-02": "Etc/GMT+2",
  "UTC-11": "Etc/GMT+11",
  "UTC+12": "Etc/GMT-12",
};

this.TimezoneFix = class extends ExtensionAPI {
  getAPI(context) {
    return {
      TimezoneFix: {
        applyPatch: async () => {
          try {
            console.log("[TimezoneFix] Attempting to patch CalTimezoneService from experiment API...");

            const { CalTimezoneService } = ChromeUtils.importESModule(
              "resource:///modules/CalTimezoneService.sys.mjs"
            );

            // Store original getTimezone method
            const originalGetTimezone = CalTimezoneService.prototype.getTimezone;

            // Override with our patched version
            CalTimezoneService.prototype.getTimezone = function(tzid) {
              if (tzid && WINDOWS_TIMEZONE_MAP[tzid]) {
                console.log(`[TimezoneFix] Mapping ${tzid} to ${WINDOWS_TIMEZONE_MAP[tzid]}`);
                tzid = WINDOWS_TIMEZONE_MAP[tzid];
              }
              return originalGetTimezone.call(this, tzid);
            };

            console.log("[TimezoneFix] ✓ Windows timezone mapping successfully installed!");
            return { success: true };
          } catch (e) {
            console.error("[TimezoneFix] ✗ Failed to patch timezone service:", e);
            return { success: false, error: e.message };
          }
        }
      }
    };
  }
};
