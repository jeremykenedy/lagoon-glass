# Host integration contract

| Field | Value |
| --- | --- |
| Saver ID | `lagoon-glass` |
| Repository | `jeremykenedy/lagoon-glass` |
| Package | `com.jeremykenedy.lagoonglass` |
| Dream | `com.jeremykenedy.lagoonglass/.LagoonDreamService` |
| Settings | `com.jeremykenedy.lagoonglass/.SettingsActivity` |
| APK | `lagoon-glass.apk` |
| Checksum | `lagoon-glass.apk.sha256` |
| Preview | `res/drawable-nodpi/screensaver_preview.jpg` |
| Schema | `content://com.jeremykenedy.lagoonglass.settings/schema` |
| Values | `content://com.jeremykenedy.lagoonglass.settings/settings` |

Use [the 1.0.0 release](https://github.com/jeremykenedy/lagoon-glass/releases/tag/v1.0.0) and verify the APK against its checksum. The signing certificate SHA256 is `1e370d341d640b968d6875f8d342e39fbe906becf123ffb3e1ea61f33dc469d9`.

Query the provider for accepted values, then write one key at a time. Settings apply when the next preview or dream begins.

```sh
adb -s YOUR_TV_IP:5555 shell content query --uri content://com.jeremykenedy.lagoonglass.settings/schema
adb -s YOUR_TV_IP:5555 shell content update --uri content://com.jeremykenedy.lagoonglass.settings/settings --bind key:s:palette --bind value:s:midnight
```

The provider exposes only visual preferences. Fire TV UI discovers the installed DreamService independently of its download catalog. For a new catalog pin, check the exact release size and digest, regenerate the preview from the reviewed scene, and verify selection, preview and Back on TV. The Toolkit registry uses the same ID, component and APK name.

The preview activity is `com.jeremykenedy.lagoonglass/.PreviewActivity`. API 23 is the minimum. The Apache-2.0 release APK has 78757 bytes. Its SHA-256 digest is `2a96e31c179fe1d363c975af2864c731bf6653a73dcec8327875a6f84b118c4e`.
