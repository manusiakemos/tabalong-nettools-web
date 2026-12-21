import type id from './id';

/** English. Its type is the Indonesian dictionary, so the two cannot drift apart. */
const en: typeof id = {
  meta: {
    siteName: 'Tabalong NetTools',
    title: 'Tabalong NetTools: network diagnostic tools',
    description:
      'Ping, Trace Route, DNS Lookup, Port Scan, Whois, Telnet, SSH, LAN Scan, HTTP Benchmark, Speed Test, and Wi-Fi Analyzer in one app for macOS, Windows, iOS, and Android. Free, no account, results stored on your device.',
  },

  nav: {
    skip: 'Skip to content',
    label: 'Main navigation',
    tools: 'Tools',
    download: 'Download',
    privacy: 'Privacy',
    menu: 'Menu',
  },

  theme: {
    label: 'Color theme',
    toDark: 'Switch to dark theme',
    toLight: 'Switch to light theme',
  },

  hero: {
    title: 'Network tools, stored on your device',
    lead: 'Ping, Trace Route, DNS Lookup, Port Scan, Whois, Telnet, SSH, LAN Scan, HTTP Benchmark, Speed Test, and Wi-Fi Analyzer in one app. Free, no account, for macOS, Windows, iOS, and Android.',
    primary: 'Download for desktop',
    secondary: 'See the tools',
    platforms:
      'Desktop downloads for macOS 11 or later and 64-bit Windows. On iPhone, iPad, and Android, install it from the App Store and Google Play.',
    motionPause: 'Pause animation',
    motionPlay: 'Play animation',
    screenshotCaption:
      'The Tabalong NetTools home screen on macOS: the tagline and eight tool cards.',
    screenshotAlt:
      'The app home screen, in Indonesian, with its tagline and cards for Ping, Trace Route, DNS Lookup, Port Scan, Whois, Telnet, LAN Scan, and HTTP Benchmark.',
  },

  tools: {
    title: 'Eleven tools in one app',
    intro:
      'Pick a tool, enter a target, and start. Results stream in while the task runs and can be stopped at any time. Every task is saved to Recent Tasks.',
    items: [
      { key: 'ping', name: 'Ping', desc: 'Check whether a host replies and how fast', note: '' },
      { key: 'traceroute', name: 'Trace Route', desc: 'See the hop path to a host', note: '' },
      { key: 'dns', name: 'DNS Lookup', desc: 'Query A, AAAA, MX, TXT records and more', note: '' },
      { key: 'portscan', name: 'Port Scan', desc: 'Check which TCP ports are open', note: '' },
      { key: 'whois', name: 'Whois', desc: 'Domain and IP registration data', note: '' },
      { key: 'telnet', name: 'Telnet', desc: 'Interactive TCP terminal', note: '' },
      { key: 'ssh', name: 'SSH', desc: 'Secure terminal and files over SFTP', note: '' },
      { key: 'lanscan', name: 'LAN Scan', desc: 'Find devices on the local network', note: '' },
      {
        key: 'httpbench',
        name: 'HTTP Benchmark',
        desc: 'Load test your own web server',
        note: 'Desktop only',
      },
      {
        key: 'speedtest',
        name: 'Speed Test',
        desc: 'Measure ping, download and upload to your server',
        note: '',
      },
      {
        key: 'wifi',
        name: 'Wi-Fi Analyzer',
        desc: 'See which networks overlap and which channel is free',
        note: 'macOS, Windows, and Android',
      },
    ],
  },

  features: {
    title: 'This is what it looks like',
    items: [
      {
        title: 'Measure latency and trace the path',
        body: 'Ping sends packets to a host or IP address and records the latency of each one. Trace Route raises the TTL one step at a time to show every hop to the destination, with host names and latency.',
        points: [
          'Minimum, average, and maximum latency, plus jitter and packet loss',
          'When ICMP is unavailable or blocked, Ping falls back to TCP ping',
          'Hops that do not answer are marked, so the trace never stalls',
        ],
        image: 'ping',
        alt: 'Ping results in Tabalong NetTools: a latency summary and a table of ten packets, all answered.',
        caption: 'Pinging tabalongkab.go.id: ten packets sent, ten answered.',
      },
      {
        title: 'Find the ports that are open',
        body: 'Port Scan checks TCP ports one by one, in ranges, or through web, mail, database, and remote access presets. Telnet opens an interactive TCP connection for inspecting network devices or raw services. SSH opens an encrypted terminal on a server, and over the same connection you can manage files with SFTP.',
        points: [
          'Open, closed, or filtered status for every port',
          'Common service detection and banner grabbing',
          'Progress and time remaining, and it can be stopped',
        ],
        image: 'portscan',
        alt: 'The Port Scan screen in Tabalong NetTools: preset choices, a custom port field, and a summary of two open ports.',
        caption: 'Port scan of tabalongkab.go.id on ports 80 and 443: both are open.',
      },
      {
        title: 'One app for phones and laptops',
        body: 'On a wide screen the tools sit in a sidebar and results open beside them. On a narrow screen the tool list becomes a compact layout with controls large enough for a fingertip.',
        points: [
          'Light and dark themes follow the system',
          'Indonesian and English',
          'History and saved servers open without a connection',
        ],
        image: 'compact',
        alt: 'The compact Tabalong NetTools layout for narrow screens: logo, tagline, and tool list.',
        caption: 'The compact layout used on narrow screens.',
      },
    ],
  },

  privacy: {
    title: 'Your check results stay on your device',
    intro:
      'Tabalong NetTools has no account, no backend, and no telemetry. Task history, your server list, and settings are stored on your device.',
    facts: [
      { term: 'No account', detail: 'No login, and the app collects no user data.' },
      {
        term: 'No telemetry',
        detail:
          'The app carries no analytics or trackers. Task history and your server list are never sent anywhere.',
      },
      {
        term: 'IP country flags',
        detail:
          'Public IP addresses in results are sent to api.country.is to show their flag. Local IPs are never sent, and the feature can be turned off.',
      },
      {
        term: 'SSH credentials in the keychain',
        detail:
          'SSH passwords and private keys you save go into the system keychain, never into the app database. SSH terminal output is not kept in history.',
      },
      {
        term: 'Location permission only for Wi-Fi',
        detail:
          'Android, macOS, and Windows treat the Wi-Fi list as location data, so Wi-Fi Analyzer needs Location permission to scan. Your location is never read, stored, or sent.',
      },
      {
        term: 'Open source',
        detail: 'MIT license. All of the code can be inspected and audited on {link}.',
        link: { key: 'appRepo', label: 'GitHub' },
      },
    ],
    link: 'Read the privacy policy',
  },

  faq: {
    title: 'Frequently asked questions',
    items: [
      {
        q: 'Why do my Ping results use TCP?',
        a: 'Ping uses ICMP when the operating system allows it. When ICMP is unavailable or blocked, Ping automatically falls back to TCP ping.',
      },
      {
        q: 'Why are MAC addresses missing on iPhone or Android?',
        a: 'MAC addresses can only be read from the ARP table on desktop. On iOS and Android, LAN Scan still finds devices through ping sweep, TCP probes, and mDNS, but without MAC addresses.',
      },
      {
        q: 'Why does LAN Scan on iPhone not show device names?',
        a: 'mDNS discovery on iOS needs a multicast networking entitlement from Apple. Without it, LAN Scan still runs, but without names from mDNS.',
      },
      {
        q: 'Which server does Speed Test use?',
        a: 'Your own. The app has no built-in test server, so first add a LibreSpeed server, a web server with download and upload URLs, or an iperf3 server (iperf3 -s, port 5201). On mobile data, set a data cap so a single test does not use up your quota.',
      },
      {
        q: 'Why does Wi-Fi Analyzer ask for location permission?',
        a: 'Android, macOS, and Windows treat the list of nearby Wi-Fi networks as location data, so without Location permission the system does not hand over that list (macOS only hides the network names). The permission only unlocks the Wi-Fi list: your location is not read, stored, or sent.',
      },
      {
        q: 'Why is Wi-Fi Analyzer not on iPhone and iPad?',
        a: 'iOS has no public API for scanning nearby Wi-Fi networks, so Wi-Fi Analyzer is only on macOS, Windows, and Android.',
      },
      {
        q: 'Is there a web version?',
        a: 'No. Browsers cannot send ICMP packets or open raw TCP connections, so these tools run as a native app on your device.',
      },
      {
        q: 'Is the app free?',
        a: 'Yes. Every feature is open to everyone, with no account, no Pro tier, and no in-app purchases.',
      },
      {
        q: 'Can I scan anyone’s network?',
        a: 'No. Port Scan, LAN Scan, HTTP Benchmark, and Speed Test may only be used on networks and servers you own, or whose owner has given you permission. Scanning someone else’s network without permission may be illegal.',
      },
    ],
    terms: 'The full rules are on the {terms} page.',
  },

  footer: {
    navLabel: 'Site links',
    byline: 'Developed by Diskominfo Kabupaten Tabalong. Open source under the MIT license.',
    source: 'Source code',
    license: 'MIT license',
    terms: 'Terms',
  },

  download: {
    title: 'Download Tabalong NetTools',
    intro:
      'Desktop installers are published through GitHub Releases, where the desktop app also checks for updates automatically. The iPhone, iPad, and Android versions are on the App Store and Google Play.',
    latest: 'Latest version',
    published: 'Released',
    notes: 'Release notes',
    none: {
      title: 'The first release is not out yet',
      body: 'This page updates itself as soon as the installers are published on GitHub.',
    },
    watch: 'Follow releases on GitHub',
    forYourDevice: 'For your device',
    get: 'Download',
    getOn: 'Open in {store}',
    unavailable: 'Not available yet',
    comingSoon: 'Coming soon on {store}',
    checksum: 'SHA-256',
    checksumHelp:
      'Compare the SHA-256 of the file you downloaded with the value shown here. Run shasum -a 256 on macOS and Linux, or Get-FileHash on Windows.',
    platforms: {
      macos: {
        name: 'macOS',
        requirement: 'macOS 11 or later',
        arm: 'Apple silicon',
        intel: 'Intel',
        kind: 'Disk image (.dmg)',
        brew: 'Or install it with Homebrew:',
      },
      windows: {
        name: 'Windows',
        requirement: 'Windows 64-bit',
        setup: 'Installer',
        msi: 'Alternative installer',
        kindExe: 'Installer (.exe)',
        kindMsi: 'Package (.msi)',
      },
      ios: { name: 'iPhone and iPad', requirement: 'iOS 15 or later', store: 'App Store' },
      android: { name: 'Android', requirement: 'Android 7.0 or later', store: 'Google Play' },
    },
    install: {
      title: 'Installation notes',
      intro:
        'Unsigned installers trigger a warning from the operating system. Signed releases do not show it.',
      macos: {
        title: 'macOS: “Tabalong NetTools” cannot be opened',
        body: 'Open System Settings, then Privacy & Security. Under Security choose Open Anyway, then open the app once more.',
      },
      windows: {
        title: 'Windows: SmartScreen blocked the app',
        body: 'In the warning window choose More info, then Run anyway.',
      },
    },
    allReleases: 'All releases',
    source: 'Source code (MIT license)',
  },

  privacyPolicy: {
    title: 'Privacy policy',
    intro:
      'This policy explains what data the Tabalong NetTools app stores and which requests it sends to the internet.',
    updated: 'Last updated',
    sections: [
      {
        heading: 'Summary',
        paragraphs: [
          'Tabalong NetTools is a network diagnostic app developed by Diskominfo Kabupaten Tabalong. It needs no account and has no backend server.',
          'All data you create in the app is stored on your device. The app uses no telemetry or analytics.',
        ],
        list: [],
        links: [],
      },
      {
        heading: 'Data stored on your device',
        paragraphs: [
          'The app stores your task history with its results, your server list, your Speed Test servers, and your settings in a local database inside the app’s data folder.',
          'SSH passwords and private keys you save go into the operating system’s keychain: Keychain on macOS and iOS, Credential Manager on Windows, and a Keystore-backed store on Android. These secrets never enter the app database, task history, or exported files. The database only records the credential name, the user name, and the fingerprints of SSH host keys you have accepted.',
          'Apart from the secrets in the keychain, local storage in this version is not encrypted by the app. It relies on the built-in encryption of your device’s operating system.',
        ],
        list: [
          'SSH terminal output is not kept in task history, because it can contain tokens or the contents of private files.',
          'Wi-Fi Analyzer scan results (network names, BSSIDs, channels, and signal strength) are only shown on your device and kept in the local task history. When monitoring continuously, history keeps only the last round.',
          'Speed Test history keeps the server URLs and hosts without any user name and password written in a URL.',
          'SSH credentials you delete are also removed from the keychain.',
          'Tasks and servers you delete in the app are deleted from storage.',
          'How long task history is kept can be set in Settings.',
        ],
        links: [],
      },
      {
        heading: 'Location permission for Wi-Fi Analyzer',
        paragraphs: [
          'Android, macOS, and Windows treat the list of nearby Wi-Fi networks as location data. That is why Wi-Fi Analyzer needs Location permission to scan.',
          'The app never reads, stores, or sends your device’s location. The permission only unlocks the Wi-Fi list, and scan results never leave your device. What each system needs:',
        ],
        list: [
          'Android: precise location permission and Location turned on. The permission is requested the first time you start a scan, not when the app opens, and is only used while the app is open.',
          'macOS: Location permission is requested on the first scan. Without it the system hides network names and BSSIDs, but the channel analysis still works.',
          'Windows 11 version 24H2 or later: Location services and “Let desktop apps access your location” must be on.',
          'iPhone and iPad: Wi-Fi Analyzer is not available, because iOS has no public API for scanning Wi-Fi.',
        ],
        links: [],
      },
      {
        heading: 'Requests sent to the internet',
        paragraphs: [
          'The app sends requests to the internet when you run a tool. Depending on the tool, they go to the host you are checking, to the DNS resolver you chose, and to the whois server responsible for the domain or IP address.',
          'Speed Test only connects to servers you add yourself. The app has no built-in test server, so speed tests send no data to anyone else.',
          'Beyond that there are two more requests, and both are optional:',
        ],
        list: [
          'IP country flags: public IP addresses in results are sent to api.country.is to show their country flag. Private, loopback, link-local, CGNAT, and multicast addresses are never sent. The feature can be turned off in Settings.',
          'Update checks on desktop: the app checks for a new version on the GitHub releases page. The request carries none of your data and can be turned off under About.',
        ],
        links: [],
      },
      {
        heading: 'This website',
        paragraphs: [
          'The site itself sets no cookies and loads no analytics or tracking scripts. The theme you pick is stored in your browser’s local storage.',
          'This website is hosted on Cloudflare. Every request to it passes through the Cloudflare network, which may set its own security cookies and processes request data under its own privacy policy.',
        ],
        list: [],
        links: [{ label: 'Cloudflare privacy policy', key: 'cloudflare' }],
      },
      {
        heading: 'Changes to this policy',
        paragraphs: [
          'Changes to this policy are published through the source repository of this website. The date at the top of this page is when the policy was last updated.',
        ],
        list: [],
        links: [{ label: 'This website’s repository', key: 'webRepo' }],
      },
      {
        heading: 'Contact',
        paragraphs: [
          'Questions about this policy can be raised through GitHub Issues in the app repository.',
        ],
        list: [],
        links: [{ label: 'Open GitHub Issues', key: 'issues' }],
      },
    ],
  },

  terms: {
    title: 'Terms of use',
    intro: 'These terms apply to anyone who installs or uses Tabalong NetTools.',
    updated: 'Last updated',
    sections: [
      {
        heading: 'Acceptance',
        paragraphs: [
          'By installing or using this app you agree to the terms below. The first time it opens, the app shows a summary of these terms and asks for your agreement.',
        ],
        list: [],
        links: [],
      },
      {
        heading: 'Legitimate use',
        paragraphs: [
          'Tabalong NetTools is provided as a network diagnostic tool for legitimate use.',
          'The following tools may only be used on networks and servers you own, or whose owner has given you permission:',
        ],
        list: ['Port Scan', 'LAN Scan', 'HTTP Benchmark', 'Speed Test'],
        links: [],
      },
      {
        heading: 'Your responsibility',
        paragraphs: [
          'Scanning someone else’s network, or load testing their server, without permission may be illegal in Indonesia. You are responsible for how you use this app.',
          'To limit misuse, the app caps HTTP Benchmark at 64 connections and 30 seconds per run, offers it on desktop only, and asks you to confirm you own the server every time it starts. Speed Test is capped at 16 connections and 30 seconds per direction, one test at a time. Port Scan and LAN Scan use default concurrency limits.',
          'Speed Test can use a lot of data. Mobile data charges are your responsibility; set a data cap on the Speed Test screen when needed.',
        ],
        list: [],
        links: [],
      },
      {
        heading: 'Telnet is not encrypted',
        paragraphs: [
          'Telnet connections are not encrypted. Anything sent over Telnet, including user names and passwords, can be read on the network. Do not send credentials over a network you do not trust.',
          'To sign in to a server, use SSH. Its connection is encrypted, and the server’s host key is checked every time you connect.',
        ],
        list: [],
        links: [],
      },
      {
        heading: 'No warranty',
        paragraphs: [
          'The app is provided as is, without warranty of any kind, under the MIT license. Diskominfo Kabupaten Tabalong is not liable for any loss arising from the use of this app.',
        ],
        list: [],
        links: [],
      },
      {
        heading: 'License and source code',
        paragraphs: [
          'The app’s source code is licensed under the MIT license and is publicly available on GitHub.',
        ],
        list: [],
        links: [
          { label: 'App source code', key: 'appRepo' },
          { label: 'MIT license', key: 'license' },
        ],
      },
      {
        heading: 'Changes to these terms',
        paragraphs: [
          'These terms may change. The latest version is always on this page, and the date at the top of this page is when they were last updated.',
        ],
        list: [],
        links: [],
      },
      {
        heading: 'Contact',
        paragraphs: [
          'Questions about these terms can be raised through GitHub Issues in the app repository.',
        ],
        list: [],
        links: [{ label: 'Open GitHub Issues', key: 'issues' }],
      },
    ],
  },

  notFound: {
    title: 'Page not found',
    body: 'The address you opened does not exist.',
    home: 'Go to the home page',
    download: 'Go to the download page',
  },
};

export default en;
