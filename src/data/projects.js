// Every project on the site. Plain data with no imports, because vite.config.js reads it too
// (to give each page its own link preview). Pictures are matched by slug in projectImages.js.
//
// A project shows on /projects and gets its own page at /<slug>. `featured` puts it on the home page.

export const projects = [
  {
    slug: "manzar",
    title: "Manzar",
    group: "own",
    featured: true,
    accent: "#F5A83B",
    tagline: "Record your screen with yourself in the corner",
    description:
      "A free, open source screen recorder for Mac and Windows. Your camera sits in a live circle you can drag to any corner, and lands in the same corner of the finished video.",
    tags: ["Electron", "React", "TypeScript", "Rust", "Swift", "C++"],
    github: "https://github.com/mxbilal/manzar",
    download: "https://github.com/mxbilal/manzar/releases/latest",
    facts: [
      { label: "Runs on", value: "Mac and Windows" },
      { label: "Price", value: "Free, no account" },
      { label: "Licence", value: "MIT, open source" },
      { label: "Your recordings", value: "Stay on your computer" },
    ],
    sections: [
      {
        title: "From recording to finished video",
        image: "editor",
        imageAlt:
          "The Manzar editor with a recording on a wallpaper, the camera circle in the corner and the timeline below",
        items: [
          {
            title: "Record",
            text: "One window or the whole screen, with your microphone, the computer’s sound and your camera.",
          },
          {
            title: "Make it look good",
            text: "A wallpaper, rounded corners and a shadow are there from the start. Zooms follow your clicks.",
          },
          {
            title: "Cut it down",
            text: "Trim, speed up, add text and arrows. Captions are written on your own computer, and deleting words cuts the video.",
          },
          {
            title: "Export",
            text: "MP4 or GIF, in wide, square and vertical shapes, with no watermark.",
          },
        ],
      },
      {
        title: "Edit by asking",
        text: "Add your own AI key, Claude for example, and tell the editor what to change. Manzar also runs an MCP server, so tools like Claude Code can open a project, edit it and export it. Both are off until you turn them on.",
      },
      {
        title: "What I built, and what I built on",
        text: "Manzar starts from OpenScreen 2.5.0, an MIT-licensed recorder by Siddharth Vaddem, Etienne Lescot and contributors. The recording engine, the editor, the exporter and the AI tools are their work. I added the live camera circle, a new look across every window, and Mac and Windows builds, and I removed usage tracking. I built it with Claude Code.",
        link: {
          label: "See OpenScreen",
          url: "https://github.com/getopenscreen/openscreen",
        },
      },
      {
        title: "What comes next",
        text: "Live streaming, sharing a recording by link, and signed installers that open without a warning.",
      },
    ],
  },
  {
    slug: "traderos",
    title: "TraderOS",
    group: "work",
    featured: true,
    tagline: "An AI workspace for traders",
    description:
      "An AI trading workspace for chat-driven research, market intelligence, backtesting and a trade journal. I owned frontend delivery and worked with the backend team on NestJS, Supabase and Stripe billing.",
    tags: ["React", "TypeScript", "RTK Query", "Tailwind", "NestJS", "Supabase"],
    demo: "https://beta.traderos.ai",
    facts: [
      { label: "My role", value: "Software engineer, contract" },
      { label: "When", value: "Jan 2025 – Dec 2026" },
    ],
    sections: [
      {
        title: "What I did",
        items: [
          {
            title: "Frontend",
            text: "Strategy builder, backtest and agent harness, trade journal and market intelligence dashboards, in React, TypeScript, RTK Query and Tailwind.",
          },
          {
            title: "Across the stack",
            text: "NestJS API endpoints and the Supabase and PostgreSQL data layer, with the backend team.",
          },
          {
            title: "Live data and billing",
            text: "Real-time market data from Polygon.io and Databento over WebSockets, and Stripe subscriptions with role-based access.",
          },
        ],
      },
    ],
  },
  {
    slug: "lyca",
    title: "LYCA Audit Tool",
    group: "work",
    featured: true,
    tagline: "Audit software for enterprises",
    description:
      "Enterprise audit software for onboarding clients, running audits and assigning auditors. NestJS APIs with a multi-tenant service layer, and a React and RTK Query frontend.",
    tags: ["TypeScript", "React", "NestJS", "MongoDB", "Redux", "RTK Query"],
    demo: "https://devapp-sso.lyca.sa/",
    facts: [{ label: "My role", value: "Full stack developer" }],
  },
  {
    slug: "plexaar",
    title: "Plexaar CRM & Expert Services",
    group: "work",
    featured: true,
    tagline: "A CRM with calling built in",
    description:
      "A CRM with VoIP built in. Businesses sign up, manage clients and staff, book meetings and run expert service flows. I built the booking APIs, staff management and a Storybook component library.",
    tags: ["React", "MUI", "Storybook", "Node.js", "MongoDB", "Redux"],
    demo: "https://plexaar.com/",
    facts: [{ label: "My role", value: "Full stack developer" }],
  },
  {
    slug: "eventooz",
    title: "Eventooz",
    group: "work",
    featured: true,
    tagline: "Event discovery and tickets for India",
    description:
      "Event discovery and ticketing for India, with registrations, Razorpay checkout, QR passes and organizer check-in. I built the attendee and organizer web app, the NestJS API and the AWS deployment.",
    tags: ["Next.js", "TypeScript", "NestJS", "Supabase", "Razorpay", "AWS"],
    demo: "https://eventooz.com",
    facts: [{ label: "My role", value: "Web app, API and deployment" }],
  },
  {
    slug: "roots",
    title: "Roots",
    group: "own",
    accent: "#FFC53D",
    tagline: "Understand the word first",
    description:
      "A free study site for students in Pakistan. It explains textbook terms from what the word means, in plain English and Urdu. Then you try it in a lab, and only then read the definition.",
    tags: ["Next.js", "React", "TypeScript", "Three.js", "KaTeX"],
    demo: "https://roots-pk.vercel.app",
    facts: [
      { label: "For", value: "Class 9 and 10, Federal Board" },
      { label: "Price", value: "Free, no account" },
      { label: "Languages", value: "English and Urdu" },
      { label: "Status", value: "New chapters being added" },
    ],
    sections: [
      {
        title: "How each concept is taught",
        items: [
          {
            title: "Where the word comes from",
            text: "Tension is Latin for “to stretch”. Most hard terms are ordinary words from another language, so each page starts there.",
          },
          {
            title: "The question you were shy to ask",
            text: "If a vector has direction, is my laptop a vector? Common confusions like this one get a direct answer.",
          },
          {
            title: "A lab you control",
            text: "Change the mass, let go, and watch what happens. The 3D labs run the same equations that are on the page.",
          },
          {
            title: "One dictionary",
            text: "More than 1,000 concepts from A to Z. Search in English, Urdu or Roman Urdu.",
          },
        ],
      },
      {
        title: "What is open now",
        text: "Class 9 physics, chemistry, mathematics and computer science are complete. The other class 9 subjects and class 10 are opening chapter by chapter, and FSc comes after them. Roots links to the official textbooks and never copies them.",
      },
    ],
  },
  {
    slug: "first-share",
    title: "First Share",
    group: "own",
    accent: "#2F9C8F",
    tagline: "Learn how shares work before you buy one",
    description:
      "A free web app that teaches how shares work in Pakistan. You run a small shop, turn it into a company, sell a part of it on the stock exchange, and then read real companies the same way. In English and Roman Urdu.",
    tags: ["React", "TypeScript", "Vite", "PWA"],
    github: "https://github.com/mxbilal/first-share",
    demo: "https://firstshare-pk.vercel.app",
    facts: [
      { label: "Runs on", value: "Any browser, also offline" },
      { label: "Price", value: "Free, no account" },
      { label: "Languages", value: "English and Roman Urdu" },
      { label: "Your progress", value: "Stays in your browser" },
    ],
    sections: [
      {
        title: "How it teaches",
        items: [
          {
            title: "Lessons you play",
            text: "Each of the 47 lessons starts with a guess about one small shop. Questions come back a day later, and again after a few more.",
          },
          {
            title: "Real companies",
            text: "Nine companies from the Pakistan Stock Exchange, read from their own annual reports, with the page each number is printed on.",
          },
          {
            title: "Practice on paper",
            text: "Write your reason before you buy, then look back after 30 days. No real money is involved.",
          },
          {
            title: "Tools",
            text: "What a trade costs, the tax on a gain or a dividend, and what saving every month becomes.",
          },
        ],
      },
      {
        title: "What it will not do",
        text: "First Share never tells you what to buy or sell. It has no live prices, places no orders and is connected to no broker.",
      },
    ],
  },
  {
    slug: "git-track",
    title: "Git Track",
    group: "own",
    accent: "#FFD02E",
    tagline: "Know what is waiting for production",
    description:
      "A desktop app that shows every project on your computer in one place: what is not pushed, what went quiet, and which features and fixes your users do not have yet. It only reads Git, and never commits, pushes or deploys.",
    tags: ["Electron", "React", "TypeScript", "Git"],
    github: "https://github.com/mxbilal/git-track",
    download: "https://github.com/mxbilal/git-track/releases/latest",
    facts: [
      { label: "Runs on", value: "Mac and Windows" },
      { label: "Your code", value: "Read only, stays on your computer" },
      { label: "Status", value: "Early version" },
    ],
    sections: [
      {
        title: "What it shows",
        items: [
          {
            title: "Every project at once",
            text: "Choose one folder and every project inside it appears, with its state, size, language and activity. Filter, sort or search the list.",
          },
          {
            title: "Going to production",
            text: "Pick your dev, staging and production branches, and see the new features and fixes that are still waiting. One button copies them as release notes.",
          },
          {
            title: "What needs you",
            text: "Commits that were never pushed, files that were never committed, and projects with no online copy, with a reminder twice a day.",
          },
          {
            title: "Before a release",
            text: "It points out database changes, new settings and package updates, and hotfixes that never came back to dev.",
          },
        ],
      },
      {
        title: "How it works",
        text: "Git Track reads each project with a short fixed list of Git commands, and none of them can change your work. When only part of dev was released, it compares pull requests, tickets and titles, and marks a change as maybe live instead of guessing. The projects in these pictures are made up.",
      },
    ],
  },
  {
    slug: "jeb",
    title: "Jeb",
    group: "own",
    accent: "#EBA43B",
    tagline: "One Chrome extension instead of six",
    description:
      "Jeb is Urdu for pocket. It puts an ad blocker, screenshots, a CSS ruler, a colour picker, screen recording and text from pictures into one Chrome extension. Nothing is uploaded.",
    tags: ["TypeScript", "Chrome Extension", "Manifest V3", "Tesseract.js"],
    github: "https://github.com/mxbilal/jeb",
    download: "https://github.com/mxbilal/jeb/releases/latest",
    facts: [
      { label: "Runs on", value: "Chrome" },
      { label: "Your data", value: "Stays in your browser" },
      { label: "Status", value: "Early version" },
    ],
    sections: [
      {
        title: "In the pocket",
        items: [
          {
            title: "CSS ruler",
            text: "Hover an element to see its size, padding and margin. Select one, hover another, and read the distance between them.",
          },
          {
            title: "Screenshots",
            text: "The visible part, an area, one element or the full page.",
          },
          {
            title: "Ads and trackers",
            text: "Blocked by Chrome itself from the EasyList and EasyPrivacy lists, with a switch for each site. Video ads on YouTube are not covered.",
          },
          {
            title: "Text from pictures",
            text: "Reads English and Urdu on your own computer. Urdu in Nastaliq script is still weak.",
          },
          { title: "Colours", text: "Pick any colour on the screen, and find the recent ones again." },
          { title: "Recording", text: "Record a tab, a window or the whole screen." },
        ],
      },
      {
        title: "Few permissions",
        text: "Jeb sees a page only when you click it. Access to all sites is needed for one optional switch, hiding the empty boxes ads leave behind, and it is off until you turn it on. Its own pages carry a rule that makes Chrome refuse uploads.",
      },
    ],
  },
  {
    slug: "recover",
    title: "Recover",
    group: "own",
    tagline: "Get deleted files back on Windows",
    description:
      "A free, open source data recovery tool for Windows. It finds deleted files on USB drives, memory cards and hard disks, and never writes to the drive it reads from.",
    tags: ["Rust", "NTFS", "FAT32", "exFAT"],
    github: "https://github.com/mxbilal/recover",
    facts: [
      { label: "Runs on", value: "Windows" },
      { label: "Status", value: "Command line today, desktop app next" },
      { label: "Licence", value: "MIT, open source" },
    ],
    commands: [
      ["recover list", "see the drives"],
      ["recover image --device 2 --out usb.img", "copy the drive first"],
      ["recover files usb.img", "find deleted files"],
      ["recover restore usb.img --to D:\\rescued --all-deleted", "bring them back"],
    ],
    sections: [
      {
        title: "Careful with your data",
        items: [
          {
            title: "Read-only, always",
            text: "The code has no way to open the damaged drive for writing.",
          },
          {
            title: "Copy first",
            text: "It copies the drive, skipping bad parts and picking up where it stopped, then works on the copy.",
          },
          {
            title: "Honest results",
            text: "Every file comes back marked valid, suspect or corrupt, instead of pretending it all worked.",
          },
          {
            title: "Formatted drives too",
            text: "When the file list is gone, it looks for 27 file types by their contents.",
          },
        ],
      },
    ],
  },
  {
    slug: "heic-viewer",
    title: "HEIC Viewer",
    group: "own",
    accent: "#F5A83A",
    tagline: "Open iPhone photos on a Windows PC",
    description:
      "A free, open source app that opens iPhone HEIC photos and HEVC videos on Windows, and saves them as JPG or MP4. Nothing is uploaded: every file stays on the computer.",
    tags: ["Electron", "React", "TypeScript", "WebAssembly", "FFmpeg"],
    github: "https://github.com/mxbilal/heic-viewer",
    download: "https://github.com/mxbilal/heic-viewer/releases/latest",
    facts: [
      { label: "Runs on", value: "Windows" },
      { label: "Price", value: "Free, no account" },
      { label: "Licence", value: "MIT, open source" },
      { label: "Your photos", value: "Stay on your computer" },
    ],
    sections: [
      {
        title: "From iPhone to PC",
        items: [
          {
            title: "Open",
            text: "Drop photos, videos or a whole folder on the window. HEIC, HEIF, JPG, PNG, MOV and MP4 all open.",
          },
          {
            title: "Look closer",
            text: "Zoom with the wheel or a double click, drag to move around, and use the arrow keys to go through the folder.",
          },
          {
            title: "Play iPhone video",
            text: "When the PC cannot play the iPhone’s video format, the video is converted once and kept, so it opens at once the next time.",
          },
          {
            title: "Save",
            text: "One photo as JPG, every photo in the folder at once, or a video as MP4.",
          },
        ],
      },
      {
        title: "How it works",
        text: "Photos are decoded by libheif compiled to WebAssembly, in helper processes, so the window stays quick while a folder loads. Videos go through a bundled FFmpeg. Windows needs no extra codecs installed.",
      },
      {
        title: "Installing it",
        text: "Download the installer, or the portable version that runs without installing. The app is not signed yet, so Windows shows a warning the first time: choose More info, then Run anyway.",
      },
    ],
  },
  {
    slug: "fence",
    title: "Fence",
    group: "own",
    accent: "#B9C4F0",
    tagline: "Choose which apps can use the internet",
    description:
      "A free Android firewall that also connects your devices. Switch the internet off for any app, and see and use your Mac or Windows laptop from your phone. No root, no ads, no account.",
    tags: ["Android", "Kotlin", "Jetpack Compose", "Python", "Swift", "C++"],
    download: "https://github.com/mxbilal/fence/releases/latest",
    facts: [
      { label: "Runs on", value: "Android 8 or newer, with a Mac and Windows app" },
      { label: "Price", value: "Free, no account" },
      { label: "Needs root", value: "No" },
      { label: "Status", value: "Early version" },
    ],
    sections: [
      {
        title: "What it does",
        items: [
          {
            title: "Block apps",
            text: "One switch per app, with Wi-Fi and mobile data set separately if you like.",
          },
          {
            title: "See what apps do",
            text: "Screen time, battery, who used the camera or microphone, and which blocked apps keep trying to connect.",
          },
          {
            title: "Turn away ads",
            text: "Points the phone at a DNS server that refuses ad and tracker addresses. It cannot remove ads inside YouTube or Instagram.",
          },
          {
            title: "Use your laptop from the phone",
            text: "Its screen as live video with sound, its files and its controls. What the phone may do is switched on at the laptop.",
          },
          {
            title: "Share over Wi-Fi",
            text: "Open the phone’s photos and files in any browser on the same network. You choose what is shared and allow each device yourself.",
          },
          {
            title: "Alerts on another phone",
            text: "The full version shows the Android phone’s SMS and calls on an iPhone or a second Android. The ones in the picture are made up.",
          },
        ],
      },
      {
        title: "How blocking works",
        text: "Android lets an app offer a VPN and choose which apps go through it. Fence sends only the blocked apps into a tunnel that leads nowhere. Every other app connects as usual and never touches it. Android allows one VPN at a time, so Fence cannot run next to another.",
      },
      {
        title: "Installing it",
        text: "Download Fence.apk on your phone and open it. Fence is not on the Play Store, so Android asks you to allow the install and may show a warning. The Mac and Windows apps are on the same download page, and you only need them to reach a laptop.",
        link: { label: "Read the full guide", url: "https://github.com/mxbilal/fence#readme" },
      },
    ],
  },
  {
    slug: "nabz",
    title: "Nabz",
    group: "own",
    accent: "#7FD4AE",
    tagline: "See what your apps are really doing",
    description:
      "A free Android app that shows what every app on the phone gets up to: screen time, battery, data, and use of the camera, microphone and location. It has no internet permission, so it cannot send any of it away.",
    tags: ["Android", "Kotlin", "Jetpack Compose", "Shizuku", "Room"],
    download: "https://github.com/mxbilal/nabz/releases/latest",
    facts: [
      { label: "Runs on", value: "Android 12 or newer" },
      { label: "Price", value: "Free, no account" },
      { label: "Your data", value: "Stays on your phone" },
      { label: "Status", value: "Early version" },
    ],
    sections: [
      {
        title: "Five screens",
        items: [
          { title: "Today", text: "Your day as a trace, with unlocks, interruptions and the apps you used most." },
          {
            title: "Apps",
            text: "Every app, sorted by use, battery, data or storage, and who used the camera, microphone or location this week.",
          },
          {
            title: "Inbox",
            text: "A diary of every notification. When a message is deleted later, its first text stays here. You can lock it with your fingerprint.",
          },
          {
            title: "Signal",
            text: "Live Wi-Fi and mobile signal, and a map of the strong and weak rooms in your home.",
          },
          { title: "Phone", text: "Charging power as it happens, a log of past charges, temperatures and sensors." },
        ],
      },
      {
        title: "Now part of Fence",
        text: "The most useful parts of Nabz now live in Fence, which is where new work happens. Nabz is still here for anyone who wants an app that has no internet permission at all.",
        link: { label: "See Fence", url: "https://mxbilal.vercel.app/fence" },
      },
      {
        title: "What it needs",
        text: "Nabz asks for each access when a screen needs it, and works without the ones you refuse. Live memory, battery by app and camera history also need Shizuku, a separate free app that opens Android’s own reports without root.",
      },
      {
        title: "Installing it",
        text: "Download the APK on your phone and open it. Nabz is not on the Play Store, so Android asks you to allow the install and may show a warning.",
        link: { label: "Read the full guide", url: "https://github.com/mxbilal/nabz#readme" },
      },
    ],
  },
  {
    slug: "haq",
    title: "Haq",
    group: "own",
    tagline: "Pakistan’s Constitution, searchable",
    description:
      "A source-first explorer for Pakistan's Constitution. Browse and search articles in English and Urdu, and ask questions that come back with cited answers. Next.js frontend with a NestJS and Supabase API.",
    tags: ["Next.js", "NestJS", "Supabase", "TypeScript", "Tailwind"],
    demo: "https://haq-apna.vercel.app/",
  },
  {
    slug: "github-profile-previewer",
    title: "Github Profile Previewer",
    group: "own",
    tagline: "Look up anyone on GitHub",
    description:
      "Looks up any GitHub user through the GitHub API and shows their profile and repositories in a clean layout. Built with HTML, CSS and JavaScript.",
    tags: ["HTML", "CSS", "JavaScript", "Github API"],
    github: "https://github.com/mxbilal/github-profile-search",
    demo: "https://github-profile-search-eight.vercel.app/",
  },
];

// Pull requests to other people's projects. Keep `status` true: "In review" until it is merged.
export const contributions = [
  {
    project: "Excalidraw",
    title: "Show a touch-specific hint when drawing multi-point lines on a phone",
    status: "In review",
    url: "https://github.com/excalidraw/excalidraw/pull/12591",
  },
  {
    project: "Cal.com (cal.diy)",
    title: "Expire private booking links at the end of the day in the host’s timezone",
    status: "In review",
    url: "https://github.com/calcom/cal.diy/pull/30677",
  },
  {
    project: "Cal.com (cal.diy)",
    title: "Make the booking page’s duration picker work from the keyboard",
    status: "In review",
    url: "https://github.com/calcom/cal.diy/pull/30676",
  },
];

export const findProject = (slug) => projects.find((project) => project.slug === slug);

/** Title, description and preview picture of every page except the home page. */
export const pageMeta = [
  {
    path: "/projects",
    title: "Projects | Muhammad Bilal",
    description:
      "Apps Muhammad Bilal has made, products he has worked on, and his open source contributions.",
  },
  ...projects.map(({ slug, title, tagline, description }) => ({
    path: `/${slug}`,
    title: `${title}: ${tagline} | Muhammad Bilal`,
    description,
    image: slug === "manzar" ? "/og-manzar.png" : undefined,
  })),
];
