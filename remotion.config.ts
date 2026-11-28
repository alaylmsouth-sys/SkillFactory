import { Config } from "@remotion/cli/config";
import { existsSync } from "fs";

// In the cloud sandbox the Remotion browser download is blocked; use the preinstalled Chromium.
const sandboxChromium = "/opt/pw-browsers/chromium";
if (existsSync(sandboxChromium)) {
  Config.setBrowserExecutable(sandboxChromium);
}
