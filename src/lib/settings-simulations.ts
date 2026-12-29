/**
 * Practice walks through real settings menus, used by SettingsSimulator.astro.
 *
 * The `tap` labels follow the vendors' own help pages (checked December 2026).
 * The other rows are simplified, so a screen here is a map and not a copy.
 */
export interface SimScreen {
  /** Heading of the pretend screen. */
  title: string;
  /** Rows on the screen. One of them must equal `tap`. */
  items: string[];
  /** The row to press. */
  tap: string;
  /** Shown after a wrong tap. */
  hint: string;
  /** 'switch' draws an on/off switch, 'button' a button. Rows are the default. */
  kind?: 'switch' | 'button';
}
export interface SimTask {
  name: string;
  screens: SimScreen[];
  done: string;
}
export interface SimSet {
  device: 'phone' | 'computer';
  label: string;
  tasks: SimTask[];
}

export const SETTINGS_SIMULATIONS = {
  whatsapp: {
    device: 'phone',
    label: 'WhatsApp',
    tasks: [
      {
        name: 'Turn on two-step verification',
        screens: [
          { title: 'WhatsApp', items: ['New group', 'Linked devices', 'Settings'], tap: 'Settings', hint: 'Look for the word Settings.' },
          { title: 'Settings', items: ['Account', 'Privacy', 'Chats', 'Notifications'], tap: 'Account', hint: 'The lock belongs to your account.' },
          { title: 'Account', items: ['Passkeys', 'Two-step verification', 'Change number'], tap: 'Two-step verification', hint: 'Two locks are better than one. Which row says two?' },
          { title: 'Two-step verification', items: ['Turn on'], tap: 'Turn on', kind: 'button', hint: 'Press the button.' },
        ],
        done: 'On your real phone you now choose a password or PIN, and add your email. Never tell it to anyone.',
      },
      {
        name: 'Throw out a stranger’s device',
        screens: [
          { title: 'WhatsApp', items: ['New group', 'Linked devices', 'Settings'], tap: 'Linked devices', hint: 'You want the list of devices that can read your chats.' },
          { title: 'Linked devices', items: ['My laptop, active today', 'Unknown computer, active 3:12 am'], tap: 'Unknown computer, active 3:12 am', hint: 'That one is yours. Which one do you not know?' },
          { title: 'Unknown computer', items: ['Log out'], tap: 'Log out', kind: 'button', hint: 'Press Log out.' },
        ],
        done: 'The stranger can no longer read your chats. Do this check once a month.',
      },
    ],
  },
  android: {
    device: 'phone',
    label: 'Android',
    tasks: [
      {
        name: 'Update your phone',
        screens: [
          { title: 'Settings', items: ['Network & internet', 'Apps', 'Battery', 'System'], tap: 'System', hint: 'The update is for the whole phone. Which row means the whole phone?' },
          { title: 'System', items: ['Languages', 'Date & time', 'Software updates'], tap: 'Software updates', hint: 'Look for the word updates.' },
          { title: 'Software updates', items: ['Check for update'], tap: 'Check for update', kind: 'button', hint: 'Press the button.' },
        ],
        done: 'On your real phone, plug in the charger, use Wi-Fi, and restart when it asks. On Samsung and some others, Software update is on the first Settings page.',
      },
      {
        name: 'Scan your apps with Play Protect',
        screens: [
          { title: 'Google Play Store', items: ['Games', 'Apps', 'Your profile picture'], tap: 'Your profile picture', hint: 'It is about your phone, so start with your own picture.' },
          { title: 'Your account', items: ['Manage apps & device', 'Payments', 'Play Protect'], tap: 'Play Protect', hint: 'Which row sounds like a guard?' },
          { title: 'Play Protect', items: ['Settings (gear icon)', 'Help'], tap: 'Settings (gear icon)', hint: 'The gear icon always means settings.' },
          { title: 'Play Protect settings', items: ['Scan apps with Play Protect'], tap: 'Scan apps with Play Protect', kind: 'switch', hint: 'Turn the switch on.' },
        ],
        done: 'It is usually on already. If you find it off and you did not do that, look for apps you do not know.',
      },
    ],
  },
  iphone: {
    device: 'phone',
    label: 'iPhone',
    tasks: [
      {
        name: 'Turn on automatic updates',
        screens: [
          { title: 'Settings', items: ['Wi-Fi', 'General', 'Privacy & Security', 'Face ID & Passcode'], tap: 'General', hint: 'Updates are a general job for the whole phone.' },
          { title: 'General', items: ['About', 'Software Update', 'Keyboard', 'VPN & Device Management'], tap: 'Software Update', hint: 'Look for the word Update.' },
          { title: 'Software Update', items: ['Automatic Updates', 'Download and Install'], tap: 'Automatic Updates', hint: 'That works once. Which row does it for you every time?' },
          { title: 'Automatic Updates', items: ['Automatically Install'], tap: 'Automatically Install', kind: 'switch', hint: 'Turn the switch on.' },
        ],
        done: 'If an update is waiting now, go back one page and press Download and Install.',
      },
      {
        name: 'Turn on Stolen Device Protection',
        screens: [
          { title: 'Settings', items: ['General', 'Privacy & Security', 'Face ID & Passcode'], tap: 'Face ID & Passcode', hint: 'It works together with your face and your passcode.' },
          { title: 'Face ID & Passcode', items: ['Set Up an Alternate Appearance', 'Change Passcode', 'Stolen Device Protection'], tap: 'Stolen Device Protection', hint: 'Look for the word Stolen.' },
          { title: 'Stolen Device Protection', items: ['Stolen Device Protection'], tap: 'Stolen Device Protection', kind: 'switch', hint: 'Turn the switch on.' },
        ],
        done: 'Your real iPhone asks for your passcode on the way. Now a thief who saw your passcode still cannot change your most important settings.',
      },
    ],
  },
  windows: {
    device: 'computer',
    label: 'Windows 11',
    tasks: [
      {
        name: 'Update Windows',
        screens: [
          { title: 'Start', items: ['Photos', 'Settings', 'Calculator'], tap: 'Settings', hint: 'Look for the word Settings.' },
          { title: 'Settings', items: ['System', 'Personalization', 'Privacy & security', 'Windows Update'], tap: 'Windows Update', hint: 'It is the last row in the list.' },
          { title: 'Windows Update', items: ['Check for updates'], tap: 'Check for updates', kind: 'button', hint: 'Press the button.' },
          { title: 'An update is ready', items: ['Download & install', 'Pause for 1 week'], tap: 'Download & install', kind: 'button', hint: 'Pausing leaves the hole open. Choose the other one.' },
        ],
        done: 'Save your work and restart when it asks. The update is not finished until you restart.',
      },
      {
        name: 'Lock your files',
        screens: [
          { title: 'Settings', items: ['System', 'Accounts', 'Privacy & security', 'Windows Update'], tap: 'Privacy & security', hint: 'Your files are private. Which row says so?' },
          { title: 'Privacy & security', items: ['Find my device', 'Device encryption', 'Location'], tap: 'Device encryption', hint: 'Encryption means scrambling your files so a thief cannot read them.' },
          { title: 'Device encryption', items: ['Device encryption'], tap: 'Device encryption', kind: 'switch', hint: 'Turn the switch on.' },
        ],
        done: 'Check that your recovery key is saved in your Microsoft account. If you do not see this row, your PC may not support it.',
      },
    ],
  },
  mac: {
    device: 'computer',
    label: 'Mac',
    tasks: [
      {
        name: 'Update your Mac',
        screens: [
          { title: 'Apple menu', items: ['About This Mac', 'System Settings', 'Sleep'], tap: 'System Settings', hint: 'Look for the word Settings.' },
          { title: 'System Settings', items: ['Wi-Fi', 'General', 'Network', 'Privacy & Security'], tap: 'General', hint: 'Updates are a general job for the whole Mac.' },
          { title: 'General', items: ['About', 'Software Update', 'Storage'], tap: 'Software Update', hint: 'Look for the word Update.' },
          { title: 'Software Update', items: ['Info button beside Automatic Updates'], tap: 'Info button beside Automatic Updates', hint: 'Press the small i in a circle.' },
          { title: 'Automatic Updates', items: ['Install macOS updates'], tap: 'Install macOS updates', kind: 'switch', hint: 'Turn the switch on.' },
        ],
        done: 'On your real Mac, turn on every switch on that page. If an update is waiting, install it today.',
      },
      {
        name: 'Lock your files with FileVault',
        screens: [
          { title: 'System Settings', items: ['General', 'Network', 'Privacy & Security'], tap: 'Privacy & Security', hint: 'Your files are private. Which row says so?' },
          { title: 'Privacy & Security', items: ['Location Services', 'Camera', 'FileVault'], tap: 'FileVault', hint: 'A vault is a strong room. Scroll down to find it.' },
          { title: 'FileVault', items: ['Turn on FileVault'], tap: 'Turn on FileVault', kind: 'button', hint: 'Press the button.' },
        ],
        done: 'Your Mac asks how you want to unlock it if you forget your password. Keep the recovery key somewhere safe, not on the Mac.',
      },
    ],
  },
} satisfies Record<string, SimSet>;

export type SimSetId = keyof typeof SETTINGS_SIMULATIONS;
