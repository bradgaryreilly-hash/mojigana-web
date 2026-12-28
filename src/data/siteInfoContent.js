/**
 * Copy for About / Contact / Privacy modals.
 */

export const SITE_INFO_PAGES = {
  about: {
    title: 'About MojiGana',
    paragraphs: [
      'I built MojiGana because I was tired of downloading and deleting apps. In an oversaturated market, I struggled to find a tool that felt right—everything was either too cluttered, too slow, or just didn\'t meet my needs.',
      'My goal is to keep MojiGana simple, clean, and fast. I wanted an interface that stays out of your way and flashcards that feel snappy.',
      'Test the kana you want, in the way you want. If you want to check the answer, go ahead. The focus is entirely on a frictionless, self-guided experience where you\'re the one in control of your progress.',
      'This is just the beginning for MojiGana. I have much more to implement, and I\'m excited to keep building this into the tool I always wanted for myself.',
      'MojiGana is also on Google Play as Mojigana: Hiragana & Katakana. The Android app includes a guided course, flashcards, and a rhythm game, and it contains ads. Get it from https://play.google.com/store/apps/details?id=com.mojigana&hl=en.',
      'Have feedback?',
      'If you have any issues with the app or have ideas on how to make it better, please do not hesitate to email me. I\'d love to hear from you!',
      '— The MojiGana Creator',
      'contact@mojigana.com',
    ],
  },
  contact: {
    title: 'Contact',
    paragraphs: [
      'For questions, feedback, bug reports, or privacy-related requests, email contact@mojigana.com.',
      'The Android app is available from https://play.google.com/store/apps/details?id=com.mojigana&hl=en.',
      'Mojigana Studio, 552 Clark Rd, Ste 4101009, Coquitlam, BC, V3J 3X5, Canada.',
    ],
  },
  privacy: {
    title: 'Privacy policy',
    intro: [
      'Last updated: December 23, 2026.',
      'This privacy policy explains how MojiGana handles information when you use the MojiGana website, the MojiGana iOS app, and the MojiGana Android app. The website stays ad-free. The iOS and Android apps show ads through Google AdMob.',
      'These practices also apply if you use MojiGana from the European Economic Area, the United Kingdom, or Switzerland. Use of MojiGana is also subject to our terms of service: https://www.mojigana.com/terms',
    ],
    sections: [
      {
        heading: 'Who we are',
        paragraphs: [
          'MojiGana is operated by Mojigana Studio, 552 Clark Rd, Ste 4101009, Coquitlam, BC, V3J 3X5, Canada. For privacy questions or other inquiries, email contact@mojigana.com.',
        ],
      },
      {
        heading: 'What this policy covers',
        paragraphs: [
          'MojiGana is a study tool for hiragana, katakana, and Japanese numbers. You can use it without creating an account. We do not ask for your name, email address, or phone number inside the website or apps. Study progress stays on your device. It is not sent to servers we operate, to Google AdMob, or to any other external library.',
          'The website and the mobile apps share the same study features. Advertising applies only to the iOS and Android apps.',
        ],
      },
      {
        heading: 'Information stored on your device',
        paragraphs: [
          'To remember your progress and preferences, MojiGana stores data on your device. On the website, this is saved in your browser’s local storage. In the iOS and Android apps, this is saved in on-device app storage.',
          'That stored data can include adaptive scheduling weights, which characters you selected, script mode (hiragana, katakana, or numbers), timed-session preference, theme, and other display or study settings. A quiz attempt itself is not kept as a saved session: while you are on the test screen, those in-progress updates stay in memory, and when you leave the quiz or results screen the in-memory session is cleared. Longer-term study weights update in storage after you leave the quiz.',
          'This information stays on your device unless you delete it, uninstall the app, clear site or app data, or your browser or device vendor syncs storage in a way we do not control. MojiGana does not upload study progress to our servers or share it with AdMob or any other external library.',
        ],
      },
      {
        heading: 'Website technical data',
        paragraphs: [
          'The website may load the “Sawarabi Gothic” font from Google Fonts. When that happens, your browser requests files from Google, and Google may process technical data such as IP address as described in Google’s privacy policy: https://policies.google.com/privacy',
          'The mojigana.com domain is registered through Porkbun. Domain registration and DNS are handled under Porkbun’s terms and privacy policy: https://porkbun.com/privacy',
          'The website is published with GitHub Pages. GitHub may process technical data when you load pages or assets, as described in GitHub’s privacy statement: https://docs.github.com/en/site-policy/privacy-policies/github-privacy-statement',
          'MojiGana’s study features on the website do not set cookies. Local storage is a separate browser mechanism used to remember settings on your device. The website does not show ads.',
        ],
      },
      {
        heading: 'Advertising in the iOS and Android apps',
        paragraphs: [
          'The iOS and Android apps use Google AdMob to show ads. The website does not use AdMob. Google’s Mobile Ads SDK may collect and share information from the apps for advertising, analytics, measurement, and fraud prevention. According to Google, that can include IP address, which may be used to estimate coarse location; device or advertising identifiers; app interactions such as launches, taps, and ad views; and diagnostic information such as crash logs and performance data.',
          'AdMob may use this information to show ads, measure ad performance, limit how often you see the same ad, and protect against invalid traffic. Google’s handling of this information is described in Google’s privacy policy: https://policies.google.com/privacy and in Google’s advertising documentation: https://policies.google.com/technologies/ads',
          'We require Google, as our advertising provider, to protect user data from the apps with the same or equal protection described in this policy and required by applicable platform rules. Study progress is not shared with AdMob. AdMob processes advertising-related device and usage data as described above.',
        ],
      },
      {
        heading: 'Personalized ads and your choices',
        paragraphs: [
          'AdMob may show personalized ads or non-personalized ads, depending on your region, consent choices, and device settings. Personalized ads use information such as advertising identifiers and past activity to select ads based on inferred interests. Non-personalized ads are based on context such as the app itself and general location, and may still use identifiers for frequency capping, reporting, and fraud prevention.',
          'Where required, including for users in the European Economic Area, the United Kingdom, and Switzerland, the apps ask for consent before ads use cookies, local storage, or personal data. You can change those choices later through the privacy options in the app, where that control is offered.',
          'On iPhone and iPad, iOS may ask whether MojiGana can track you across other companies’ apps and websites. If you decline, the advertising identifier is not made available for tracking. You can change this later in iOS Settings under Privacy & Security, then Tracking.',
          'On Android, you can reset or delete the advertising ID and limit ad personalization in your device settings. If you opt out of ads personalization, AdMob is instructed not to use that identifier to build a profile for personalized ads.',
        ],
      },
      {
        heading: 'Store and advertising reports',
        paragraphs: [
          'We do not use a separate analytics or crash-reporting service such as Firebase. Google Play, the App Store, and AdMob may provide us with aggregated reports about app installs, crashes, and ad performance. Those reports are provided by Google and Apple under their own policies.',
        ],
      },
      {
        heading: 'How we use information',
        paragraphs: [
          'On-device study data is used only to run MojiGana and remember your settings and progress. It stays on the device and is not sent to external libraries. Website technical data is processed by the providers named above so the site can be delivered. Advertising data is used by Google AdMob to show, measure, and protect ads in the iOS and Android apps.',
          'Where EU or UK data-protection law applies, we use on-device study data to provide the study features you request. We and Google use advertising data to show ads, measure ads, and prevent fraud. Where the law requires consent for advertising cookies, local storage, or personalized ads, the apps ask for that consent before those uses.',
        ],
      },
      {
        heading: 'Security',
        paragraphs: [
          'Study progress stays on your device. Network requests made by the website, including font requests, and network requests made by AdMob in the apps, are sent using HTTPS. Google states that data collected by the Mobile Ads SDK is encrypted in transit.',
        ],
      },
      {
        heading: 'Retention and deletion',
        paragraphs: [
          'On-device study data is kept until you delete it. On the website, you can clear site data or storage for mojigana.com in your browser. In the iOS or Android app, you can delete the app or clear the app’s storage in your device settings. That resets progress and settings stored by MojiGana on that device.',
          'Advertising data collected by AdMob is retained by Google according to Google’s retention practices. You can reset your advertising identifier in your device settings. To ask a privacy question or request help with deletion of information we control, email contact@mojigana.com.',
        ],
      },
      {
        heading: 'Your rights in the EEA, UK, and Switzerland',
        paragraphs: [
          'If you are in the European Economic Area, the United Kingdom, or Switzerland, you may have the right to access, correct, delete, or restrict personal data, to object to certain processing, and to receive a copy of personal data you provided. You may also withdraw advertising consent at any time through the privacy options in the app, where that control is offered, or through your device settings.',
          'Study progress stays on your device, so you can delete it by clearing app or site data or uninstalling the app. For advertising data held by Google, you can use your device ad settings and Google’s privacy tools. To make a privacy request to Mojigana Studio, email contact@mojigana.com. You may also lodge a complaint with your local data-protection authority.',
          'Mojigana Studio is based in Canada. Google may process advertising data in other countries, including the United States, under Google’s own safeguards and privacy policy.',
        ],
      },
      {
        heading: 'Children',
        paragraphs: [
          'MojiGana is intended for a general audience. It is not directed to children under 13, and we do not knowingly collect personal information from children under 13. If you are a parent or guardian and believe a child has provided personal information, or that we should remove or adjust something, email contact@mojigana.com.',
        ],
      },
      {
        heading: 'Changes',
        paragraphs: [
          'If we add features such as accounts, in-app purchases, or other services that handle information differently, we will update this policy and change the date at the top of this page.',
        ],
      },
      {
        heading: 'Contact',
        paragraphs: [
          'Mojigana Studio, 552 Clark Rd, Ste 4101009, Coquitlam, BC, V3J 3X5, Canada. Email: contact@mojigana.com.',
        ],
      },
    ],
  },
  terms: {
    title: 'Terms of service',
    intro: [
      'Last updated: December 23, 2026.',
      'These terms apply to the MojiGana website and the MojiGana iOS and Android apps. By using MojiGana, you agree to these terms.',
    ],
    sections: [
      {
        heading: 'Who we are',
        paragraphs: [
          'MojiGana is operated by Mojigana Studio, 552 Clark Rd, Ste 4101009, Coquitlam, BC, V3J 3X5, Canada. For questions about these terms, email contact@mojigana.com.',
        ],
      },
      {
        heading: 'The service',
        paragraphs: [
          'MojiGana is a study tool for hiragana, katakana, and Japanese numbers. You can use it without creating an account. Study progress stays on your device.',
          'The website is free and does not show ads. The iOS and Android apps are free and show ads through Google AdMob. Ads are part of how the mobile apps are provided.',
        ],
      },
      {
        heading: 'Acceptable use',
        paragraphs: [
          'Use MojiGana for personal study. Do not misuse the website or apps, interfere with their operation, or use them in a way that breaks applicable law.',
        ],
      },
      {
        heading: 'Ads and third-party services',
        paragraphs: [
          'Ads in the mobile apps are provided by Google AdMob and may link to third-party sites or apps. Mojigana Studio does not control those third-party sites. Your use of ads and third-party services is also subject to Google’s terms and privacy policy: https://policies.google.com/privacy',
        ],
      },
      {
        heading: 'Privacy',
        paragraphs: [
          'How MojiGana handles information is described in the privacy policy: https://www.mojigana.com/privacy',
        ],
      },
      {
        heading: 'Availability',
        paragraphs: [
          'MojiGana is provided as a study aid. We may update, pause, or discontinue features. The website and apps are provided as available, without a guarantee that they will always be uninterrupted or error-free.',
        ],
      },
      {
        heading: 'Changes',
        paragraphs: [
          'If we change these terms, we will update this page and the date at the top. Continued use of MojiGana after a change means you accept the updated terms.',
        ],
      },
      {
        heading: 'Contact',
        paragraphs: [
          'Mojigana Studio, 552 Clark Rd, Ste 4101009, Coquitlam, BC, V3J 3X5, Canada. Email: contact@mojigana.com.',
        ],
      },
    ],
  },
};

export const SITE_INFO_ORDER = ['about', 'contact', 'privacy', 'terms'];
