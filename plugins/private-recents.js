// Keeps vault contents out of Android's app switcher. The vault stays open for a minute after you
// leave it, so without this the switcher shows a picture of whatever was on screen.
// Android 13+ can hide just that picture. Older versions can only block all screenshots, so they do.
const { withMainActivity } = require('expo/config-plugins');

const MARK = '// private-recents';
const CODE = `
    ${MARK}
    if (android.os.Build.VERSION.SDK_INT >= 33) {
      setRecentsScreenshotEnabled(false)
    } else {
      window.addFlags(android.view.WindowManager.LayoutParams.FLAG_SECURE)
    }`;

module.exports = (config) =>
  withMainActivity(config, (c) => {
    if (c.modResults.contents.includes(MARK)) return c;
    const next = c.modResults.contents.replace(/super\.onCreate\([^)]*\)/, (m) => m + CODE);
    if (next === c.modResults.contents) throw new Error('[private-recents] MainActivity.onCreate not found: the vault would show in the app switcher.');
    c.modResults.contents = next;
    return c;
  });
