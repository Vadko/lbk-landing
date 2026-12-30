interface GoogleTag {
  cmd: (() => void)[];
  setConfig?: (config: { adExpansion: { enabled: boolean } }) => void;
}

declare global {
  interface Window {
    googletag?: GoogleTag;
  }
}

const SCRIPT_URL = "https://js.rev.iq/lbklauncher.com";

const shared: { loading?: Promise<void> } = {};

// On phones Google widens the ad while RevIQ's styles keep the slot's size, which crops the ad
function keepAdSize() {
  window.googletag ??= { cmd: [] };
  window.googletag.cmd.push(() => {
    window.googletag?.setConfig?.({ adExpansion: { enabled: false } });
  });
}

function appendScript(): Promise<void> {
  keepAdSize();
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = SCRIPT_URL;
    script.onload = () => resolve();
    script.onerror = () => {
      script.remove();
      shared.loading = undefined;
      reject(new Error("The ad network script did not load"));
    };
    document.head.appendChild(script);
  });
}

// Loaded only once a page has a slot for the network, so other visitors never meet its cookies or consent window
export function loadNetworkScript(): Promise<void> {
  shared.loading ??= appendScript();
  return shared.loading;
}
