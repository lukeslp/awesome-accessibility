# Awesome Accessibility [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

> Guides, tools and communities for making technology work for disabled people.

> "For most people, technology makes things easier. For people with disabilities, however, technology makes things possible."
>
> Mary Pat Radabaugh, IBM National Support Center for Persons with Disabilities, 1988

Browse by task or by access need. New entries describe what is free, who is eligible and any optional costs. Some older entries cover paid products for context.

Suggestions and corrections are welcome; see [Contributing](#contributing).

## Contents

- [Start here](#start-here)
- [Standards and guidelines](#standards-and-guidelines)
- [Laws and policy](#laws-and-policy)
  - [United States](#united-states)
  - [Europe](#europe)
  - [United Kingdom](#united-kingdom)
  - [Canada](#canada)
  - [International and other regions](#international-and-other-regions)
- [Accessibility programs](#accessibility-programs)
- [Inclusive design](#inclusive-design)
  - [Principles and toolkits](#principles-and-toolkits)
  - [Design tools](#design-tools)
  - [Color and contrast](#color-and-contrast)
- [Web development](#web-development)
  - [Guides and references](#guides-and-references)
  - [Component libraries and design systems](#component-libraries-and-design-systems)
  - [Developer libraries](#developer-libraries)
  - [User-facing widgets and overlays](#user-facing-widgets-and-overlays)
- [Mobile and native apps](#mobile-and-native-apps)
  - [Cross-platform](#cross-platform)
  - [iOS and Apple platforms](#ios-and-apple-platforms)
  - [Android](#android)
  - [Windows and Linux](#windows-and-linux)
- [Testing and auditing](#testing-and-auditing)
  - [Methods and guides](#methods-and-guides)
  - [Browser extensions and in-page checkers](#browser-extensions-and-in-page-checkers)
  - [Testing engines and CI](#testing-engines-and-ci)
  - [Linters and static analysis](#linters-and-static-analysis)
  - [Screen reader testing](#screen-reader-testing)
  - [Online checkers and scanners](#online-checkers-and-scanners)
- [Content and media](#content-and-media)
  - [Documents, PDF and e-books](#documents-pdf-and-e-books)
  - [PDF creation and testing](#pdf-creation-and-testing)
  - [EPUB and digital publishing](#epub-and-digital-publishing)
  - [Plain language and readability](#plain-language-and-readability)
  - [Captions, subtitles and audio description](#captions-subtitles-and-audio-description)
  - [Meetings and presentations](#meetings-and-presentations)
  - [Data visualization](#data-visualization)
  - [Math and STEM](#math-and-stem)
  - [Email](#email)
  - [Social media](#social-media)
- [AI and accessibility](#ai-and-accessibility)
  - [AI in assistive technology](#ai-in-assistive-technology)
  - [AI tools for builders](#ai-tools-for-builders)
  - [Research, data and critique](#research-data-and-critique)
- [Assistive technology](#assistive-technology)
  - [General](#general)
  - [Screen readers](#screen-readers)
  - [Text-to-speech engines](#text-to-speech-engines)
  - [Braille](#braille)
  - [Low vision and magnification](#low-vision-and-magnification)
  - [Color vision](#color-vision)
  - [Vision apps and wearables](#vision-apps-and-wearables)
  - [Reading and print access](#reading-and-print-access)
  - [Navigation and wayfinding](#navigation-and-wayfinding)
  - [Deaf and hard of hearing](#deaf-and-hard-of-hearing)
  - [Sign languages](#sign-languages)
  - [Motor and alternative input](#motor-and-alternative-input)
  - [Voice control and dictation](#voice-control-and-dictation)
  - [Speech and AAC](#speech-and-aac)
  - [AAC symbols and communication boards](#aac-symbols-and-communication-boards)
  - [Cognitive and learning](#cognitive-and-learning)
  - [Neurodiversity](#neurodiversity)
- [Gaming](#gaming)
- [Built environment and maps](#built-environment-and-maps)
- [Learning](#learning)
  - [Courses and training](#courses-and-training)
  - [Certification](#certification)
  - [Books](#books)
  - [Podcasts and video](#podcasts-and-video)
  - [Newsletters and blogs](#newsletters-and-blogs)
- [Community](#community)
  - [Disability organizations](#disability-organizations)
  - [Professional communities](#professional-communities)
  - [Events and conferences](#events-and-conferences)
- [Research and data](#research-and-data)
  - [Journals and proceedings](#journals-and-proceedings)
  - [Data and statistics](#data-and-statistics)

## Start here

New to accessibility? These cover the basics. For a first exercise, try completing a familiar task using only the keyboard. Check whether you can see where focus moves and reach every control.

- [W3C WAI resources](https://www.w3.org/WAI/resources/) - Index of the Web Accessibility Initiative's technical and educational resources, from introductions and tutorials to policy and planning guides.
- [How people with disabilities use the web](https://www.w3.org/WAI/people-use-web/tools-techniques/) - W3C overview of the tools and techniques people use to browse, from screen readers and magnifiers to voice control and reading aids.
- [The A11Y Project](https://www.a11yproject.com/) - Community-driven site with plain-language posts, a checklist and curated resources for making the web accessible.
- [WebAIM articles](https://webaim.org/articles/) - Long-running library of practical articles on web accessibility, from alt text and forms to screen reader testing.
- [MDN: Accessibility on the web](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility) - Free module in MDN's web development curriculum covering accessible HTML, CSS, JavaScript, WAI-ARIA and multimedia, with skill tests.

## Standards and guidelines

The technical standards most laws point to, and guides to reading them.

- [Accessibility Conformance Testing (ACT) Rules](https://www.w3.org/WAI/standards-guidelines/act/) - W3C format and community-written rules that describe how to test WCAG success criteria consistently, used by automated tools and manual methods alike.
- [Authoring Tool Accessibility Guidelines (ATAG) 2.0](https://www.w3.org/TR/ATAG20/) - W3C Recommendation for content management systems, editors and other authoring tools: they should be accessible to authors with disabilities and help everyone produce accessible content.
- [EN 301 549](https://www.etsi.org/deliver/etsi_en/301500_301599/301549/) - European standard for ICT accessibility, from ETSI's official directory of versions. V3.2.1 is the version cited for legal presumption of conformity; V4.1.1, published September 2026, moves to WCAG 2.2 and maps its clauses to the European Accessibility Act.
- [Essential components of web accessibility](https://www.w3.org/WAI/fundamentals/components/) - W3C explainer on how content, authoring tools, browsers and assistive technology work together, and which guidelines cover each.
- [How to Meet WCAG 2.2 (quick reference)](https://www.w3.org/WAI/WCAG22/quickref/) - Filterable W3C reference to every WCAG 2.2 success criterion, with techniques, failures and understanding documents.
- [Making Content Usable for People with Cognitive and Learning Disabilities](https://www.w3.org/TR/coga-usable/) - W3C Working Group Note from the Cognitive and Learning Disabilities Accessibility Task Force (COGA) with user needs, personas and design patterns for web content and applications. Its guidance goes beyond the WCAG requirements and is not needed for conformance.
- [RESNA assistive technology standards](https://www.resna.org/AT-Standards) - Standards from the Rehabilitation Engineering and Assistive Technology Society of North America for assistive products such as wheelchairs.
- [User Agent Accessibility Guidelines (UAAG) 2.0](https://www.w3.org/TR/UAAG20/) - W3C Working Group Note (2015) with guidance for browsers, media players and other user agents; it was not advanced to a Recommendation.
- [WAI-ARIA overview](https://www.w3.org/WAI/standards-guidelines/aria/) - W3C overview of Accessible Rich Internet Applications: the roles, states and properties that expose custom widgets to assistive technology. ARIA 1.2 is the current Recommendation.
- [WCAG 2 overview](https://www.w3.org/WAI/standards-guidelines/wcag/) - W3C introduction to the Web Content Accessibility Guidelines; WCAG 2.2 has 13 guidelines under four principles: perceivable, operable, understandable and robust.
- [WCAG 2.1](https://www.w3.org/TR/WCAG21/) - Previous W3C Recommendation, still the version many laws cite; WCAG 2.2 is backward compatible with it.
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) - The current W3C Recommendation, also published as ISO/IEC 40500:2025. It adds [nine success criteria](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/) to WCAG 2.1, including Focus Not Obscured, Target Size (Minimum) and Accessible Authentication, and removes 4.1.1 Parsing as obsolete.
- [WCAG 2.2 map](https://intopia.digital/articles/intopia-launches-wcag-2-2-map/) - Intopia's visual map of all WCAG 2.2 success criteria, organized by principle, guideline and level.
- [WCAG 3 introduction](https://www.w3.org/WAI/standards-guidelines/wcag/wcag3-intro/) - W3C introduction to the WCAG 3 Working Draft, most recently published in September 2026. It is years from completion; WCAG 2.2 remains the version to conform to.
- [WCAG in Plain English](https://aaardvarkaccessibility.com/wcag-plain-english/) - Plain-language explanation of each WCAG 2.0, 2.1 and 2.2 success criterion, tagged by conformance level, affected disability group and responsible role (code, content or design). Free to read; published by AAArdvark, a testing-tool vendor.

## Laws and policy

Official sources first. Laws change; check the date on anything you rely on.

### United States

- [21st Century Communications and Video Accessibility Act (CVAA)](https://www.fcc.gov/consumers/guides/21st-century-communications-and-video-accessibility-act-cvaa) - FCC guide to accessibility rules for advanced communications services and video programming, including captions, video description and accessible menus.
- [ADA National Network](https://adata.org/) - Ten regional centers that provide information, guidance and training on the Americans with Disabilities Act.
- [ADA Title II rule (Federal Register)](https://www.federalregister.gov/documents/2024/04/24/2024-07758/nondiscrimination-on-the-basis-of-disability-accessibility-of-web-information-and-services-of-state) - Full text of the 2024 rule adopting WCAG 2.1 Level AA for state and local government web content and mobile apps, including its exceptions.
- [ADA Title II small entity compliance guide](https://www.ada.gov/resources/small-entity-compliance-guide/) - Plain-language Department of Justice guide to who the Title II web rule covers, what it requires and how its exceptions work.
- [ADA Title II web and mobile rule](https://www.ada.gov/resources/2024-03-08-web-rule/) - Department of Justice fact sheet on the 2024 rule requiring state and local government websites and mobile apps to meet WCAG 2.1 Level AA. An [April 2026 interim final rule](https://www.federalregister.gov/documents/2026/04/20/2026-07663/extension-of-compliance-dates-for-nondiscrimination-on-the-basis-of-disability-accessibility-of-web) moved the compliance dates to 26 April 2027 (populations of 50,000 or more) and 26 April 2028 (smaller governments and special districts); the WCAG 2.1 Level AA requirement is unchanged.
- [ADA Title II web rule: first steps](https://www.ada.gov/resources/web-rule-first-steps/) - Department of Justice list of first steps for state and local governments working toward the web and mobile app requirements.
- [ADA Title III News & Insights](https://www.adatitleiii.com/) - Seyfarth Shaw blog tracking ADA Title III lawsuits, court decisions and Department of Justice actions, including yearly website accessibility lawsuit counts.
- [ADA.gov guidance on web accessibility](https://www.ada.gov/resources/web-guidance/) - Department of Justice guidance on web accessibility for state and local governments and businesses under the Americans with Disabilities Act.
- [National Federation of the Blind v. Department of Justice](https://clearinghouse.net/case/48281/) - Civil Rights Litigation Clearinghouse record of the May 2026 lawsuit challenging the DOJ and HHS deadline extensions; useful for following whether the new dates hold.
- [Revised Section 508 Standards](https://www.access-board.gov/ict/) - U.S. Access Board standards for information and communication technology that federal agencies buy, build or use; they incorporate WCAG 2.0 Level AA.
- [Section 504 compliance date extension (HHS)](https://www.federalregister.gov/documents/2026/05/11/2026-09266/extension-of-compliance-dates-for-nondiscrimination-on-the-basis-of-disability-accessibility-of-web) - May 2026 interim final rule moving web and mobile deadlines for recipients of HHS funding to 11 May 2027 (15 or more employees) and 10 May 2028 (fewer than 15).
- [Section508.gov](https://www.section508.gov/) - GSA's hub for federal IT accessibility: policy, procurement, testing methods and training, with a [summary of the laws and policies](https://www.section508.gov/manage/laws-and-policies/).

### Europe

- [AccessibleEU](https://accessible-eu-centre.ec.europa.eu/index_en) - The European Commission's accessibility resource centre, with guidance, training and a knowledge base on EU accessibility law.
- [Directive (EU) 2019/882](https://publications.europa.eu/resource/cellar/6eb3ceb5-8905-11e9-9369-01aa75ed71a1.0006.03/DOC_1) - Official English text of the European Accessibility Act, including its annexes, in plain HTML from the EU Publications Office.
- [EAA National Transposition by Member State](https://yakupefecaliskann.github.io/annex-site/eaa/transposition/) - The national instrument transposing the European Accessibility Act in each of the 27 EU member states, each row read from the official EUR-Lex transposition record. A business is judged against the national law rather than the directive itself.
- [European Accessibility Act](https://commission.europa.eu/strategy-and-policy/policies/justice-and-fundamental-rights/disability/european-accessibility-act-eaa_en) - European Commission overview of the directive that has applied since 28 June 2025 to products and services such as computers, phones, e-commerce, banking and e-books.
- [Web Accessibility Directive](https://digital-strategy.ec.europa.eu/en/policies/web-accessibility) - European Commission page on the directive requiring public sector websites and apps to be accessible, with its monitoring methodology and model accessibility statement.

### United Kingdom

- [Public Sector Bodies Accessibility Regulations 2018](https://www.legislation.gov.uk/uksi/2018/952/contents/made) - Text of the UK regulations requiring public sector websites and apps to meet accessibility standards and publish an accessibility statement.
- [Understanding accessibility requirements for public sector bodies](https://www.gov.uk/guidance/accessibility-requirements-for-public-sector-websites-and-apps) - UK government guidance on the Public Sector Bodies Accessibility Regulations 2018: what must be fixed, exemptions, accessibility statements and monitoring.

### Canada

- [Accessibility Standards Canada](https://accessible.canada.ca/) - Federal agency that develops accessibility standards under the Accessible Canada Act, including Canada's adoption of EN 301 549 for ICT.
- [Accessible Canada Act](https://www.canada.ca/en/employment-social-development/programs/accessible-canada.html) - Canadian federal law working toward a barrier-free Canada by 2040, with accessibility plans required for federally regulated organizations.
- [Direction on ICT accessibility](https://www.canada.ca/en/government/system/digital-government/policies-standards/policy-service-digital-announcements/direction-information-communication-technologies-accessibility-towards-regulatory-implementation.html) - Government of Canada guidance for federal departments on maintaining accessible websites and mobile apps during the transition to the amended Accessible Canada Regulations.
- [Integrated Accessibility Standards (O. Reg. 191/11)](https://www.ontario.ca/laws/regulation/110191) - AODA regulation with Ontario's information and communications standard, including the exact website requirements and exceptions.
- [Ontario: how to make websites accessible](https://www.ontario.ca/page/how-make-websites-accessible) - Ontario government guidance on website requirements under the Accessibility for Ontarians with Disabilities Act (AODA).
- [WebAIM: web accessibility laws in Canada](https://webaim.org/articles/laws/canada/) - Summary of federal and provincial accessibility laws that apply to websites in Canada.

### International and other regions

- [Disability Discrimination Act 1992 (Australia)](https://www.legislation.gov.au/C2004A04426/latest/text) - Australian federal law prohibiting disability discrimination, including in goods, services and online information.
- [@holmdigital/standards](https://www.npmjs.com/package/@holmdigital/standards) - Machine-readable regulatory database mapping WCAG to EN 301 549 and national law across 17 jurisdictions, with typed exports and enforcement-body lookups. Open source (MIT).
- [Lei Brasileira de Inclusão (Brazil)](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm) - Brazil's Inclusion of Persons with Disabilities law; Article 63 requires accessible websites for companies based in Brazil and for government bodies. In Portuguese.
- [UN Convention on the Rights of Persons with Disabilities](https://social.desa.un.org/issues/disability/crpd/convention-on-the-rights-of-persons-with-disabilities-crpd) - International human rights treaty whose Article 9 commits states to accessibility, including of information and communications technology.
- [W3C web accessibility laws and policies](https://www.w3.org/WAI/policies/) - Directory of accessibility laws and policies by country, maintained by the W3C Web Accessibility Initiative.
- [WAIC](https://waic.jp/) - Japan's Web Accessibility Infrastructure Committee, which maintains guidance, translations and test resources for JIS X 8341-3, Japan's web accessibility standard.

## Accessibility programs

Planning, maturity models, procurement and accessibility statements for organizations.

- [AbilityNet beginner's guide to digital accessibility](https://abilitynet.org.uk/resources/digital-accessibility/beginners-guide-digital-accessibility) - UK charity's overview of digital accessibility for organizations, covering audits, testing, training and policy.
- [Access Declared](https://www.accessdeclared.com/) - Free, no-account checklist for event organizers, speakers and employers to publish which access provisions an event or interview offers, and which it does not.
- [Accesserty Signal](https://accesserty.com/en/signal/) - Chrome and Firefox extension that shows published accessibility certifications and statements for sites in Google and Bing results, and lets people report barriers they encounter.
- [Accessibility statement generator (A11y Kit)](https://accessibilite.jalonel.com/en/) - Free, in-browser generator for accessibility statements following the European Accessibility Act Annex V structure, with French (RGAA) and German (BFSG) versions; exports HTML, Markdown and Word and sends no data. It formats your answers and does not test the site.
- [Barrierefreiheitserklärung generator (Klar Barrierefrei)](https://klar-barrierefrei.de/de/barrierefreiheitserklaerung-generator) - Free generator, in German, of the accessibility statement for services covered by the German BFSG, with sections following Annex 3 of the law; outputs an HTML snippet and plain text. No sign-up; answers are sent to its server to build the text, and the site says they are not stored. It formats your answers and does not test the site; the snippet ends with a removable credit link.
- [Claren accessibility statement generator](https://claren.fr/outils/generateur-declaration-accessibilite/) - Free generator, in French, of the accessibility statement required by French law on the official RGAA template, with the compliance status computed from audit results. No sign-up; nothing is sent to a server.
- [Generate an accessibility statement](https://www.w3.org/WAI/planning/statements/generator/) - W3C tool that builds an accessibility statement from a guided form, with guidance on what a statement should cover.
- [ISO/IEC 30071-1](https://www.iso.org/standard/70913.html) - International code of practice for building accessibility into an organization's policies and ICT development; it superseded BS 8878 and was confirmed by ISO in 2024.
- [Microsoft Accessibility Evolution Model](https://blogs.microsoft.com/accessibility/accessibility-evolution-model/) - Microsoft's model for describing how mature an organization's accessibility practice is, and what the next stage looks like.
- [Planning and managing web accessibility](https://www.w3.org/WAI/planning/) - W3C guidance on starting, planning, implementing and sustaining an organizational accessibility program.
- [Sample accessibility statement (GOV.UK)](https://www.gov.uk/government/publications/sample-accessibility-statement) - UK government template for a public sector accessibility statement, with guidance on each section; a useful model in any sector.
- [Voluntary Product Accessibility Template (VPAT)](https://www.itic.org/voluntary-product-accessibility-template-vpat/) - ITI's template for Accessibility Conformance Reports, with editions for Section 508, EN 301 549, WCAG and an international edition combining them.
- [VPAT 2.5 & WCAG 2.1 AA checklist kit](https://github.com/ww1049282751/vpat-2-5-wcag-checklist-kit) - Open-source (MIT) templates in JSON, CSV and Markdown covering all 50 WCAG 2.1 Level A and AA criteria, with a zero-dependency Node.js validator that rejects automated `Supports` claims where manual testing is required. Does not scan pages; formats and validates human-reviewed audit data for Accessibility Conformance Reports.
- [W3C Accessibility Maturity Model](https://www.w3.org/TR/maturity-model/) - W3C Group Note (November 2025) for assessing and improving the maturity of an organization's accessibility program.

## Inclusive design

### Principles and toolkits

- [Adobe Spectrum: inclusive design](https://spectrum.adobe.com/page/inclusive-design/) - How Adobe's Spectrum design system approaches inclusive design.
- [Cards for Humanity](https://cardsforhumanity.frog.co/) - Card deck that deals a person and a trait, to test a product, service or concept from a different perspective.
- [Centre for Inclusive Design](https://centreforinclusivedesign.org.au/) - Australian organization that helps teams build inclusive design processes, with research and training.
- [Co-design kit](https://community-led.design/) - Open-source toolkit for community-led co-design.
- [Designing for accessibility posters](https://accessibility.blog.gov.uk/2016/09/02/dos-and-donts-on-designing-for-accessibility/) - UK Home Office do and don't posters for designing for autistic users, screen reader users, low vision, motor disabilities, deaf and hard of hearing users and dyslexia; openly licensed and widely translated.
- [IBM Equal Access Toolkit](https://www.ibm.com/able/toolkit/) - IBM's step-by-step accessibility guidance for planning, design, development and verification, organized by role.
- [Inclusive Design Guide](https://guide.inclusivedesign.ca/) - IDRC's guide to inclusive design insights and practices that apply across design fields.
- [Inclusive Design Principles](https://inclusivedesignprinciples.info/) - Seven principles by Henny Swan, Ian Pouncey, Heydon Pickering and Léonie Watson, with examples of customizable captions, screen reader notifications and keyboard focus order.
- [Inclusive Design Research Centre](https://idrc.ocadu.ca/) - International community of designers, developers, researchers and educators at OCAD University working to make emerging technology and practices inclusive.
- [Inclusive Design Toolkit](https://www.inclusivedesigntoolkit.com/case_studies/case_studies.html) - University of Cambridge toolkit and case studies showing how inclusive design leads to better products.
- [Institute for Human Centered Design](https://humancentereddesign.org/) - Nonprofit offering resources, consulting and training on universal design for people of all abilities and backgrounds.
- [Microsoft Inclusive Design](https://inclusive.microsoft.design/) - Microsoft's inclusive design toolkits, activities and case studies, including the persona spectrum.
- [Nielsen Norman Group: inclusive design](https://www.nngroup.com/articles/inclusive-design/) - Article on inclusive design methods for products that work for people of all abilities and backgrounds.
- [OHRC: inclusive design and the duty to accommodate](https://www.ohrc.on.ca/en/inclusive-design-and-duty-accommodate-fact-sheet) - Ontario Human Rights Commission fact sheet on how inclusive design relates to the legal duty to accommodate.
- [Universal Design: Process, Principles, and Applications](https://doit.uw.edu/universal-design) - University of Washington DO-IT guide to universal design principles and how they apply to education, technology and physical spaces.

### Design tools

- [GitHub Annotation Toolkit](https://github.com/github/annotation-toolkit) - Free guides and Figma components for documenting focus order, headings and feedback in web and mobile designs (CC BY 4.0). Using the components requires a Figma account, and sharing libraries may require a paid plan.
- [Stark](https://www.getstark.co/) - Accessibility plugin suite for Figma and other design tools, with contrast checking, vision simulation, focus order and alt text annotations. Free and paid tiers.

### Color and contrast

- [Accessible Colors](https://accessible-colors.com) - Finds the closest accessible color combination when a pair fails WCAG contrast.
- [Accessible Palette](https://accessiblepalette.com/) - Tool for creating color systems with consistent lightness and predictable contrast between shades.
- [Color Vision Labs Simulator & Filter](https://colorvisionlabs.com/color-blind-filter) - Free browser-based color blindness simulator (protan, deutan, tritan, with adjustable severity including partial forms) for live camera or photos, plus a daltonization assist mode. Runs entirely client-side, no signup.
- [Coloring for Colorblindness](https://davidmathlogic.com/colorblind/) - David Nichols' interactive tool for checking how a palette looks to people with color vision deficiencies.
- [Colour Contrast Analyser](https://vispero.com/colour-contrast-analyser/) - Free desktop app from Vispero for checking color contrast against WCAG, with an eyedropper for any pixel on screen.
- [Colour contrast grid](https://maniruzzamanjubayer.com/tools/color-contrast-grid) - Free browser tool that scores every text and background pair in a palette against WCAG 2.2 contrast thresholds, previews each pair in real UI and suggests the nearest passing colour. Runs client-side with no account.
- [DESIGN.md & WCAG 2.2 Focus Builder](https://sheydin.com/tools/design-md) - Free browser tool that checks text contrast, control borders, focus rings on two backgrounds and target size against WCAG 2.2 AA criteria. It reports focus ring geometry separately under Focus Appearance (2.4.13, AAA) and exports design tokens without an account.
- [Huetone](https://huetone.ardov.me/) - Tool for building accessible color palettes in the LCH color space, with contrast checks across the palette. Open source.
- [Leonardo](https://github.com/adobe/leonardo) - Adobe's web app and JavaScript library for generating color palettes and themes from target contrast ratios. Open source (Apache-2.0).
- [NoCoffee Vision Simulator](https://addons.mozilla.org/addon/nocoffee/) - Firefox extension that approximates low vision, color vision deficiency, cataracts and other impairments on web pages, for design review rather than clinical accuracy. Open source (MIT).
- [Ohio State University color guidelines](https://ets.osu.edu/digital-accessibility/color-guidelines-digital-accessibility) - Guidelines for using color accessibly in digital materials.
- [Relative Luminous Color Wheel](https://relative-luminous-color-wheel.vercel.app/) - Free browser color picker for exploring hues at approximately fixed luminance, with WCAG 2 contrast and APCA locks, transparency handling, color vision simulations and CSS/design-token exports. Open source (MIT), with no account required; check exported colors against their intended backgrounds.
- [Sim Daltonism](https://michelf.ca/projects/sim-daltonism/) - Color blindness simulator for macOS and iOS that filters the screen or camera view in real time.
- [SplitHue](https://splithue.com/) - Free browser tool that simulates color vision deficiencies using the Machado and Brettel models. Compare images side by side, check the first 20 pages of a PDF and try alternative palette colors locally without an account.
- [Sunasty Color Contrast Checker](https://sunasty.com/contrast-checker/) - Free client-side WCAG 2.1 (AA, AAA, and 1.4.11 UI) and APCA Lc contrast checker accepting HEX, RGB, HSL, and OKLCH inputs, with floored two-decimal ratios, one-click foreground or background lightness auto-fix for AA/AAA, and CSV or spreadsheet formula export; its sRGB/OKLCH/WCAG math is open source in [color-math](https://github.com/sunasty-labs/color-math) (MIT).
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/) - Checks foreground and background color contrast against WCAG AA and AAA.

## Web development

### Guides and references

- [A11y Style Guide](https://a11y-style-guide.com/style-guide/) - Accessible patterns with code and examples for common page elements.
- [Accessibility Developer Guide](https://www.accessibility-developer-guide.com/) - Practical guide for developers, with patterns, examples and screen reader testing advice.
- [Accessible SVG icons](https://iconvectors.io/tutorials/accessible-svg-icons-aria-roles-labels.html) - Practical guide to making SVG icons accessible with roles, labels and decorative-icon patterns.
- [Accessible Technology at the UW](https://www.washington.edu/accessibility/) - University of Washington guides to creating accessible websites, documents, videos and IT.
- [ARIA Authoring Practices Guide (APG)](https://www.w3.org/WAI/ARIA/apg/) - W3C guide to building accessible widgets with WAI-ARIA, with design patterns, keyboard interaction and working examples.
- [Designing for motion sensitivity](https://source.opennews.org/articles/motion-sick/) - Article on designing animation that does not trigger vestibular disorders, with reduced-motion techniques.
- [Digital.gov accessibility](https://digital.gov/topics/accessibility/) - Resources and guidance that help U.S. government agencies build accessible digital services.
- [Drupal accessibility](https://www.drupal.org/about/features/accessibility) - Drupal's accessibility features, standards commitment and contributed modules for auditing content.
- [Email typos and “did you mean” suggestions](https://email-validation.org/guides/email-typos/) - Practical guidance for accessible email-form typo hints: announce suggestions politely, offer rather than silently replace input, and discard stale validation responses. Free to read; optional provider API examples need a key.
- [Inclusive Components](https://inclusive-components.design/) - Heydon Pickering's articles on building common interface components accessibly, from toggles to tabbed interfaces.
- [MDN: understanding WCAG](https://developer.mozilla.org/en-US/docs/Web/Accessibility/Guides/Understanding_WCAG) - Mozilla's guide to WCAG for developers, organized by principle.
- [MDN: web accessibility for seizures and physical reactions](https://developer.mozilla.org/en-US/docs/Web/Accessibility/Guides/Seizure_disorders) - Mozilla's guide to flashing, flicker and motion that can trigger seizures or vestibular reactions, with the thresholds and ways to avoid them.
- [prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion) - MDN reference for the CSS media query that detects a user's request for less motion, important for vestibular disorders and some forms of epilepsy.
- [Section508.gov guide to accessible web design and development](https://www.section508.gov/develop/guide-accessible-web-design-development/) - U.S. government guide to building accessible websites, mapped to WCAG requirements.
- [W3C: forms tutorial](https://www.w3.org/WAI/tutorials/forms/) - Free examples of how to label and group fields, explain errors and divide long forms into steps.
- [W3C: images tutorial](https://www.w3.org/WAI/tutorials/images/) - W3C tutorial on writing text alternatives for informative, decorative, functional and complex images, with a decision tree.
- [W3C: tables tutorial](https://www.w3.org/WAI/tutorials/tables/) - Free HTML examples showing how to connect data cells to the right headers, including tables with irregular or multi-level headers.
- [W3C: understanding accessible authentication](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html) - W3C explanation of WCAG 2.2 success criterion 3.3.8, covering password managers, paste, and sign-in steps that do not rely on memory or puzzles.

### Component libraries and design systems

- [a11y-dialog](https://a11y-dialog.netlify.app) - Lightweight script for accessible modal and non-modal dialogs with focus management and Escape to close. Open source (MIT).
- [Accesserty UI Kit](https://accesserty.com/en/uikit/) - HTML-first accessible Web Components with built-in keyboard behavior and state management, usable with any framework or with plain HTML. Open source (MIT).
- [accessible-autocomplete](https://github.com/alphagov/accessible-autocomplete) - Autocomplete widget from the GOV.UK Design System team, tested with a range of screen readers and browsers; the team gives it minimal maintenance. Open source (MIT).
- [Ariakit](https://ariakit.com/) - Toolkit for building accessible web apps with React, providing low-level primitives with full WAI-ARIA support. Open source (MIT).
- [Ark UI](https://ark-ui.com) - Headless, accessible components for React, Vue, Solid and Svelte, built on Zag.js state machines from the Chakra UI team. Open source (MIT).
- [Base UI](https://base-ui.com) - Headless React components from the MUI team, with focus management and ARIA handled for you. Open source (MIT).
- [Bits UI](https://bits-ui.com) - Headless, accessible component primitives for Svelte 5. Open source (MIT).
- [Carbon: accessibility](https://www.carbondesignsystem.com/building-blocks/foundations/accessibility/overview) - IBM Carbon's accessibility guidelines, with per-component notes on keyboard and screen reader behavior.
- [Cauldron](https://cauldron.dequelabs.com/) - Deque's design system, with React components and CSS built and documented with accessibility as the primary requirement. Open source (MPL-2.0).
- [Chakra UI](https://chakra-ui.com/) - React component library with WAI-ARIA support built into its components. Open source (MIT).
- [Friendly Arcade UI](https://sivochka.com/friendly-arcade/?lang=en) - Dependency-free CSS design system for children's educational apps, with visible focus outlines, reduced-motion support, 44px controls on touch screens and automated contrast tests for its documented color pairs (AA or better). It is CSS only, so keyboard and screen reader behavior depends on your markup. Open source (MIT).
- [Glowyx UI](https://glowyx-ui.com/docs/accessibility/) - React components and charts, many of them built on Base UI, checked with axe and keyboard tests; the page lists what is tested, what isn't (screen readers, for one) and the known gaps. Open source (MIT).
- [GOV.UK Frontend](https://frontend.design-system.service.gov.uk/) - Code for the GOV.UK Design System, whose components are researched with users and tested with assistive technologies; its [accessibility page](https://design-system.service.gov.uk/accessibility/) records how each component is tested and its known issues. Open source (MIT).
- [Headless UI](https://headlessui.com/) - Unstyled, accessible UI components for React and Vue from Tailwind Labs. Open source (MIT).
- [@holmdigital/components](https://www.npmjs.com/package/@holmdigital/components) - Accessible React components including a regulation-ready `AccessibilityStatement` generator with legal templates in 12 locales (en, sv, no, fi, da, nl, de, fr, es, it, pt, pl, plus aliases). Open source (MIT).
- [Kobalte](https://github.com/kobaltedev/kobalte) - Unstyled components and primitives for building accessible SolidJS apps and design systems. Open source (MIT).
- [Lion](https://lion.js.org) - ING's white-label, framework-agnostic Web Components with accessibility built in, meant to be extended into your own design system. Open source (MIT).
- [NHS.UK frontend](https://nhsuk.github.io/nhsuk-frontend/) - Components and styles for NHS websites, adapted from GOV.UK Frontend. Open source (MIT).
- [Radix UI](https://www.radix-ui.com/) - Unstyled, accessible component primitives for React. Open source (MIT).
- [React Aria](https://react-aria.adobe.com/) - Unstyled, accessible React components and hooks from Adobe, with keyboard, screen reader, touch and internationalization support. Open source (Apache-2.0).
- [Reka UI](https://reka-ui.com) - Unstyled, accessible component primitives for Vue, a port of Radix Primitives formerly called Radix Vue. Open source (MIT).
- [Spectrum Web Components](https://opensource.adobe.com/spectrum-web-components/) - Adobe's Spectrum design system as framework-agnostic Web Components, with documented accessibility requirements for each component. Open source (Apache-2.0).
- [U.S. Web Design System accessibility](https://designsystem.digital.gov/documentation/accessibility/) - USWDS accessibility guidance, with tested components and patterns for government websites.

### Developer libraries

- [accessibility-devkit](https://github.com/actually-useful-ai/accessibility-devkit) - Framework-agnostic TypeScript packages mapped to WCAG success criteria: focus traps, dialogs, menus, tabs and other accessible components, plus helpers for text spacing and reflow review, target size, timeouts, accessible authentication, captions, flash and motion. Includes a dependency-free static HTML scanner for Node and Python that keeps automated findings apart from manual checks. Open source (MIT).
- [aria-query](https://github.com/A11yance/aria-query) - Programmatic access to the WAI-ARIA roles model, used by eslint-plugin-jsx-a11y and Testing Library. Open source (Apache-2.0).
- [Color.js](https://colorjs.io) - Color library from CSS Working Group members that computes WCAG 2 contrast and other color metrics; its APCA support is experimental and not a WCAG 2 requirement. Open source (MIT).
- [dom-accessibility-api](https://github.com/eps1lon/dom-accessibility-api) - JavaScript implementation of the W3C accessible name and description computation, used by Testing Library to resolve accessible names. Open source (MIT).
- [focus-trap](https://github.com/focus-trap/focus-trap) - A library for trapping focus within a DOM node. Open source (MIT).
- [@fontsource/opendyslexic](https://www.npmjs.com/package/@fontsource/opendyslexic) - Self-hosted OpenDyslexic font package for npm-based projects. Open source (OFL-1.1).

### User-facing widgets and overlays

Toolbars that let visitors change text size, contrast and similar settings. They do not fix underlying accessibility problems; see the note below.

- [accessibility](https://www.npmjs.com/package/accessibility) - npm package that adds a toolbar for text resizing, contrast and link highlighting. Open source (MIT).
- [NCSU Readability Widget](https://github.com/NCSU-Libraries-UX/readability-widget) - Vanilla JavaScript widget focused on balancing competing reading and display needs.
- [Overlay Fact Sheet](https://overlayfactsheet.com/en/) - Statement signed by accessibility practitioners and disabled users on what overlays can and cannot do, with the evidence behind it.
- [Sienna Accessibility Widget](https://github.com/bennyluk/Sienna-Accessibility-Widget) - Free, lightweight accessibility widget.

> **Note on overlays**: Accessibility overlays and all-in-one widgets are widely criticized by disabled people and accessibility practitioners. They cannot repair inaccessible code, can interfere with people's own assistive technology, and do not by themselves make a site conform to WCAG or the law. In April 2025 the U.S. Federal Trade Commission [approved a final order requiring accessiBe to pay $1 million](https://www.ftc.gov/news-events/news/press-releases/2025/04/ftc-approves-final-order-requiring-accessibe-pay-1-million) and stop claiming, without evidence, that its overlay makes websites WCAG-compliant. The [Overlay Fact Sheet](https://overlayfactsheet.com/) explains the practitioner consensus. Fix issues at the source, with automated testing, accessible components and manual review.

## Mobile and native apps

Screen readers built into phones, such as VoiceOver and TalkBack, are listed under Assistive technology.

### Cross-platform

- [.NET MAUI accessibility](https://learn.microsoft.com/en-us/dotnet/maui/fundamentals/accessibility) - Microsoft's guide to semantic properties, screen reader announcements and automation properties in .NET MAUI apps.
- [AccessKit](https://github.com/AccessKit/accesskit) - Accessibility infrastructure for UI toolkits that draw their own controls, exposing an accessibility tree to platform assistive technology APIs on Windows, macOS, Linux, Android and iOS. Includes Rust, C and Python interfaces. Open source (MIT or Apache-2.0).
- [Appt](https://appt.org/en) - Open knowledge base for mobile app accessibility, with code samples for Android, iOS, Flutter, React Native, .NET MAUI and more.
- [BBC Mobile Accessibility Guidelines](https://www.bbc.co.uk/accessibility/forproducts/guides/mobile/) - BBC's guidelines for accessible mobile web and native apps, with techniques for iOS, Android and HTML.
- [eslint-plugin-react-native-a11y](https://github.com/FormidableLabs/eslint-plugin-react-native-a11y) - ESLint rules for React Native accessibility props, roles and states. Open source (MIT).
- [Flutter accessibility](https://docs.flutter.dev/ui/accessibility) - Official Flutter guide to semantics, screen reader support, large fonts and contrast, including accessibility guideline matchers for widget tests.
- [Mobile app accessibility checklist](https://shahidhussain.dev/blog/mobile-app-accessibility-checklist/) - Free checklist for testing screen reader support, text size, contrast, touch targets, motion and forms in iPhone, Android and Flutter apps. Includes VoiceOver and TalkBack steps and WCAG 2.2 references, with no sign-in required.
- [Qt accessibility](https://doc.qt.io/qt-6/accessible.html) - Free official guide to accessible Qt applications, covering keyboard interaction, scalable interfaces, system colors and exposing standard and custom controls to platform accessibility APIs.
- [React Native accessibility](https://reactnative.dev/docs/accessibility) - Official guide to React Native's accessibility props, roles, actions and screen reader APIs on iOS and Android.
- [React Native Testing Library](https://oss.callstack.com/react-native-testing-library/) - Component testing for React Native with role and accessible-name queries, encouraging tests that interact the way assistive technology users do. Open source (MIT).

### iOS and Apple platforms

- [Accessibility Inspector](https://developer.apple.com/documentation/accessibility/accessibility-inspector) - Tool bundled with Xcode for inspecting the accessibility properties of iOS and macOS apps, running audits and simulating VoiceOver navigation.
- [Accessibility Nutrition Labels](https://developer.apple.com/help/app-store-connect/manage-app-accessibility/overview-of-accessibility-nutrition-labels) - App Store Connect guide to declaring which accessibility features an app supports, shown on its App Store page.
- [AccessibilitySnapshot](https://github.com/cashapp/AccessibilitySnapshot) - Regression testing library for iOS that records accessibility elements, descriptions and activation points alongside interface screenshots. Complements testing with VoiceOver; snapshot coverage differs between UIKit and SwiftUI. Open source (Apache-2.0).
- [Apple Developer: accessibility](https://developer.apple.com/documentation/accessibility) - Apple's hub for accessibility APIs, documentation and WWDC sessions for UIKit, SwiftUI and AppKit.
- [Apple Human Interface Guidelines: accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility) - Apple's design guidance for VoiceOver, Dynamic Type, contrast, motion and other accessibility features across its platforms.
- [Perform accessibility audits for your app](https://developer.apple.com/videos/play/wwdc2023/10035/) - WWDC session on performAccessibilityAudit(), which runs automated accessibility audits inside XCTest UI tests.

### Android

- [Accessibility in Jetpack Compose (codelab)](https://developer.android.com/codelabs/jetpack-compose-accessibility) - Hands-on codelab: fix touch targets, content descriptions and click labels in a sample app, then test with TalkBack.
- [Accessibility Scanner](https://play.google.com/store/apps/details?id=com.google.android.apps.accessibility.auditor) - Google's free Android app that scans any app on screen and suggests fixes for small touch targets, low contrast and missing labels.
- [Accessibility Test Framework for Android](https://github.com/google/Accessibility-Test-Framework-for-Android) - Google's library of automated accessibility checks behind Accessibility Scanner, Espresso checks and the Play pre-launch report. Open source (Apache-2.0).
- [Android: build accessible apps](https://developer.android.com/guide/topics/ui/accessibility) - Google's developer hub for Android accessibility, covering principles, Views and Compose APIs, and testing.
- [Android: test your app's accessibility](https://developer.android.com/guide/topics/ui/accessibility/testing) - Official guide to manual testing with TalkBack, Switch Access and Voice Access, and automated testing with Accessibility Scanner, Espresso and Compose.
- [Espresso accessibility checks](https://developer.android.com/training/testing/espresso/accessibility-checking) - Runs Accessibility Test Framework checks on every Espresso view action, with matchers for suppressing known issues.
- [Jetpack Compose accessibility](https://developer.android.com/develop/ui/compose/accessibility) - Guides to semantics, traversal order and testing in Compose; since Compose 1.8, UI tests can enable accessibility checks that fail on missing labels, low contrast and small touch targets.
- [Oh My Android](https://github.com/ateymoori/oh-my-android) - Free, open-source macOS app for accessibility testing of Android apps in the emulator or on a device over adb. Toggles TalkBack, font scale, bold text and RTL/pseudo-locales, and runs an audit that numbers each TalkBack stop in focus order and flags unlabeled controls and small touch targets.
- [TapLint](https://github.com/Piedmont-Ridge-Labs/TapLint) - Command-line tool and GitHub Action that performs bounded crawls of Android APKs on an API 34/35 emulator using Google's Accessibility Test Framework at 1.0x and 2.0x font scale, outputting HTML reports, SARIF, and annotated screenshots. Default-on anonymous telemetry sends command, version, OS, CI flag, and status (opt out with `--no-telemetry`, `DO_NOT_TRACK=1`, or `TAPLINT_NO_TELEMETRY=1`). Automated checks cover machine-testable issues only and do not replace manual TalkBack testing. Open source (Apache-2.0).

### Windows and Linux

- [GTK accessibility](https://docs.gtk.org/gtk4/section-accessibility.html) - Free official GTK 4 guide to accessible roles, properties, states and relations, with guidance for standard controls and custom widgets.
- [KDE Accessibility Inspector](https://apps.kde.org/accessibilityinspector/) - Linux desktop tool for examining application accessibility trees, properties and events exposed through AT-SPI. Open source (LGPL-2.0-or-later).
- [Windows app accessibility](https://learn.microsoft.com/en-us/windows/apps/design/accessibility/accessibility-overview) - Free Microsoft guide to keyboard access, UI Automation, screen reader information, scalable text, contrast themes and accessible custom controls in native Windows apps.

## Testing and auditing

Automated checks cover only part of accessibility. Combine them with keyboard testing, screen reader testing and testing with disabled people; passing a scanner does not establish WCAG conformance.

### Methods and guides

- [A11Y Project checklist](https://www.a11yproject.com/checklist/) - Checklist based on WCAG for developers and designers reviewing their work.
- [Accessibility audit report template](https://webaccessibilityfix.org/guides/accessibility-audit-report-template) - Free CSV template and fictional example for logging accessibility issues, WCAG references, evidence, fixes and retest results. Both are available without signing in, and a full evaluation still needs a record of scope and test methods.
- [Accessible Checkout: keyboard checkout test](https://accessiblecheckout.co.uk/guides/keyboard-checkout-test/) - A step-by-step keyboard test for online shops, from product page to checkout, with the WCAG rule for each step. Free to read without signing in, from a company that sells accessibility audits.
- [DigitalA11Y: open-source accessibility tools](https://www.digitala11y.com/open-source-accessibility-tools/) - Roundup of open-source accessibility testing tools, each with a short description and repository link, from DigitalA11Y, an accessibility services company.
- [GOV.UK: testing for accessibility](https://www.gov.uk/service-manual/helping-people-to-use-your-service/testing-for-accessibility) - UK government service manual guidance on planning accessibility testing, with automated tools, manual checks and user research.
- [W3C Web Accessibility Evaluation Tools List](https://www.w3.org/WAI/test-evaluate/tools/list/) - Filterable list of software and online services that help check whether web content is accessible.
- [W3C: evaluating web accessibility](https://www.w3.org/WAI/test-evaluate/) - W3C overview of evaluation approaches, from quick easy checks to full conformance evaluation.
- [W3C: involving users in accessibility evaluation](https://www.w3.org/WAI/test-evaluate/involving-users/) - Free guide to recruiting disabled participants, planning tasks and combining feedback with the results of standards checks.
- [WCAG-EM](https://www.w3.org/WAI/test-evaluate/conformance/wcag-em/) - W3C Website Accessibility Conformance Evaluation Methodology, for scoping, sampling and evaluating a whole website against WCAG.
- [WCAG-EM Report Tool](https://www.w3.org/WAI/eval/report-tool/) - W3C tool that walks evaluators through WCAG-EM and generates a structured conformance report.
- [WebAIM: keyboard accessibility](https://webaim.org/techniques/keyboard/) - Free reference for testing focus order, visible focus and the keys that operate common controls.
- [WebAIM: web accessibility evaluation tools](https://webaim.org/articles/tools/) - Guide to what automated and manual evaluation tools can and cannot tell you.

### Browser extensions and in-page checkers

- [Accesserty DevCheck](https://accesserty.com/en/devcheck/) - Browser extension for Chrome, Edge and Firefox that runs axe-core scans locally and adds a focus-path view, a 400% reflow check, vision and motor simulations, and structure checks for local PDFs. Free with no paid plan and closed source; an optional check sends sampled page content to Google Gemini.
- [Accessibility bookmarklets](https://pauljadam.com/bookmarklets/) - Paul J. Adam's bookmarklets that reveal headings, landmarks, ARIA, alt text and focus order on any page, including in mobile browsers.
- [Accessibility Insights](https://accessibilityinsights.io/) - Microsoft's free tools for web and Windows apps, with automated checks, a tab-stop visualizer and guided manual assessments for WCAG. Open source (MIT).
- [ANDI](https://www.ssa.gov/accessibility/andi/help/install.html) - Free U.S. Social Security Administration bookmarklet for inspecting programmatic accessible names, descriptions and accessibility issues; used in Trusted Tester, with a [Section508.gov testing guide](https://www.section508.gov/tools/tools-for-testing-ict/). Its output can differ from screen readers, and it cannot inspect Shadow DOM.
- [ARC Toolkit](https://chromewebstore.google.com/detail/arc-toolkit/chdkkkccnlfncngelccgbgfmjebmkmce) - Vispero's Chrome extension for accessibility testing, with WCAG issue reporting and remediation guidance.
- [Astro dev toolbar audits](https://docs.astro.build/en/guides/dev-toolbar/) - Astro's development toolbar runs built-in accessibility audits on the page you're working on and highlights failing elements in place.
- [axe DevTools browser extension](https://www.deque.com/axe/devtools/extension/) - Deque's browser extension for Chrome, Firefox and Edge that scans pages with axe-core; the free tier covers automated checks.
- [BEARS](https://wordpress.org/plugins/bears-accessibility/) - WordPress plugin that checks content in the block editor as authors write (alt text, link text, headings, tables, contrast, language of parts) and offers fixes that apply only after the author approves a preview, keeping empty alt text on decorative images. Optional AI suggestions use the site's own AI provider, so model API costs apply and suggestions can be wrong. Open source (GPL-2.0-or-later).
- [Chrome DevTools accessibility reference](https://developer.chrome.com/docs/devtools/accessibility/reference) - Guide to Chrome's built-in accessibility tools: the full accessibility tree, computed ARIA properties, contrast checks and vision deficiency emulation.
- [Design Context](https://neocortexai.in/design-context) - Chrome and Firefox extension that extracts a page’s color palette locally and checks a foreground and background pair against WCAG AA and AAA contrast thresholds. Scan up to 10 domains a day for free without an account, with higher limits and PDF reports on paid plans.
- [Editoria11y](https://editoria11y.princeton.edu/) - Princeton-built content accessibility checker that runs automatically on page load, flagging issues like missing alt text and heading structure problems.
- [Firefox Accessibility Inspector](https://source.firefox.dev/docs/devtools-user/accessibility_inspector/) - Built into Firefox DevTools: shows the accessibility tree, checks contrast and keyboard focus, simulates color vision deficiencies and overlays tab order.
- [knobs](https://knobs.dev/) - Chrome extension and npm package that shows the current page with reduced motion, more contrast, larger text, dark mode or a color vision deficiency filter, to check a layout with those settings by hand. Free and open source (MIT).
- [Landmarks](https://matatk.agrip.org.uk/landmarks/) - Browser extension for Firefox, Chrome and Edge that lists and navigates a page's landmarks and headings from the keyboard. Open source (MIT).
- [Polypane](https://polypane.app/) - Developer browser with built-in WCAG tests, contrast checks, color blindness simulation and an accessibility tree view. Paid, with a free trial.
- [RGAA Audit](https://github.com/Stan69000/rgaa-audit) - Chrome extension and Playwright command-line tool that pre-audit pages against RGAA 4.1.2, the French standard based on WCAG 2.1, with keyboard, zoom and reflow simulations and HTML, JSON and CSV reports. A starting point before a human audit, not a conformity claim. Open source (MIT).
- [Sa11y](https://sa11y.netlify.app/) - Accessibility quality assurance tool that visually highlights issues directly on the page, designed for content authors and editors.
- [WAVE](https://wave.webaim.org/) - WebAIM's evaluation tool, available as a browser extension and online, that shows issues in place on the page.

### Testing engines and CI

- [Accessibility Insights Scan](https://www.npmjs.com/package/accessibility-insights-scan) - Microsoft's command-line scanner for one URL, a list of URLs or a crawled site, with an HTML report. Open source (MIT).
- [ADA WCAG PDF CI Gate](https://github.com/NeuramanceHQ/ada-wcag-pdf-ci-gate) - GitHub Action that checks PDF structure and static HTML for issues such as missing figure descriptions and unlabeled inputs, then reports findings in SARIF. These preliminary checks are open source (MIT) and run independently of AccessTag’s optional paid remediation service.
- [Alfa](https://alfa.siteimprove.com) - Siteimprove's accessibility engine built on W3C ACT rules, with integrations for Playwright, Puppeteer, Cypress and Jest. Open source (MIT).
- [astro-a11y](https://github.com/Stan69000/astro-a11y) - Astro integration and CLI that scan every built page with Playwright and axe-core, map findings to RGAA 4.1.2 criteria with fixes in English and French, and can fail CI only on new issues. Open source (MIT).
- [axe-core](https://github.com/dequelabs/axe-core) - Accessibility rules engine from Deque that tests against WCAG 2.0 to 2.2 and best practices, designed to avoid false positives; most automated checkers on this list build on it. Open source (MPL-2.0).
- [axe-core-npm](https://github.com/dequelabs/axe-core-npm) - Deque's packages for running axe-core in Playwright, Puppeteer, WebdriverIO and WebDriverJS tests, plus the @axe-core/cli scanner. Open source (MPL-2.0).
- [axe-playwright-python](https://github.com/pamelafox/axe-playwright-python) - Runs axe-core from Python Playwright tests and returns violations as structured data or a readable report. Open source (MIT).
- [bfsg-check](https://github.com/bfsgradar/bfsg-check) - Open-source (MIT) command-line checker and GitHub Action that runs axe-core in Chromium and explains common findings in German with suggested fixes; English output is available. Runs locally without sending results elsewhere, screens for horizontal overflow at a 320px viewport as an approximation of 400% zoom at 1280px, and looks for an accessibility-statement link.
- [BFSG & WCAG 2.1 AA Accessibility Check](https://github.com/zma-petterzhang/bfsg-wcag-check-action) - Zero-dependency Python GitHub Action that checks local HTML or live URLs for German BFSG / EU EAA and WCAG 2.1 AA structural issues (`lang`, `<title>`, missing `alt` attributes while preserving empty `alt=""`, form labels, accessible button/link names, viewport zoom lock, `<main>` landmark, heading hierarchy, and `Barrierefreiheitserklärung` links) and writes Markdown step summaries. Open source (MIT); companion web scanner at bfsg.minggela.com offers an optional paid multi-URL pack.
- [cypress-axe](https://github.com/component-driven/cypress-axe) - Cypress commands that run axe-core against the page under test and fail on violations. Open source (MIT).
- [@holmdigital/engine](https://www.npmjs.com/package/@holmdigital/engine) - WCAG testing engine and CLI (hd-a11y-scan) that maps failures to EN 301 549 and national accessibility law in 17 jurisdictions, with CI mode and JUnit and PDF reports. Open source (MIT).
- [EAAPulse CLI](https://github.com/karimdjermoun-svg/eaapulse-cli) - Zero-dependency MIT CLI for automated WCAG 2.2 AA and European Accessibility Act (EAA) technical pre-audits in CI/CD; sends the target URL to the hosted EAAPulse API. Optional pre-audit pack and weekly monitoring are paid.
- [IBM Equal Access Accessibility Checker](https://github.com/IBMa/equal-access) - IBM's open-source rules engine, browser extensions and Node package for Selenium, Puppeteer and Playwright tests, with baselines so CI fails only on new issues. Open source (Apache-2.0).
- [jest-axe](https://github.com/NickColley/jest-axe) - Jest matcher that runs axe-core against rendered markup in unit tests. Open source (MIT).
- [Lighthouse](https://developer.chrome.com/docs/lighthouse/) - Google's open-source auditing tool for accessibility, performance, SEO and best practices, built into Chrome DevTools.
- [Markproof CLI](https://github.com/stochastic-technologies/markproof-cli) - Command-line checks for accessibility problems that can be proven from a page's HTML, quoting the exact markup responsible, with a baseline so only new findings fail a build. PHP, no dependencies. Open source (GPL-2.0-or-later).
- [Octopus Scanner](https://octopusscanner.com/) - Free app for 64-bit Windows and Apple Silicon Macs that uses axe-core to check a page or crawl a site. It runs locally without an account and creates tickets with steps to reproduce each issue.
- [Pa11y](https://pa11y.org/) - Command-line tools for automated accessibility testing of web pages; [Pa11y CI](https://github.com/pa11y/pa11y-ci) tests a list of URLs or a sitemap and fails the build on errors. Open source (LGPL-3.0).
- [PEAT](https://trace.umd.edu/peat/) - Photosensitive Epilepsy Analysis Tool from the Trace Center, a free Windows program that checks screen recordings of web content and software for flashing that could trigger seizures. Not licensed for commercial video or game content.
- [PlainAudit](https://github.com/peteti-avinash/plainaudit) - Command-line tool that runs axe-core on a page and writes a report in plain language for WCAG 2.2 and EN 301 549, with checks to do by hand. A paid version is planned. Open source (MIT).
- [Playwright ARIA snapshots](https://playwright.dev/docs/aria-snapshots) - Compares a page's accessibility tree with a stored snapshot to catch regressions in roles, names and structure. Open source (Apache-2.0).
- [Prism](https://github.com/ThamaraiselvanS2005/prism) - Beta tool that compares screenshots and keyboard focus paths to find labels that get cut off when text is enlarged or translated. Runs on your computer with Playwright and axe-core. Open source (MIT).
- [QualWeb](https://github.com/qualweb/qualweb) - University of Lisbon evaluation engine that runs W3C ACT rules, WCAG techniques and best-practice checks from a command line or Node API. Open source (ISC).
- [Sa11y (Salesforce)](https://github.com/salesforce/sa11y) - Salesforce's axe-core wrappers with a toBeAccessible() matcher for Jest and Vitest and an API for WebdriverIO; a different project from the Sa11y content checker. Open source (BSD-3-Clause).
- [Storybook accessibility addon](https://storybook.js.org/docs/writing-tests/accessibility-testing) - Runs axe-core on each story in Storybook and can run the same checks in CI. Open source (MIT).
- [Testing Library ByRole queries](https://testing-library.com/docs/queries/byrole/) - Queries controls by role and, when requested, accessible name, helping component tests catch semantic and labeling regressions. Open source (MIT).
- [Unlighthouse](https://github.com/harlan-zw/unlighthouse) - Crawls a whole site and runs Lighthouse on every page, with a UI for comparing accessibility and other scores across routes; also runs in CI. Open source (MIT).
- [ux-ui-audit](https://github.com/uxbyissa/ux-ui-audit) - Browser probes that measure WCAG contrast, tap targets and focus-ring contrast, plus an Arabic/RTL engine for plural agreement, bidi hazards and letter-spacing on cursive script. Open source (MIT).
- [verapdf-ada-ci](https://github.com/validpdfua/verapdf-ada-ci) - Zero-dependency Node.js CLI and GitHub Action that gates pull requests on ISO 14289-1 (PDF/UA-1) conformance with veraPDF and writes clause-level Markdown step summaries; checks machine-testable PDF syntax only and does not replace manual screen reader testing. Open source (MIT).
- [WCAG 2.2 and EU EAA accessibility audit kit](https://github.com/ijuaner/wcag-eaa-accessibility-audit-kit) - Offline, zero-dependency Node.js and Python CLI tools for WCAG 2.2 color contrast checks, mapping axe-core JSON reports to EN 301 549 clauses and Jira CSV, plus manual review checklists and an EU accessibility statement template. Automated mapping covers only machine-checkable issues and does not establish legal conformance; the repository also mentions an optional paid companion browser extension (AuditSeal). Open source (MIT).

### Linters and static analysis

- [AllyCat](https://github.com/AllyCatHQ/allycat-core) - Command-line scanner that runs axe-core rules on JSX/TSX, Vue, Angular and HTML source files without a running app, reporting exact source line numbers, with watch mode and CI baselines that fail only on new issues. Contrast checks need the optional Playwright full scan, and the optional fix prompts for AI agents can be turned off. Open source (MIT).
- [angular-eslint](https://github.com/angular-eslint/angular-eslint) - ESLint tooling for Angular whose template plugin includes accessibility rules for alt text, labels, ARIA and keyboard focus. Open source (MIT).
- [axe Linter](https://github.com/dequelabs/axe-linter-action) - Deque GitHub Action that lints HTML, React, Vue and Markdown files for accessibility issues in pull requests.
- [Biome](https://biomejs.dev) - Fast linter and formatter for JavaScript, TypeScript and JSX whose accessibility rule group covers much of eslint-plugin-jsx-a11y. Open source (MIT or Apache-2.0).
- [eslint-plugin-jsx-a11y](https://github.com/jsx-eslint/eslint-plugin-jsx-a11y) - ESLint rules for accessibility issues in JSX, the standard linter for React projects. Open source (MIT).
- [eslint-plugin-lit-a11y](https://github.com/open-wc/open-wc/tree/master/packages/eslint-plugin-lit-a11y) - Accessibility linting rules for Lit templates, adapted from eslint-plugin-jsx-a11y. Open source (ISC).
- [eslint-plugin-vuejs-accessibility](https://vue-a11y.github.io/eslint-plugin-vuejs-accessibility/) - ESLint rules that check Vue templates for missing alt text, unlabeled form controls, invalid ARIA and similar problems. Open source (MIT).
- [eu-bfsg-dsgvo-check](https://github.com/applecore2002-sketch/eu-bfsg-dsgvo-check) - Zero-dependency offline HTML auditor (MIT) for German/EU BFSG (WCAG 2.2 AA) and DSGVO/GDPR third-party leaks, including static contrast checks when foreground and background colors appear in the same declaration block.
- [html-validate](https://html-validate.org) - Offline HTML validator for documents and component templates, with rules based on WCAG techniques and ARIA usage. Open source (MIT).
- [markuplint](https://markuplint.dev) - HTML linter that also parses Vue, Svelte and JSX templates and checks conformance with the HTML and WAI-ARIA specifications. Open source (MIT).
- [mda11y](https://github.com/forrestsweet/mda11y) - Open-source Markdown linter (MIT) that checks alt text, heading levels, link text, table headers and some raw HTML locally, in a GitHub Action or in a browser playground. It flags empty Markdown alt text by default, so suppress that rule for decorative images.
- [Oxlint](https://oxc.rs/docs/guide/usage/linter) - Fast JavaScript linter that includes a port of the eslint-plugin-jsx-a11y rules. Open source (MIT).
- [stylelint-a11y](https://github.com/double-great/stylelint-a11y) - Stylelint plugin with CSS accessibility rules, such as requiring reduced-motion alternatives and flagging removed focus outlines. Open source (MIT).
- [Svelte accessibility warnings](https://svelte.dev/docs/svelte/compiler-warnings) - The Svelte compiler reports about 40 accessibility warnings at build time, such as missing alt text and click handlers without keyboard handlers, with no extra plugin. Open source (MIT).

### Screen reader testing

- [a11ied](https://github.com/hypothesi/a11ied) - Command-line tool and Node library that drives VoiceOver and NVDA (through Guidepup) and TalkBack on Android, with Vitest matchers that check what was announced; it also runs axe-core scans and looks up WCAG and ARIA references. Early 0.x release. Open source (MIT).
- [A11Y Project: getting started with VoiceOver](https://www.a11yproject.com/posts/getting-started-with-voiceover/) - Practical guide for developers testing websites with VoiceOver on macOS, with tips that apply to other screen readers.
- [a11ysupport.io](https://a11ysupport.io/) - Community-maintained data on how screen readers and browsers support specific HTML and ARIA features.
- [ARIA-AT](https://aria-at.w3.org/) - W3C community project that writes test plans for ARIA patterns and reports how well screen reader and browser combinations support them.
- [Deque University screen reader shortcuts](https://dequeuniversity.com/screenreaders/) - Keyboard and gesture reference for the major desktop and mobile screen readers.
- [Guidepup](https://www.guidepup.dev) - Drives real screen readers (VoiceOver, NVDA and Orca) from JavaScript, with a Playwright integration, so tests can check what is actually announced. Open source (MIT).
- [Virtual Screen Reader](https://github.com/guidepup/virtual-screen-reader) - Simulated screen reader for jsdom and browsers that produces a spoken-output log for fast unit tests; not a substitute for real screen readers. Open source (MIT).
- [WebAIM: testing with screen readers](https://webaim.org/articles/screenreader_testing/) - How to test web content with a screen reader, with keyboard shortcuts for the major ones.

### Online checkers and scanners

- [AccessGuard](https://getaccessguard.com/scan) - Free single-page checker that runs axe-core and other tests and marks potential issues on a screenshot without requiring an account. A free account covers up to 25 pages on one site every 28 days, with paid options for more pages, faster rescans and AI suggestions.
- [Accessibility Checker by Experte](https://www.experte.com/accessibility) - Free bulk website accessibility checker that scans up to 500 pages at once against WCAG 2.1.
- [AccessShield](https://a11y.lxp4.dpdns.org/) - Free, no-account checks of one page's server-returned HTML, plus source-level detection of six accessibility overlay vendors and a benchmark of 23 official Shopify free theme demo homepages. Automated screening may miss client-injected widgets and interactive flows; optional manual audits, template fixes and a self-audit kit are paid.
- [Annex Markup Scan](https://yakupefecaliskann.github.io/annex-site/tools/scan/) - Browser-based WCAG 2.2 checker for a page's HTML whose 14 rules run client-side; scanning by address sends only the address to a fetch proxy. It reports contrast, keyboard operation and focus visibility as out of scope rather than passed.
- [barrieretest.at](https://barrieretest.at) - Automated accessibility testing tool built on pa11y, tailored to Austrian BaFG regulations. Provides a quick score for any URL. Free, no sign-up required. API access available on request.
- [Claren accessibility check](https://claren.fr/outils/tester-accessibilite-site/) - Free check of ten common accessibility issues on a website's home page, in French. No account required; covers code-detectable points only, not a full RGAA or WCAG audit.
- [EAAPulse](https://eaapulse.com) - Free keyless WCAG 2.2 AA and EU EAA technical pre-audit scanner, EAA applicability checker, and WCAG 2.2 contrast audit tool. Optional pre-audit pack and weekly monitoring are paid.
- [Easykerb](https://easykerb.com/) - Free check of up to five pages in a real browser, including opened menus, keyboard use and a narrow screen. Shows the five most important WCAG 2.2 A and AA problems on screenshots with fixes; no account required. Reports on whole sites are paid.
- [Site Access Check](https://siteaccesscheck.com/en) - Free, no-account scan of one public page using axe-core in a browser, with failed rules, severity and affected element counts. Automated tests cover only part of WCAG 2.2, and detailed reports and weekly monitoring cost extra.
- [Siteimprove](https://www.siteimprove.com/platform/accessibility/) - Commercial platform for monitoring website accessibility, quality and SEO.
- [ST2 Accessibility & Speed Auditor](https://swarajt2.github.io/agency-audits.html#audit-form) - Check a public page’s initial HTML for missing alt attributes, unlabeled fields, empty links and buttons, and zoom restrictions, then print the report to PDF for free without an account. It skips JavaScript, rendered contrast and keyboard testing, and the agency sells fixes separately.
- [The ID Toolbox](https://nextgenailearning.com) - Free browser-based accessibility checks for e-learning courses rather than web pages: alt text across a published SCORM package or PowerPoint deck, color contrast against WCAG AA and AAA, color blindness simulation, and caption reading speed. Runs client-side with no account and no upload.

## Content and media

### Documents, PDF and e-books

Start with headings, reading order and image descriptions in the source document. After exporting, check that they survived the conversion using the PDF or EPUB resources below.

- [Accessible Documents Toolkit](https://oit.colorado.gov/standards-policies-guides/guide-to-accessible-web-services/accessible-documents-toolkit) - Colorado Office of Information Technology toolkit for creating accessible documents across formats.
- [CAST AEM Center](https://aem.cast.org/) - National Center on Accessible Educational Materials, with guidance on creating and acquiring accessible learning materials.
- [Google Docs accessibility](https://support.google.com/docs/answer/6199477) - Google's guidance on making Docs, Slides, Sheets and videos more accessible, covering alt text, headings, tables, link text and contrast.
- [Microsoft Office Accessibility Checker](https://support.microsoft.com/en-us/accessibility/office-accessibility/improve-accessibility-with-the-accessibility-checker) - Microsoft's guide to the built-in checker in Word, Excel, PowerPoint, Outlook and OneNote, with an explanation of each rule.
- [Section508.gov: create accessible documents](https://www.section508.gov/create/documents/) - Guides to creating accessible Word, PowerPoint, Excel and PDF documents that conform to the Revised 508 Standards, including a [PDF guide](https://www.section508.gov/create/pdfs/) with a video series on Acrobat.
- [WebAIM: Microsoft Word](https://webaim.org/techniques/word/) - WebAIM's guide to accessible Word documents and exporting them to tagged PDF.

### PDF creation and testing

- [AccessTag ADA PDF & WCAG Auditor for Obsidian](https://github.com/NeuramanceHQ/obsidian-accesstag-ada-auditor) - Open-source Obsidian plugin (MIT) that checks PDF structure and flags potential accessibility issues in Markdown notes, including missing image descriptions and skipped heading levels. These preliminary checks run locally for free without an account, and hosted PDF remediation is a separate paid service.
- [ADA Title II PDF Audit CLI](https://github.com/ww1049282751/ada-title-ii-pdf-audit-cli) - Zero-dependency Node.js CLI that discovers PDF links across a website or sitemap.xml, inventories file sizes, and runs local structural accessibility pre-checks (text layer, tag tree, marked flag, title and language) with Markdown, CSV and JSON reports. Runs locally with no account required; automated structural checks do not replace full PDF/UA validation or manual screen-reader testing. Open source (MIT).
- [Adobe Acrobat: create and verify PDF accessibility](https://helpx.adobe.com/acrobat/desktop/make-pdfs-accessible/create-and-check-accessible-pdfs/create-verify-pdf-accessibility.html) - Adobe's reference for the accessibility check, reading order tool and related features in Acrobat Pro (commercial).
- [Doc Remediator](https://docremediator.com/) - Free web tool that repairs tags, headings, tables, lists, links and reading order in PDF and Word files, then checks PDFs against PDF/UA-1. AI alt text suggestions can be wrong, so the tool asks you to review them. No account needed; uploads are deleted after a day. Not open source.
- [ISO 14289-2 (PDF/UA-2)](https://www.iso.org/standard/82278.html) - ISO standard, published 2024, for accessible PDF documents built on PDF 2.0.
- [LaTeX Tagged PDF Project](https://tagging-project.latex-project.org/) - The LaTeX Project's hub for producing tagged, PDF/UA-2 PDFs from LaTeX (TeX Live 2025 or later), with usage guides and the tagging status of over 1,000 packages. Overleaf's [step-by-step guide](https://docs.overleaf.com/writing-and-editing/creating-accessible-pdfs) covers automatic tagging and alt text.
- [LegiblePDF](https://legiblepdf.ilaisec.com/) - Browser-local tool that lists items from Acrobat's accessibility check and PDF/UA-1 rules with their pages, then adds tags, title, language and link descriptions; you write the alt text and confirm the reading order. Checking is free without a limit. Repairs are free during the beta; afterwards 3 files a month stay free and a paid plan is planned. No account needed; no text recognition for scans. Not open source.
- [Lekt](https://lektpdf.com/) - Offline desktop checker for Windows and Apple silicon Macs that tests PDF/UA-1, PDF/UA-2 and machine-checkable WCAG 2.2 rules, with error highlighting on the page, tag tree inspection and a screen reader order preview; built on veraPDF. The checker and a browser pre-check are free, but free exports are watermarked. Pro ($89 one-time) and Team ($199 a year) add auto-remediation and batch audits. Not open source.
- [OCRmyPDF](https://ocrmypdf.readthedocs.io/) - Command-line tool that adds a text layer to scanned PDFs so they can be searched and read aloud; it does not add tags, so output still needs remediation. Open source (MPL-2.0).
- [PAC (PDF Accessibility Checker)](https://pac.pdf-accessibility.org/) - Free Windows checker for PDF/UA and WCAG from axes4 and the PDF Association, with a screen reader preview and tag tree view. Freeware.
- [PDFUAFix](https://pdfuafix.com/) - Free, no-account online PDF/UA-1 checker advertised as using veraPDF, with a two-page repair sample for already-tagged Word and InDesign exports; repairs beyond the sample are paid. Not open source: PDFs are uploaded to its server under its [privacy and document restrictions](https://pdfuafix.com/privacy/), which prohibit HIPAA/FERPA documents and state that originals are deleted after processing and outputs after download or 30 minutes.
- [pdf-ua-precheck](https://github.com/aiyoto-myth/pdf-ua-precheck) - Zero-dependency Node.js CLI and GitHub Action for checking PDFs for structural issues such as missing tag trees, language, titles, scanned image-only pages and non-fillable forms. Runs locally with no account required; it is a structural pre-check only and does not replace full veraPDF validation or manual screen-reader testing. Open source (MIT).
- [PocketWebTools PDF Accessibility Checker and Fixer](https://pocketweb.tools/pdf-accessibility) - Browser-local tool that checks a PDF, adds missing tags, title and language, and lets you correct headings, tables and reading order and write alt text. Reads clearly printed scans; handwriting is unreliable. Automatic tags can be wrong, so review them; it does not replace a full PDF/UA check in PAC or veraPDF. Free with no account or file limit, and files are not uploaded. Not open source.
- [Quarto: PDF accessibility and standards](https://opensource.posit.co/blog/2026-03-05_pdf-accessibility-and-standards/) - Explains Quarto 1.9's pdf-standard option for PDF/UA output from LaTeX and Typst, and the most common failures: missing titles and alt text.
- [StructUA](https://structua.pages.dev) - Inspect and edit PDF/UA-1 tags and irregular tables and preview a screen reader transcript locally in your browser for free without an account. Single-file export costs $15/month, a $29 pass includes batch ZIP export for 14 days, and the $49/month plan adds command-line processing (closed source).
- [TagBinder](https://tagbinder.com/tools/free-pdf-accessibility-checker) - Free browser-local precheck for PDF tags, title, language and text; it does not validate PDF/UA or judge tag correctness. No account needed for the checker, with optional tagging free for the first 100 pages, then paid; not open source.
- [Tagged PDF Best Practice Guide: Syntax](https://pdfa.org/resource/tagged-pdf-best-practice-guide-syntax/) - PDF Association guide for developers who generate tagged PDF and PDF/UA, covering structure types and attributes.
- [TagLint](https://taglint.com/pdf-accessibility-checker) - Browser-based PDF/UA and WCAG 2.1 preflight: it parses the PDF locally and reports 30 of the 87 machine-testable Matterhorn 1.1 failure conditions with the page and PDF object for each finding, plus a 47-item manual review list. Free for one file at a time with no account; batch triage and deterministic fixes are a $69 one-time plan (no subscription). Not open source.
- [Typst accessibility guide](https://typst.app/docs/guides/accessibility/) - Official guide to accessible PDF output in Typst, which tags PDFs by default since version 0.14 and can stop an export that fails PDF/UA-1 checks. Open source (Apache-2.0).
- [veraPDF](https://verapdf.org/) - Validator for PDF/A, PDF/UA-1 and PDF/UA-2 that runs as a desktop app, command-line tool or Java library, and powers several free online checkers. Open source (GPL-3.0 or MPL-2.0).
- [WCAGDoc PDF X-Ray](https://wcagdoc.com/tools/pac-2026-fake-green-checker) - Free checker that uploads PDFs up to 25 MB to a US server and checks the first 15 pages for PDF/UA-1, contrast and reading-order issues without an account. Automated fixes cost extra, and the [privacy policy](https://wcagdoc.com/trust/privacy) prohibits sensitive uploads including protected health information and payment card numbers.
- [WebAIM: PDF accessibility](https://webaim.org/techniques/acrobat/) - WebAIM's tutorials on PDF tags, reading order and fixing PDFs in Acrobat.
- [Well-Tagged PDF (WTPDF)](https://pdfa.org/WTPDF) - PDF Association specification for tagging PDF 2.0 files for reuse and accessibility, compatible with PDF/UA-2. Free (CC BY 4.0).

### EPUB and digital publishing

- [Accessibility Metadata Display Guide](https://www.w3.org/publishing/a11y/UX-Guide-metadata/principles/) - W3C community group guide to showing e-book accessibility metadata to readers in plain language in stores, libraries and reading apps.
- [Ace by DAISY](https://daisy.github.io/ace/) - Command-line and desktop checker that runs automated EPUB accessibility tests, built on axe-core. Open source (MIT).
- [Ace SMART](https://smart.daisy.org/) - Free DAISY web tool for the manual part of EPUB conformance testing, which imports an Ace report and helps write accessibility metadata.
- [DAISY Accessible Publishing Knowledge Base](https://kb.daisy.org/publishing/docs/) - Continually updated best practices for producing accessible EPUB 3 and other digital publications.
- [DAISY Pipeline 2](https://daisy.org/activities/software/pipeline/pipeline-2/) - Conversion framework that produces EPUB 3, DAISY talking books and braille-ready files from Word, DTBook and EPUB sources. Open source (LGPL).
- [EPUB Accessibility 1.1](https://www.w3.org/TR/epub-a11y-11/) - W3C Recommendation for accessibility conformance and metadata in EPUB publications.
- [EPUB EAA accessibility samples](https://github.com/yanjiao2081/epub-eaa-accessibility-samples) - Minimal valid and intentionally failing EPUB 3.3 test fixtures with a practical European Accessibility Act (EAA) checklist for testing EPUB accessibility pipelines. Open source (MIT).
- [EPUBCheck](https://www.w3.org/publishing/epubcheck/) - W3C command-line and Java validator for EPUB structure and specification conformance, maintained by DAISY. Use alongside Ace and manual accessibility checks. Open source (BSD-3-Clause).
- [Inclusive Publishing](https://inclusivepublishing.org/) - DAISY-led news and information hub on accessible publishing, with case studies and conformance guidance.
- [WordToEPUB](https://daisy.org/activities/software/wordtoepub/) - Free Windows app from DAISY that converts structured word-processing documents into EPUB, with navigation, language markup, extended descriptions and MathML. Integrates with Word and LibreOffice.

### Plain language and readability

- [British Dyslexia Association style guide](https://www.bdadyslexia.org.uk/advice/employers/creating-a-dyslexia-friendly-workplace) - Guidance on making written content and workplaces dyslexia-friendly.
- [CDC Clear Communication Index](https://www.cdc.gov/ccindex/tool/) - Free scoring guide for reviewing a public message, including how clearly it explains what readers can do and what numbers mean.
- [CDC plain language materials](https://www.cdc.gov/health-literacy/php/develop-materials/plain-language.html) - CDC guidance on plain language for health communication, with practical writing tips.
- [Federal plain language guidelines](https://digital.gov/guides/plain-language/) - Digital.gov's plain language guidelines for U.S. federal agencies, required under the Plain Writing Act of 2010, covering structure, wording and design.
- [Hemingway Editor](https://hemingwayapp.com/) - Writing tool that highlights long sentences, passive voice and hard-to-read passages, with a grade-level score. Free web version.
- [Inclusion Europe: Easy-to-Read guidelines](https://inclusion.eu/easy-to-read/guidelines/) - Free guidelines for making information easier to understand for people with intellectual disabilities, with downloadable language editions and a simplified checklist.
- [One Idea Per Line](https://autisticadvocacy.org/resources/accessibility/easyread/) - Free guide from the Autistic Self Advocacy Network to writing Easy Read materials with short sentences and pictures. The network worked with people with intellectual disabilities to improve the wording and icons.

### Captions, subtitles and audio description

- [Able Player](https://ableplayer.github.io/ableplayer/) - Accessible HTML5 media player with captions, interactive transcripts, audio description, a sign language window and full keyboard controls. Open source (MIT).
- [Add SRT captions to an HTML video](https://kit.chcbz.net/caption-preflight/webvtt-for-html-video.html) - Free guide to converting SRT captions to WebVTT and adding them to a self-hosted HTML video. Use the sample `text/vtt` response to troubleshoot missing captions, then check the words, sounds and timing against the video.
- [Aegisub](https://aegisub.org/) - Cross-platform subtitle editor with audio waveform timing and styling. Open source (BSD-3-Clause).
- [Audio Description Project](https://adp.acb.org/) - American Council of the Blind's hub on audio description, with guidelines and listings of described media.
- [BBC subtitle guidelines](https://www.bbc.co.uk/accessibility/forproducts/guides/subtitles/) - BBC's detailed subtitle style and timing guidelines.
- [Buzz](https://chidiwilliams.github.io/buzz/) - Desktop app for Windows, macOS and Linux that transcribes audio and video offline with Whisper and exports SRT, VTT or text, including live captions for talks. Open source (MIT).
- [Caption checker](https://www.markstudios.com/tools/caption-checker) - Free browser tool that checks SRT and WebVTT files against Netflix, BBC and DCMP Captioning Key limits for reading speed, line length, line count, time on screen, gaps and overlaps. Files stay in the browser, no sign-up; the engine is an open-source (MIT) CLI and library.
- [Closed Caption Creator](https://www.closedcaptioncreator.com/) - Commercial tool for creating closed captions and subtitles for video.
- [Closed captions vs subtitles](https://arcmira.com/speech-glossary/captions/closed-captions-vs-subtitles) - Free browser reference and interactive lab covering closed captions, open captions, subtitles, SDH, and SRT/WebVTT accessibility checks; no login.
- [CueCheck](https://cuecheck.app) - Browser-based SRT and WebVTT checker for reading speed, line length, overlaps and cue gaps, useful for reviewing captions before publishing. Free with no account; files are processed in the browser, with a 2 MB limit. Not open source.
- [DCMP Captioning Key](https://dcmp.org/learn/captioningkey) - Described and Captioned Media Program guidelines for caption quality, placement and style.
- [DCMP Description Key](https://dcmp.org/learn/descriptionkey) - Described and Captioned Media Program guidelines for writing audio description, especially for educational media.
- [Dictawave podcast speaker names](https://dictawave.com/ai-podcast-to-transcript-converter#voices) - Converts speaker labels in SRT or VTT files up to 2 MB into WebVTT voice tags, which some players hide. The free local editor keeps timing but removes styling and needs no account, while audio transcription has separate free and paid plans.
- [ffsubsync](https://github.com/smacke/ffsubsync) - Command-line tool that automatically shifts an out-of-sync subtitle file to match a video's audio. Open source (MIT).
- [Kadben subtitle editor](https://kadben.com/tools/add-subtitles/) - Free browser editor for writing and correcting SRT and WebVTT captions alongside a video without an account or upload. You can export caption files, burn captions into the video or create switchable tracks that replace any existing tracks.
- [Media Accessibility User Requirements](https://www.w3.org/TR/media-accessibility-reqs/) - W3C note describing what people with disabilities need from web audio and video.
- [pycaption](https://pycaption.readthedocs.io/) - PBS's Python library for converting between caption formats such as SCC, SRT, WebVTT and DFXP. Open source (Apache-2.0).
- [Subtitle Edit](https://www.nikse.dk/subtitleedit) - Subtitle editor with waveform timing, speech-to-text, spell check and conversion between hundreds of formats. Open source (GPL-3.0).
- [SubtitleFixer](https://subtitlefixer.com/) - Free, open-source (MIT) browser tools that repair caption files so they stay usable: re-sync out-of-time captions, fix garbled characters, and convert between SRT, VTT, ASS, SBV and SUB, with files processed on the device and no account.
- [SubtitleGo SRT editor](https://subtitlego.com/srt-editor) - Browser editor for SRT and WebVTT files up to 5 MB that flags overlapping cues and fast reading speeds, shifts timing and plays a local video alongside for checking. Free with no account, and files stay in the browser; the site's cloud translation service is paid.
- [TranscriptWorks](https://transcriptworks.com/auto-subtitle-generator) - Free web tool that turns speech in audio or video files into editable subtitles without an account. Review the text and timing and add important sounds before exporting SRT or VTT.
- [TryASR Subtitle Sync](https://tryasr.com/subtitle-sync/) - Correct gradual caption drift by matching two cues to the video, or shift just the section after a cut. The free editor handles one UTF-8 SRT file up to 2 MB locally in your browser without an account, and separate batch tools cost extra.
- [Valmera SRT comparison](https://valmera.io/tools/compare-srt-files) - Compares two versions of an SRT file and lists every changed line, start time and end time, with an optional local video for checking a cue and a JSON report to download. Free with no account, and files stay in the browser; both files need matching cue numbers. Valmera's video editor is a separate paid product.
- [W3C: making audio and video media accessible](https://www.w3.org/WAI/media/av/) - W3C WAI guide to [captions and subtitles](https://www.w3.org/WAI/media/av/captions/), transcripts, audio description and accessible media players.
- [WhisperX](https://github.com/m-bain/whisperx) - Whisper-based transcription with word-level timestamps and speaker labels, useful for tightly timed captions. Open source (BSD-2-Clause).
- [YouDescribe](https://www.ski.org/project/youdescribe/) - Smith-Kettlewell’s overview of its free service for adding volunteer audio descriptions to YouTube videos.
- [YouTube: add subtitles and captions](https://support.google.com/youtube/answer/2734796) - YouTube's help on uploading, creating and editing captions.
- [Zip Captions](https://zipcaptions.app) - Free, open-source browser tool (GPL-3.0) for live captions and QR-code sharing without an account. Saved transcripts stay in the browser by default, but speech processing may use cloud services, including an optional paid Microsoft Azure engine.

### Meetings and presentations

- [W3C: accessibility of remote meetings](https://www.w3.org/TR/remote-meetings/) - Free guidance for meeting hosts, participants and platform developers on accessible controls, captions and sharing content.
- [W3C: making events accessible](https://www.w3.org/WAI/teach-advocate/accessible-presentations/) - Free checklist for planning venues, presentation materials, interpretation and other access arrangements for in-person, remote and hybrid events.

### Data visualization

- [Chart2Music](https://www.chart2music.com) - Library that turns chart data into sound that can be explored with the keyboard, designed and tested with blind users. Open source (MIT).
- [Chartability](https://chartability.fizz.studio/) - Testable heuristics for auditing data visualizations and data-driven interfaces for visual, motor, vestibular, neurological and cognitive accessibility.
- [ColorBrewer](https://colorbrewer2.org/) - Tool for choosing sequential, diverging and qualitative palettes for maps and charts, with a filter for colorblind-safe schemes.
- [Colorcet](https://colorcet.holoviz.org) - Perceptually uniform color maps for Python plotting, including sets that stay readable with color vision deficiencies. Open source (CC BY 4.0).
- [Data Navigator](https://dig.cmu.edu/data-navigator/) - JavaScript library from Carnegie Mellon that adds keyboard, screen reader and other input navigation to charts and diagrams drawn with SVG, Canvas or WebGL. Open source (MIT).
- [Do No Harm Guide: centering accessibility in data visualization](https://www.urban.org/research/publication/do-no-harm-guide-centering-accessibility-data-visualization) - Urban Institute guide with practical guidance and practitioner interviews on accessible charts.
- [Highcharts accessibility module](https://www.highcharts.com/docs/accessibility/accessibility-module) - Documentation for the Highcharts module that adds keyboard navigation, screen reader descriptions and sonification to charts; commercial license for commercial use.
- [Highcharts Sonification Studio](https://sonification.highcharts.com/) - Free browser tool from Georgia Tech's Sonification Lab and Highsoft for turning spreadsheet data into charts with an audio track.
- [MAIDR](https://maidr.ai) - Library that adds keyboard navigation, sonification, text descriptions and braille output to statistical charts, for JavaScript, Python and R. Open source (GPL-3.0).
- [Olli](https://umwelt-data.github.io/olli/) - Library that turns web visualizations into keyboard-navigable tree views with descriptions at several levels of detail for screen reader users. Open source (BSD-3-Clause).
- [Umwelt](https://umwelt-data.github.io/umwelt/) - Free browser editor for authoring coordinated visualizations, sonifications and keyboard-navigable text from one data specification. Blind and sighted users can author from these views, and the viewer can be embedded in other sites.
- [Visa Chart Components](https://github.com/visa/visa-chart-components) - Chart library for JavaScript, React and Angular with built-in accessibility settings, keyboard instructions and data table fallbacks. Open source (MIT).
- [Viz Palette](https://projects.susielu.com/viz-palette) - Tool for previewing a chart palette on example charts, with color vision deficiency simulation and conflict warnings.
- [W3C: complex images](https://www.w3.org/WAI/tutorials/images/complex/) - W3C tutorial on short and long descriptions for charts, diagrams and maps.

### Math and STEM

- [Astronify](https://github.com/spacetelescope/astronify) - Space Telescope Science Institute package that turns astronomical data series, such as light curves, into sound. Open source (BSD-3-Clause).
- [Desmos accessibility](https://www.desmos.com/accessibility) - Accessibility features of the free Desmos graphing calculator, including audio trace, braille and screen reader support.
- [LaTeXML](https://math.nist.gov/~BMiller/LaTeXML/) - NIST's LaTeX to XML and HTML converter, used by arXiv to produce accessible HTML versions of papers. Public domain.
- [MathCAT](https://daisy.github.io/MathCAT/) - Library that converts MathML into speech, braille (Nemeth, UEB and others) and navigation commands, used in NVDA through an add-on. Open source (MIT).
- [MathJax](https://www.mathjax.org/) - JavaScript display engine for LaTeX, MathML and AsciiMath with speech, braille and interactive exploration of expressions. Open source (Apache-2.0).
- [MathLive](https://github.com/arnog/mathlive) - Web component for entering and editing math with a physical or on-screen keyboard, producing LaTeX and MathML, with speech output. Open source (MIT).
- [MathML Core](https://www.w3.org/TR/mathml-core/) - W3C specification for the core of MathML, now rendered natively by Chromium, Firefox and Safari so equations reach assistive technology as math.
- [No Lead Required](https://noleadrequired.com) - Free offline web app for doing math homework without handwriting: on-screen math keyboard, graphing, and answering on PDF worksheets. No account required. Source-available under a non-commercial license.
- [PhET inclusive design](https://phet.colorado.edu/en/inclusive-design) - University of Colorado's free science and math simulations with screen reader support, sonification and alternative input.
- [PreTeXt](https://pretextbook.org) - Authoring system for textbooks that builds accessible HTML, EPUB, braille and print from one source. Open source (GPL-3.0).
- [Speech Rule Engine](https://github.com/Speech-Rule-Engine/speech-rule-engine) - Library that generates spoken descriptions and Nemeth braille from MathML, and powers MathJax's speech output. Open source (Apache-2.0).
- [STRAUSS](https://github.com/james-trayford/strauss) - Python toolkit for sonifying scientific data, built for astronomy but usable with any dataset. Open source (MIT).
- [Temml](https://temml.org) - Converts LaTeX to MathML in the browser or at build time, so equations reach screen readers as math markup instead of images. Open source (MIT).

### Email

- [Email Markup Consortium](https://emailmarkup.org/) - Nonprofit that publishes yearly reports on the accessibility of real-world HTML emails and on email client support.
- [Good Email Code](https://www.goodemailcode.com/) - Mark Robbins' reference of accessible, standards-based HTML email code patterns.
- [Microsoft: accessible Outlook email](https://support.microsoft.com/en-us/accessibility/outlook/make-your-outlook-email-accessible-to-people-with-disabilities) - Free guide to composing messages with headings, descriptive links and image alternatives, and checking drafts before sending.

### Social media

- [Accessible Social quick guide](https://www.accessible-social.com/quick-guide) - Free tips on formatting posts, describing images and placing emoji at the end of a message for screen reader users.
- [Section508.gov: social media](https://www.section508.gov/create/social-media/) - Free guidance on adding alt text to images and GIFs, captioning videos and capitalizing words in hashtags.

## AI and accessibility

AI features in specific products are listed with them: Be My Eyes, Seeing AI, Lookout, Envision and Aira under vision apps, Voiceitt and Personal Voice under speech and AAC, and Buzz under captions.

> **Note on AI**: AI descriptions, captions and code suggestions can be confidently wrong, so check anything safety-critical or legally significant with a person or a second source. Review generated alt text in its page context: an image may be informative, decorative or a control. AI-assisted testing finds only part of WCAG issues and does not replace manual and assistive technology testing. Overlays marketed as "AI-powered" do not make a site conformant (see the note on overlays under Web development).

### AI in assistive technology

- [Accessible Voice Changer](https://github.com/ali-ucel/erisilebilir-ses-degistirici) - Free Windows application for real-time RVC v2 voice conversion, local model training, and vocal separation built with full NVDA and keyboard accessibility across 25 UI languages. Closed source (proprietary); audio processing runs locally with no telemetry, and online model pool access requires a free account.
- [AI Content Describer](https://github.com/cartertemm/AI-content-describer) - NVDA add-on that describes images, focused controls and the screen, with follow-up questions. Supports cloud services and experimental local models; descriptions can be wrong. Open source (GPL-2.0), with free and paid model options.
- [ASR for people with speech disabilities](https://github.com/pacondado/ASR-for-people-with-speech-disabilities) - Step-by-step guide and scripts to fine-tune Whisper with LoRA on recordings of one person's speech, so speech recognition understands dysarthric or other atypical speech. Needs about 300 to 800 recorded sentences and an NVIDIA GPU or Apple silicon (developed and tested on Apple silicon); runs locally, so recordings stay private. Published results cover one speaker. Open source (MIT).
- [ElevenLabs Impact Program](https://elevenlabs.io/impact) - Free licenses for AI voice cloning and text-to-speech for people with permanent voice loss from ALS, stroke, cancer and other conditions, through partner nonprofits. Recordings are processed in the cloud.
- [Project Euphonia](https://sites.research.google/euphonia/about/) - Google Research program on speech recognition for people with non-standard speech, with published research and open-source tools for personalizing models. Its Android app, [Project Relate](https://sites.research.google/relate/), is not accepting new users; existing users can keep using their speech models.
- [Whisper](https://github.com/openai/whisper) - Open-source speech recognition model from OpenAI that runs locally and powers many free captioning and dictation tools. It sometimes inserts words that were never spoken, so review transcripts people rely on. Open source (MIT).
- [whisper.cpp](https://github.com/ggml-org/whisper.cpp) - Lightweight C/C++ port of Whisper that runs speech recognition offline on ordinary laptops and phones without a GPU. Open source (MIT).
- [Wilco](https://github.com/StopBanning/wilco) - Early open-source Mac voice control app (MIT) that recognizes speech locally but sends commands and active-window screenshots to Claude using a paid Pro or higher plan or a metered API key. Requires macOS 26 or later, or macOS 15 on Apple silicon with Larynx, and setup involves a first-launch security warning and permission prompts that may require assistance.

### AI tools for builders

- [A11Y.md](https://github.com/fecarrico/A11Y.md) - Persistent accessibility context standard for AI coding agents (Claude Code, Cursor, Copilot, Gemini). Portable markdown with an AI behavior contract, WCAG 2.2 AA compliance profiles, 24 lazy-loaded component guides, and versioned evidence artifacts. English and Portuguese. Open source (MIT).
- [Achander](https://github.com/kinti/achander) (formerly a11y-toolkit) - MCP server and CLI (34 tools) that gives coding agents WCAG 2.2 audits of URLs, HTML strings or rendered pages, plus contrast fixes, regression tracking and a write-time gate that refuses saves introducing new failures; it states what automation cannot measure and never claims conformance. Open source (MIT).
- [Alt text generator](https://bestlatestapps.com/ai/alt-text-generator/) - Browser tool that drafts alt text and captions for up to 20 images with the Florence-2 vision model running on your device, then copies them or exports a CSV. Images are not uploaded; the model downloads once, and the page sends an anonymous usage event on about 1 in 10 runs. Descriptions can be wrong, so review each one in its page context. Free with no account, and the site shows ads. Not open source.
- [Alt Text Intelligence](https://lukesteuber.com/downloads/apps/alt-text-intelligence/) - App for writing and editing image descriptions, for up to ten photos at a time, on iPhone, iPad, Mac and Android. A companion [command-line tool](https://github.com/lukeslp/alt-text-local-llm) generates alt text with vision models that run on your own machine.
- [alt-text](https://pypi.org/project/alt-text/) - Alpha Python package for finding and setting image descriptions in HTML and EPUB. Its description engines require external API credentials and may incur service charges; local OCR uses a separate Tesseract installation. Open source (GPL-3.0).
- [Chrome DevTools MCP](https://github.com/ChromeDevTools/chrome-devtools-mcp) - Official MCP server from the Chrome DevTools team that lets coding agents inspect Chrome, with an accessibility debugging skill for Lighthouse audits, the accessibility tree, focus and contrast. Open source (Apache-2.0).
- [Fido](https://daisy.org/activities/software/fido/) - Experimental DAISY app for converting PDFs, describing images and improving document structure and metadata on Windows and macOS. Free app; most AI features require a cloud API key or DAISY unlock code. Outputs need human review.
- [MCP Accessibility Scanner](https://github.com/JustasMonkev/mcp-accessibility-scanner) - Model Context Protocol server that lets a coding agent run axe-core scans in Chrome, check keyboard focus order and save annotated reports; it says plainly that automated checks don't certify conformance. Open source (MIT).
- [squirrelscan](https://github.com/squirrelscan/squirrelscan) - Command-line website audit built for coding agents that crawls a site and runs 300+ rules across accessibility, SEO, performance and security, mapping fixes to source files; includes a GitHub Action and MCP server. Open source (MIT).

### Research, data and critique

- [AI and Accessibility Research Symposium](https://www.w3.org/WAI/research/ai2023/) - W3C WAI symposium with papers and recorded talks on the opportunities and risks of AI for people with disabilities, including bias and automated evaluation.
- [AI and accessibility: a discussion of ethical considerations](https://arxiv.org/abs/1908.08939) - Open preprint by Meredith Ringel Morris examining inclusivity, privacy, errors and other ethical questions in AI built for and with disabled people.
- [ASL Citizen](https://www.microsoft.com/en-us/research/project/asl-citizen/) - Microsoft Research dataset of about 84,000 videos of 2,700 ASL signs, recorded with consent by Deaf and hard-of-hearing signers, for research on sign lookup.
- [Building a Disability-Inclusive AI Ecosystem](https://cdt.org/insights/building-a-disability-inclusive-ai-ecosystem-a-cross-disability-cross-systems-analysis-of-best-practices/) - Free AAPD and CDT report on disability discrimination, access and privacy across employment, education, benefits, healthcare and other systems, with recommendations for developers and policymakers. Includes a plain-language version.
- [Careless Whisper: speech-to-text hallucination harms](https://arxiv.org/abs/2402.08021) - FAccT 2024 study finding that about 1 percent of Whisper transcriptions contained invented phrases, more often for speakers with aphasia; relevant to anyone using AI captions as an accommodation.
- [Guiding principles for more disability-inclusive AI](https://www.afb.org/research-and-initiatives/ai-series/empowering-or-excluding/guiding-principles-disability-inclusive-ai) - Free American Foundation for the Blind guidance on accessible AI interfaces, disability representation, privacy, human oversight and discrimination, based on its research with experts.
- [Is "good enough" good enough?](https://aclanthology.org/2021.mtsummit-at4ssl.2/) - Maartje De Meulder's paper on ethics, dataset bias and priorities in sign language technology, recommending that developers and Deaf organizations set priorities together. Open access.
- [Speech Accessibility Project](https://speechaccessibilityproject.beckman.illinois.edu/) - University of Illinois project, backed by major tech companies, that collects recordings from people with non-standard speech to improve speech recognition, shared with researchers under a data use agreement.
- [VizWiz](https://vizwiz.org/) - Datasets of photos taken by blind people, with questions and captions, used to benchmark image description and visual question answering.
- [WFD and WASLI statement on signing avatars](https://wasli.org/news/wfd-wasli-statement-use-signing-avatars/) - World Federation of the Deaf and World Association of Sign Language Interpreters position on when automated signing avatars are and are not acceptable.

## Assistive technology

Grouped by access need. Each tool appears once, in its main group; many serve more than one.

### General

- [AFB assistive technology products](https://www.afb.org/blindness-and-low-vision/using-technology/assistive-technology-products) - American Foundation for the Blind's overview of products for blind and low-vision people, including apps, braille devices and video magnifiers.
- [ATIA assistive technology resources](https://www.atia.org/home/at-resources/) - Assistive Technology Industry Association resources, including an introduction to assistive technology, webinars and buyer's guides.
- [Christopher Reeve Foundation assistive technology guide](https://www.christopherreeve.org/wp-content/uploads/2024/05/Assistive-Technology-4-30-24-FINAL.pdf) - Guide (PDF) to assistive technology for people with paralysis, including computer access and rehabilitation resources.
- [Free and low-cost hardware for access](https://accessibledigitallearning.org/resource/free-and-low-cost-hardware-for-access/) - Guide to inexpensive hardware that improves access to digital learning.
- [Hardware and hardware-software assistive devices](https://pressbooks.ulib.csuohio.edu/accessibility/chapter/chapter-1-11-hardware-and-hardware-software-assistive-devices/) - Cleveland State University chapter on specialized keyboards, mice, switches and other hardware.
- [iCanConnect](https://www.icanconnect.org/) - U.S. program providing free distance-communication equipment, individual assessments and training to people with significant combined hearing and vision loss who meet federal disability and income eligibility requirements.
- [Michigan assistive technology guidelines for teachers of students who are blind or low vision](https://rblv.org/assistive-technology-guidelines) - Guidelines on assistive technology, data collection, IEP development and instruction for pre-K to 12 students.
- [Microsoft Accessibility](https://www.microsoft.com/en-us/accessibility) - Microsoft's hub for the accessibility features in Windows, Office, Xbox and other products.
- [My Computer My Way](https://mcmw.abilitynet.org.uk/) - Free AbilityNet guides to the accessibility settings in Windows, macOS, iOS, Android and ChromeOS, organized by vision, hearing, motor and cognitive needs.
- [Types of assistive technology](https://dap.berkeley.edu/websites/what-digital-accessibility/types-assistive-technology) - UC Berkeley guide to assistive technology categories, including screen readers, magnifiers and alternative input.
- [University of Michigan assistive technology resources](https://studentaccessibility.umich.edu/assistive-technology) - List of free and paid assistive technology, grouped by need.
- [WHO: assistive technology](https://www.who.int/news-room/fact-sheets/detail/assistive-technology) - World Health Organization fact sheet on assistive technology, who needs it and how many people lack access.

### Screen readers

- [Emacspeak](https://github.com/tvraman/emacspeak) - Audio desktop built on GNU Emacs by T. V. Raman, who is blind, giving spoken access to editing, email, web browsing and the shell. Open source (GPL-2.0).
- [Fenrir](https://git.stormux.org/storm/fenrir) - Modular screen reader for the Linux console and terminal emulators, with review mode, spell checking and table navigation. Open source (LGPL-3.0).
- [JAWS](https://vispero.com/jaws-screen-reader-software/) - Vispero's commercial screen reader for Windows (sold under its Freedom Scientific brand), with braille support and scripting.
- [Narrator](https://support.microsoft.com/en-us/accessibility/windows/narrator/chapter-1-introducing-narrator) - Windows' built-in screen reader, with natural voices and braille support in Windows 11.
- [NVDA](https://www.nvaccess.org/) - Free, open-source screen reader for Windows from NV Access, with speech and braille output.
- [Orca](https://gitlab.gnome.org/GNOME/orca) - Free, open-source screen reader for the GNOME desktop on Linux, with speech and braille output.
- [TalkBack](https://support.google.com/accessibility/android/answer/6283677) - Android's built-in screen reader, with braille display support and Gemini descriptions of unlabeled images and screens.
- [VoiceOver](https://www.apple.com/accessibility/features/?vision) - Apple's built-in screen reader for macOS, iOS, iPadOS, watchOS and tvOS; Braille Access in iOS 26 and macOS 26 turns a connected braille display into a note taker.

### Text-to-speech engines

- [eSpeak NG](https://github.com/espeak-ng/espeak-ng) - Compact speech synthesizer for more than 100 languages that stays clear at very high speech rates, favored by many screen reader users and shipped with NVDA. Open source (GPL-3.0).
- [Kanti Tiny](https://github.com/kantiai/kanti-sdk) - Open-source English text-to-speech engine and voice (Apache-2.0) that fit in 254 KB. Developers can add offline speech to reading and communication apps for desktop, mobile, web and some microcontrollers.
- [KittenTTS](https://github.com/KittenML/KittenTTS) - Neural text-to-speech models, from 4 MB per language, that run offline on a CPU or phone, for developers adding speech to reading and communication apps. It is a Python library and model set, not a ready-made screen reader voice. Open source (Apache-2.0).
- [Piper](https://github.com/OHF-Voice/piper1-gpl) - Fast neural text-to-speech that runs offline on modest hardware such as a Raspberry Pi, with voices in many languages. Open source (GPL-3.0).
- [RHVoice](https://github.com/RHVoice/RHVoice) - Multilingual speech synthesizer with voices for languages often poorly served by commercial engines; works with NVDA, Linux and Android. Open source (LGPL-2.1).
- [Speech Dispatcher](https://github.com/brailcom/speechd) - Common speech server for Linux that lets screen readers such as Orca and Fenrir use any installed synthesizer. Open source (GPL-2.0).

### Braille

- [AFB: refreshable braille displays](https://www.afb.org/blindness-and-low-vision/using-technology/assistive-technology-products/refreshable-braille) - American Foundation for the Blind's explainer on refreshable braille displays and how they work with screen readers.
- [American Printing House for the Blind](https://www.aph.org/) - U.S. nonprofit that makes braille, tactile, large-print and audio materials and devices, and publishes free guides and training.
- [Braille Authority of North America: tactile graphics](https://brailleauthority.org/guidelines-and-standards-tactile-graphics) - Free guidelines for designing and producing tactile graphics, available as a tagged PDF and in Braille Ready Format (BRF).
- [BrailleBlaster](https://www.brailleblaster.org/) - Free braille transcription software from APH that converts Word, EPUB and other documents into embossable braille.
- [BrailleNote Evolve](https://www.humanware.com/support/braillenote-evolve/) - HumanWare's braille note taker running Windows 11 with the KeySoft braille interface and optional JAWS; it succeeds the Android-based BrailleNote Touch Plus.
- [Brailliant BI X](https://store.humanware.com/hus/brailliant-bi-40x-braille-display.html) - HumanWare refreshable braille displays that connect to computers and phones over USB and Bluetooth.
- [BRLTTY](https://brltty.app/) - Background service that gives braille display users access to the Linux console and, through BrlAPI, to desktop screen readers; supports most refreshable braille displays. Open source (GPL-2.0-or-later); the BrlAPI interface has separate LGPL licensing.
- [Liblouis](https://github.com/liblouis/liblouis) - Braille translation library with tables for many languages and codes, used by NVDA, Orca, BRLTTY and others. Open source (LGPL-2.1).
- [MuseScore Studio: braille music](https://handbook.musescore.org/navigation/braille) - Free guide to reading a measure in braille music notation and using six keys on a computer keyboard to enter notes and some musical symbols.
- [Sao Mai Braille](https://saomaicenter.org/en/smsoft/smb) - Free Windows editor and braille translator from Vietnam's Sao Mai Center for the Blind, supporting literary text, mathematics, chemistry, tactile graphics and music, with translation tables for many languages.

### Low vision and magnification

- [AbilityNet: screen magnification](https://abilitynet.org.uk/factsheets/screen-magnification) - Fact sheet explaining how screen magnification works, with options for each platform.
- [American Academy of Ophthalmology: low vision assistive devices](https://www.aao.org/eye-health/diseases/low-vision-assistive-devices) - Overview of low vision aids, from magnifiers and large print to talking devices.
- [Android Magnification](https://support.google.com/accessibility/android/answer/6006949) - Built-in magnification gestures for Android.
- [Android vision accessibility](https://www.android.com/accessibility/vision/) - Overview of Android's features for blind and low-vision users.
- [CNIB: magnification](https://www.cnib.ca/en/magnification) - CNIB's guide to screen magnification for people with low vision.
- [Dark Reader](https://darkreader.org/) - Browser extension that applies dark mode and adjustable brightness, contrast and fonts to any website, useful for photophobia, low vision or migraine. Open source (MIT).
- [Large Print Maker](https://largeprintmaker.com/) - Free browser tool that turns any pasted text, or a ready-made template, into printable large-print PDFs at 18, 24, or 28 point, following APH large-print guidelines. Includes calendars, word searches, score sheets, and hymn sheets; runs entirely in the browser, no signup.
- [Macular Society Low Vision Aids](https://www.macularsociety.org/support/daily-life/low-vision-aids/) - UK charity's guide to low vision aids, including magnifiers, tablets and phones.
- [Magnifier (Apple)](https://support.apple.com/guide/iphone/magnify-or-describe-things-around-you-iphe867dc99c/26/ios/26) - Built-in app that magnifies and describes things around you using the camera, on iPhone and iPad and, since macOS 26, on Mac.
- [Microsoft accessibility tools for vision](https://support.microsoft.com/en-us/accessibility/accessibility-tools-for-vision) - Overview of vision-related accessibility features in Windows and Microsoft 365.
- [SuperNova](https://yourdolphin.com/SuperNova) - Dolphin's screen magnifier and screen reader for Windows.
- [Windows contrast themes](https://support.microsoft.com/en-us/accessibility/windows/turn-high-contrast-mode-on-or-off-in-windows) - Built-in high contrast color themes for Windows.
- [Windows Magnifier](https://support.microsoft.com/en-us/accessibility/windows/magnifier/use-magnifier-to-make-things-on-the-screen-easier-to-see) - Built-in screen magnifier for Windows.
- [Zoom (macOS)](https://support.apple.com/guide/mac-help/change-zoom-advanced-options-accessibility-mh35715/mac) - Built-in screen magnification for macOS.
- [ZoomText](https://vispero.com/zoomtext-screen-magnifier-software/) - Vispero's screen magnifier and reader for Windows (sold under its Freedom Scientific brand).

### Color vision

- [Color Blind Tests](https://colorblindtests.net/) - Free browser-based color vision screening with Ishihara plate and Farnsworth D-15 tests, in several languages and with no signup. Online screening is not a medical diagnosis.
- [ColorID](https://colorid.org/color-blind/color-identifier/) - Free web tools for color blind people that run in the browser, with photos kept on the device: a color identifier that names any spot in a photo in plain words, a [simulator](https://colorid.org/color-blind/simulator/) for deuteranopia, protanopia, tritanopia and achromatopsia with correction, single-color highlight and texture patterns, and a [color blind test](https://colorid.org/color-blind/test/) that is a screening aid, not a diagnosis. The ColorID app for [iPhone and iPad](https://apps.apple.com/app/id6743502447) and [Android](https://play.google.com/store/apps/details?id=com.zeisoft.coloridentifier) applies the same plain names and filters live through the camera; it is free with in-app purchases, and ColorID Pro lifts the usage limits. The website uses Google Analytics, Meta and TikTok tracking cookies.
- [What Color Is This?](https://whatcoloristhis.one/) - Point a camera at a color to get its name, details and close matches, with colorblind-safe palettes and simulation. Free on the web, iPhone, iPad and Android, with a [color vision screening test](https://whatcoloristhis.one/test/) of 14 plates based on Ishihara and HRR methods ([open source](https://github.com/lukeslp/color-vision-plates)); a screen-based approximation, not a clinical diagnosis.

### Vision apps and wearables

Several of these use AI to describe scenes and read text; descriptions can be wrong, so treat them as a guide.

- [Aira](https://aira.io/) - On-demand visual interpreting by trained human agents, plus Access AI, a free image description chat whose answers a human agent can check.
- [AliExpress Photo Describer](https://onefindme.com/describe/) - Free web tool for blind shoppers that describes AliExpress product photos in 13 languages, including visible text, item counts and differences from the listing title. Descriptions can be inaccurate.
- [Be My Eyes](https://www.bemyeyes.com/) - Free app that connects blind and low-vision people with sighted volunteers by video, with AI image descriptions (Be My AI) and hands-free calls on Ray-Ban Meta glasses.
- [BlindAssist](https://github.com/violetljj/blind-assist) - An open-source Android research prototype for on-device assistive perception with accessible speech and vibration feedback, reproducible checks, and documented safety limitations.
- [Envision](https://www.letsenvision.com/) - App that reads text aloud and describes scenes for blind and low-vision people; the company also makes Ally, a voice-first AI assistant, and [camera glasses](https://www.letsenvision.com/glasses/home) that read text, describe scenes and recognize people. In October 2026 the company said it would end operations unless it finds a partner.
- [Lookout](https://play.google.com/store/apps/details?id=com.google.android.apps.accessibility.reveal) - Free Google app for Android that reads text and documents, identifies objects, currency and food labels, and answers questions about images using Gemini.
- [OrCam MyEye](https://www.orcam.com/en-us/home) - Small camera that clips to glasses and reads text and recognizes faces, products and banknotes offline; OrCam scaled back its vision business in 2024, so check local support before buying.
- [PulseTime](https://apps.repebble.com/1624684ac5dd46ac85eee2a6) - Haptic clock for Pebble, Wear OS, and Garmin that tells the time through vibration patterns, with lessons for learning the rhythm and large high-contrast digits for anyone who can use them. Built for a blind friend; open source (MIT).
- [Seeing AI](https://www.seeingai.com/) - Free Microsoft talking-camera app for iOS and Android that reads text and documents, describes scenes and photos with generative AI, and identifies products and currency.

### Reading and print access

- [Academic PDF citation stripper](https://github.com/LiuZhiXiong/academic-pdf-citation-stripper) - Command-line tool and JavaScript library that cleans extracted academic PDF text for screen readers and text-to-speech by removing running headers, page numbers, inline citations, DOIs and reference lists while keeping a JSON skip report. Open source (MIT).
- [Accessibility Reader (Apple)](https://mcmw.abilitynet.org.uk/how-to-make-reading-or-listening-to-content-easier-on-your-iphone-or-ipad-with-accessibility-reader-in-ios-26) - System-wide reading mode in iOS 26 and macOS 26 with custom fonts, colors and spacing and read-aloud; linked here is AbilityNet's step-by-step guide.
- [AudioSmith](https://github.com/hehehai/AudioSmith) - Free, open-source Mac app (AGPL-3.0) that turns EPUB, DOCX, Markdown and plain text files into chaptered M4B audiobooks using local voices. It requires Apple silicon, macOS 15 or later and a model download (1.3 GB for the English Fast pack) and cannot import PDFs.
- [Bookshare](https://www.bookshare.org/) - Benetech's library of accessible ebooks in audio, braille, large-print and highlighted-text formats for people with print disabilities; free for qualifying U.S. students.
- [Codeep Voice](https://wordpress.org/plugins/codeep-voice-for-posts/) - WordPress plugin that lets site owners add an audio version to their posts: it saves the narration as an MP3 and shows a player with labeled controls, adjustable speed and a download button. Free with no account, in English, German, Spanish, French, Italian, Portuguese, Dutch and Polish; the voice runs in the author's browser after a 60 to 380 MB download, skips code, tables and images, and can misread names and numbers. Open source (GPL-2.0-or-later).
- [KanaPanel](https://kanapanel.com/) - Japanese comic reader for people with low vision that shows one panel at a time, with the dialogue below it as large, high-contrast text that can be resized and read aloud. AI reads the text and can be wrong, and the artwork is not described. Comics you upload are shared with other signed-in readers unless you untick "Share with other readers". The website needs a Google sign-in and is for ages 18 and over; reading and one AI conversion are free, then it takes your own Gemini key or paid packs. [Open source](https://github.com/elgansayer/KanaPanel) (AGPL-3.0).
- [Kokoro Read-Aloud](https://github.com/sayed-qutob-work/kokoro-read-aloud) - Reads selected text from any app aloud on a hotkey with a local neural voice, and shows the sentence being read in a caption strip; English only, runs offline after setup on Linux and Windows 11. Open source (MIT).
- [Lector](https://lector.page) - Ad-free Android ebook and PDF reader with on-device neural text-to-speech, word-by-word highlighting, the OpenDyslexic font and focus dimming; no account needed. Reading, Android system voices and 15 minutes a day of the built-in neural voices are free. PRO ($3.99 a month or $39.99 lifetime) removes the daily limit and adds audio export. Not open source.
- [Narrata](https://github.com/Kernel-Hunter/narrata) - Web app that reads PDFs, EPUBs, web pages and pasted text aloud with a natural voice running in the browser, highlighting each word as it is spoken. Offers the OpenDyslexic font and adjustable speed, works offline after a one-time voice download, and text and files stay on the device; English voices only. A Chrome extension is also available, installed manually from the releases page (it is not on the Chrome Web Store). Open source (MIT, voice models carry their own licenses).
- [National Library Service for the Blind and Print Disabled](https://www.loc.gov/nls/) - Free Library of Congress service that lends braille and talking books, players and downloads to eligible readers in the United States.
- [OneStep Reader](https://www.pro.sensotec.com/) - Mobile OCR app, formerly KNFB Reader, that photographs printed text and reads it aloud or sends it to a braille display; now developed by Sensotec.
- [PaperAloud](https://paperaloud.xiaomidi.fun/) - Reads text-based PDFs aloud in your browser without an account, with two-column reading order and the option to restore skipped citations. Device voices are free for unlimited papers and the Kokoro voice is free for three, with a one-time $24 upgrade for unlimited Kokoro reading and WAV export.
- [Read Aloud](https://github.com/Read-Aloud/read-aloud) - Chrome and Firefox extension that reads web pages aloud, with keyboard playback controls, adjustable speech and text highlighting. Built-in browser voices are free; some cloud voices cost extra. Open source (MIT).
- [Reading mode (Android)](https://play.google.com/store/apps/details?id=com.google.android.accessibility.reader) - Free Google app that strips clutter from articles and apps and reads text aloud, with adjustable font, contrast and speech.
- [Reshu PDF Reader](https://srstudio.dpdns.org/apps/reshu/) - Free, ad-free Android app from SR Studio that reads text PDFs aloud in Hindi, Urdu, English and Punjabi with TalkBack, with on-device OCR for scanned and printed pages. Not open source. Sideloaded from a direct APK download (not on Google Play) and still a public pre-release; Punjabi and Urdu speech depend on installed voices.
- [SpeakCove](https://speakcove.com/text-to-speech) - Free web reader that reads PDF, EPUB and Word files, scanned pages and pasted text aloud and highlights the sentence being read. The voices and OCR run in the browser, so files and pasted text are not uploaded (a pasted link is fetched through its server), and no account is needed. The neural voices need WebGPU (current Chrome, Edge or Safari); other browsers fall back to the system voice. Not open source; the companion mobile app has a paid unlock.
- [Thorium Reader](https://www.edrlab.org/software/thorium-reader/) - Free reading app for Windows, macOS and Linux that opens EPUB, PDF, DAISY books and audiobooks, with screen reader support and read-aloud. Open source (BSD-3-Clause).
- [Timbre Reads](https://timbrereads.com/read-aloud) - Free desktop web reader that highlights words as it reads pasted text, PDF, EPUB, DOCX or web articles aloud in English. No account is needed for three hours of listening (5,000 words at a time), and text and files are processed locally after a 220 MB voice download, but links go to the server and extra voices cost money.
- [Voice Dream Reader](https://www.voicedream.com/) - Text-to-speech reader for iPhone and iPad that reads documents, ebooks, web articles and scanned text aloud with synchronized highlighting; subscription for new users.

### Navigation and wayfinding

- [GoodMaps](https://www.goodmaps.com/) - Navigation app with turn-by-turn directions inside mapped venues such as transit stations, airports and campuses.
- [Lazarillo](https://play.google.com/store/apps/details?hl=en&id=com.lazarillo) - Free GPS app for blind and low-vision people on Android and [iOS](https://apps.apple.com/us/app/lazarillo-accessible-gps/id1139331874), with audio announcements of nearby places, streets and transit stops.
- [NaviLens](https://www.navilens.com/) - Free app that reads high-contrast codes on transit, signs and products from several meters away, telling blind and low-vision people where they are and what is nearby.
- [Soundscape by Scottish Tech Army](https://sta.ngo/soundscapeapp) - Free continuation of Microsoft Soundscape from a volunteer group that closely matches the original iPhone app, with an Android version in beta.
- [Soundscape Community](https://apps.apple.com/app/id6449701760) - Community-maintained continuation of Microsoft Soundscape for iPhone, using 3D audio callouts to build awareness of surroundings.
- [VoiceVista](https://apps.apple.com/app/id6450388413) - Free iPhone app for blind and low-vision pedestrians that announces nearby places and markers with 3D audio, built on Microsoft's open-sourced Soundscape. Open source (MIT).

### Deaf and hard of hearing

- [Apple hearing accessibility](https://www.apple.com/accessibility/features/?hearing) - Overview of Live Captions, Sound Recognition, Live Listen, hearing aid support and the hearing aid feature on AirPods Pro.
- [Auracast broadcast audio](https://www.bluetooth.com/auracast/) - Bluetooth LE Audio broadcast standard that lets compatible hearing aids, cochlear implant processors and earbuds receive audio directly from venues and TVs.
- [Ava](https://www.ava.me/) - Live captioning for in-person group conversations and video meetings, with speaker identification; free tier and paid plans.
- [Center for Hearing Access](https://centerforhearingaccess.org/) - Advocacy group that explains hearing loops, telecoils and Auracast broadcast audio, and helps people request assistive listening under the ADA.
- [Deafblind Manual](https://www.sense.org.uk/information-and-advice/ways-of-communicating/deafblind-manual/) - Free illustrated guide from Sense to spelling words by touch on a person's hand using an alphabet adapted from British Sign Language.
- [Diglo](https://www.diglo.com/) - U.S. retailer of products for deaf and hard-of-hearing people, such as vibrating alarm clocks, flashing doorbells, amplified phones and assistive listening devices (formerly Harris Communications).
- [Live Caption (Android)](https://support.google.com/accessibility/android/answer/9350862?hl=en) - Captions any audio playing on an Android phone, including videos, podcasts and calls, on the device; Expressive Captions adds cues for tone, volume and sounds.
- [Live Captions (Linux)](https://github.com/abb128/LiveCaptions) - Linux desktop app that captions any audio playing on the computer, or the microphone, offline with a local English speech model. Open source (GPL-3.0).
- [Live Transcribe & Sound Notifications](https://play.google.com/store/apps/details?id=com.google.audio.hearing.visualization.accessibility.scribe) - Free Android app that captions nearby speech in real time in more than 70 languages and alerts people to sounds such as smoke alarms and doorbells.
- [Mimi](https://github.com/yuxino/Mimi) - App for macOS, Windows, Linux and Android that shows live captions and their translation in a floating window, and can caption a single app's audio on macOS and Windows 11. Apple silicon Macs with macOS 26 or later can do both on the device; cloud services need your own credentials, receive the audio or text, and may charge. Open source (MIT).
- [NIDCD: assistive devices](https://www.nidcd.nih.gov/health/assistive-devices-people-hearing-voice-speech-or-language-disorders) - U.S. National Institute on Deafness and Other Communication Disorders' guide to devices for people with hearing, voice, speech or language disorders.
- [Nola Translator](https://docs.nolax.org/en/features/live-translation) - Windows app (experimental macOS and Linux builds) for original or bilingual live captions from computer or microphone audio using local models or optional cloud APIs; automatic captions need review. Open source (GPL-3.0-only), with free local use without an account, adult-only official services, optional paid Plus, and third-party API costs and audio/text transfers when cloud services are selected.
- [NotchLive](https://notchlive.app/) - macOS app that captions system and microphone audio on the device, across meetings, videos and in-person conversation; live captions are free.
- [Otter.ai](https://otter.ai/) - Automated transcription service for meetings and conversations.
- [Phonak Roger](https://www.phonak.com/en-int/hearing-devices/microphones) - Wireless microphone technology that improves speech understanding in noise and over distance for people with hearing loss.
- [Sorenson](https://sorenson.com/) - Video relay service and communication products for deaf people.
- [SoundVisualizer](https://sovis-team.github.io/en/) - Android and Windows app that shows the sound a device is playing as a glow along the screen edges, with its direction, loudness and type (ambient, human sounds or danger, sorted by an on-device sound classifier), so deaf and hard-of-hearing people can follow non-speech sounds in videos, music and games. Open source (Apache-2.0 on Android, AGPL-3.0 on Windows); phones show left and right only, and the classifier can mislabel sounds.
- [Telecommunications Relay Service (TRS)](https://www.fcc.gov/consumers/guides/telecommunications-relay-service-trs) - FCC guide to relay services, including TTY, that let deaf, hard-of-hearing and speech-disabled people make phone calls.
- [Trippi (OSS)](https://github.com/skrylkovs/trippi-oss) - Chrome extension that displays translated captions from browser-tab audio, including meeting calls. Requires your own Deepgram and DeepL API keys; audio and text go to those services, whose limits and charges apply. Open source (MIT).
- [Video Relay Service (VRS)](https://www.fcc.gov/consumers/guides/video-relay-services) - FCC guide to video relay services, which connect deaf sign language users with hearing people through interpreters.
- [Wuai](https://wuai.app) - Windows, macOS (Apple silicon) and Android app that generates captions on the device from a video's speech in 100 languages, for videos without captions, and translates them in real time; it works on web pages, video links and local video files opened in the app, not on audio from other apps. No account; captions in the spoken language are free with no time limit, and translation has 30 free minutes per device in the wuai.app downloads, then needs a paid upgrade (a subscription on Google Play). Not open source.

### Sign languages

- [Auslan Signbank](https://auslan.org.au/dictionary/search/) - Free Australian Sign Language video dictionary searchable by English keyword or topic, with regional variants.
- [Handspeak](https://www.handspeak.com/) - ASL dictionary, lessons and articles on Deaf culture by a Deaf author and artist.
- [Ieum](https://github.com/MIINGIJANG/ieum) - Experimental open-source (MIT) Korean Sign Language assistant that uses a 3D avatar to answer questions about workplace safety and hospital documents. Deaf KSL users gave feedback, but some signs still need review for meaning. Do not rely on it in emergencies.
- [Lifeprint ASL University](https://www.lifeprint.com/) - Free American Sign Language curriculum, dictionary and video lessons by Deaf instructor Bill Vicars.
- [New Zealand Sign Language Dictionary](https://www.nzsl.nz/) - Free video dictionary from Victoria University of Wellington. Search by English or Māori words, handshape or where a sign is made.
- [Pakistan Sign Language Dictionary](https://psl.org.pk/dictionary) - Free video dictionary from the Family Educational Services Foundation. Browse signs by topic, including the Urdu and English alphabets, school subjects and everyday activities.
- [SignBSL](https://www.signbsl.com/) - British Sign Language dictionary that gathers video signs from several sources, including regional variations.
- [Signing Savvy](https://www.signingsavvy.com/) - ASL dictionary with video signs, fingerspelling and word lists; the core dictionary is free.
- [Spreadthesign](https://www.spreadthesign.com/) - Multilingual dictionary showing the signs for the same word in dozens of national sign languages.

### Motor and alternative input

- [AbleNet switches](https://www.ablenetinc.com/switches/) - Switches activated by buttons, joysticks, sip-and-puff and other methods for people with limited movement.
- [Apple mobility accessibility](https://www.apple.com/accessibility/features/?mobility) - Overview of Voice Control, Switch Control, AssistiveTouch and Eye Tracking, which controls iPhone and iPad with the eyes using the front camera.
- [AsTeRICS](https://www.asterics.eu/) - Graphical construction kit for combining switches, eye trackers, cameras and other sensors into computer and environmental control systems. Free and open source; MIT or GPL-3.0 with exceptions depending on plugins.
- [Clickless](https://github.com/smresponsibilities/clickless) - Controls the desktop mouse pointer with keyboard-driven target grids and directional movement, for people who can operate a keyboard but not a physical mouse. Free and open source (MIT OR Apache-2.0), with prebuilt binaries for Windows; the macOS and Linux (X11) builds are experimental.
- [Enable Viacam](https://eviacam.crea-si.com/) - Webcam head mouse for Windows and Linux that moves the pointer with head movements and clicks by dwelling. Open source (GPL-3.0).
- [Enabling Devices](https://enablingdevices.com/shop/) - Store for adaptive switches, toys and communication devices.
- [EyeControl](https://www.eyecontrol.co.il/) - Wearable eye-tracking device that lets people with ALS and locked-in syndrome communicate with eye movements, without a screen.
- [FABI](https://www.asterics.eu/manuals/fabi/) - Open hardware switch interface that turns buttons, homemade switches and optional sip-and-puff sensors into keyboard and mouse actions, with assembly instructions and browser configuration. Firmware GPL-3.0; hardware designs CC BY-SA 4.0. Hardware costs apply.
- [GazeFace](https://github.com/dNv72DgH/GazeFace) - Free, open-source Windows app (Apache-2.0) that uses a webcam to control the pointer and send keystrokes through head movements, gaze and facial gestures. The default full edition adds a trusted root certificate and a driver for sign-in and administrator prompts, while the standard edition skips both.
- [Glassouse](https://glassouse.com/) - Hands-free mouse alternative worn like glasses, controlled by head movements and bites, designed for people with limited hand mobility.
- [Leviate](https://github.com/vladpereverzyev/leviate) - Controls the mouse and 3D programs with mid-air hand gestures through a webcam or a phone, without touching the mouse. Open source.
- [Microsoft Adaptive Accessories](https://www.microsoft.com/en-us/store/b/accessible-adaptive-devices-accessories) - Microsoft's customizable adaptive mouse, hub and buttons for people with limited mobility.
- [Mouse Keys (Windows)](https://support.microsoft.com/en-us/accessibility/windows/make-your-mouse-keyboard-and-other-input-devices-easier-to-use) - Windows feature for moving the pointer with the numeric keypad.
- [OptiKey](https://github.com/OptiKey/OptiKey) - Free, open-source on-screen keyboard and mouse for Windows, controlled by eye tracking.
- [Perkins: introduction to adaptive switches](https://www.perkins.org/resource/introduction-7-common-adaptive-switches/) - Guide to seven common types of adaptive switch and how they are used.
- [Switch Access (Android)](https://support.google.com/accessibility/android/answer/6122836?hl=en) - Built-in Android feature for controlling a device with switches or the front camera.
- [Tobii Dynavox](https://www.tobiidynavox.com/) - Eye trackers and eye-gaze communication devices for computer control and AAC.
- [WebAIM: motor disabilities and assistive technology](https://webaim.org/articles/motor/assistive) - Overview of assistive technology used by people with motor disabilities, from keyboard alternatives to eye tracking.

### Voice control and dictation

- [AI Dictation](https://github.com/writingmate/aidictation) - Dictation app for macOS, Windows, iPhone, iPad and Android, with a voice keyboard on iPhone and iPad and on-device recognition on supported systems; optional cloud transcription and cleanup send audio or text to external services. Client source is MIT, but the distributed app is a paid service: a one-time 5,000-word allowance and unlimited small voice models are free, then US$8.49 a month.
- [DailyVox](https://getdailyvox.com) - Free voice journal for iPhone and Android with on-device speech recognition, letting people make entries by speaking instead of typing. Open source (MIT).
- [Draftr](https://github.com/Sczitzo/Draftr) - Free, open-source dictation (MIT) for Windows 10/11 x64 and Apple Silicon Macs (macOS 14.2+) that works offline without an account and lets you tap to start and stop recording. Only the full Windows download includes a speech model, and optional cloud AI sends data to a provider that may charge.
- [Handy](https://github.com/cjpais/Handy) - Free dictation app for macOS, Windows and Linux with on-device transcription and shortcut-based text entry; requires a model download and Linux input tools. Optional cloud post-processing sends transcripts to the chosen service, whose charges may apply. Open source (MIT).
- [Heffy](https://github.com/arcticloud/heffy) - Early-stage voice and screen assistant for Windows that opens apps, presses the button you name and types for you, so fewer mouse and keyboard actions are needed. Cloud models need a paid API key and send your requests, screenshots and text from apps to the provider you choose; cloud speech recognition also sends your audio. Local models run without a key, and with local speech recognition too, all of this stays on the PC. Open source (MIT).
- [Linux Voice Access](https://github.com/cr-2001/linux-voice-access) - Free, open-source voice control and dictation that processes speech locally on Linux (GPL-3.0). Requires installation from source, with full support limited to KDE Plasma on Wayland or X11.
- [nerd-dictation](https://github.com/ideasman42/nerd-dictation) - Lightweight offline dictation for Linux that types speech into any application using the VOSK recognizer. Open source (GPL-3.0).
- [Numen](https://git.sr.ht/~geb/numen) - Offline voice control for Linux that types, clicks, scrolls and runs commands by voice on any desktop, including Wayland. Open source.
- [Panawe](https://panawe.com/en/download) - Dictation app for Mac and Windows that types punctuated text at the cursor in any app, for people who find typing slow or painful. Hold a key to talk, or press it twice for hands-free recording so no key has to stay held down. Needs an account, and audio is sent to a cloud service for transcription. Closed source; the permanent free plan covers 4,000 dictated words a week, and unlimited use is US$5 a month.
- [Plainsay](https://github.com/conrader/plainsay) - Free dictation app for Mac with hold-to-talk or tap-to-toggle recording for people who find sustained key presses or typing difficult, with a clipboard fallback when the target window cannot be confirmed. Local Whisper or Parakeet needs a model download and no account, runs on Apple silicon with macOS 14 or later, and caps each recording at 10 minutes; optional paid Cloud sends audio for hosted transcription. Open source (MIT).
- [Purr](https://github.com/iamarunbrahma/purr) - Free dictation app for Mac that types speech into the focused app, with hold-to-talk or a tap to start and stop, so no key has to stay held down. Spoken commands add punctuation and new lines, and Voice Edit rewrites selected text from a spoken instruction with an on-device language model (Apple Intelligence on macOS 26, or a 3.35 GB Gemma download). Speech recognition (Parakeet or Whisper) runs on the computer after a one-time model download, with no account. Requires an Apple silicon Mac with macOS 14 or later. Open source (MIT).
- [QuickDictate](https://quickdictate.lunarwerx.com/) - Dictate into Windows 10 or 11 apps (x64) with a hold or toggle hotkey and an offline model that needs no account or API key after download. Free for personal and qualifying nonprofit use, with paid licenses for commercial and government use after 10 days and possible charges for optional cloud transcription.
- [Talon Voice](https://talonvoice.com/) - Hands-free computer control with voice, noise and eye tracking, popular with programmers who have RSI.
- [TuxTalk](https://github.com/ronb1964/TuxTalk) - Free offline dictation for Linux on Wayland and X11, with hold-to-talk and a hands-free mode that stops on silence; experimental features add voice control of windows, apps and the mouse. Speech recognition (Parakeet or Whisper) runs on the computer after a one-time model download. Open source (MIT).
- [Vocalinux](https://github.com/VocaHQ/vocalinux) - Free offline voice dictation for Linux desktops. Local speech recognition (whisper.cpp, Whisper, or VOSK) types into any app on X11 and Wayland; useful for RSI, limited typing, and privacy-sensitive workflows.
- [Voice Access (Android)](https://support.google.com/accessibility/android/answer/6151843) - Built-in Android app for controlling a device by voice.
- [Voice Access (Windows)](https://support.microsoft.com/en-us/accessibility/windows/voice-access/get-started-with-voice-access) - Built-in Windows 11 feature for controlling the computer and dictating text by voice, offline; it replaces Windows Speech Recognition.
- [Voice Control (Apple)](https://support.apple.com/guide/iphone/use-voice-control-iph2c21a3c88/ios) - Built-in voice control for macOS, iOS and iPadOS.
- [Voltip](https://github.com/sunerpy/voltip) - Push-to-talk dictation for Windows, macOS, Linux and Android that types speech at the cursor in any app; one hotkey, a single key or a mouse button starts it, and a paired phone can act as the computer's microphone. On-device models keep audio on the computer, while the default built-in service and optional cloud providers receive the audio, and third-party providers may charge. Open source (AGPL-3.0).
- [VoType](https://code.stillcuriouscat.com/votype/) - Free dictation for Ubuntu 24.04 and 26.04 on Intel/AMD PCs, using X11 or GNOME Wayland: press Super+R once to start and once to stop, and words appear at the cursor. Open source (MIT), with local recognition after a model download and support for mixing English into German, Spanish, Portuguese, French or Chinese; optional remote recognition or text-polishing services receive the audio or text sent to them and may charge.
- [VoxScribe](https://github.com/ahmedhmam1994/voxscribe-ai-voice-dictation) - Free dictation for Windows and Android that types speech at the cursor in any app. On Windows, hold a key to talk, or press once to start and once to stop so no key has to stay held down; spoken commands add punctuation and remove the last dictation. Speech recognition (Whisper on Windows, Granite or Nemotron on Android) runs on the device after a one-time model download, with no account, and audio is never uploaded. Anonymous usage pings can be turned off in Settings. The Android app is installed from an APK on the releases page (it is not on Google Play). An optional one-time Pro upgrade ($39) adds extra features. Open source (MIT).
- [VoxtMini](https://github.com/hehehai/VoxtMini) - Free beta dictation app for Mac that types speech at the cursor in any app, and can translate or rewrite selected text by voice; useful when typing is slow or painful. Speech and language models run on the Mac by default and need a model download (about 6 GB for the recommended ones); a cloud service is used only if chosen for a feature. Needs macOS 15 on Apple silicon. Open source (Apache-2.0).
- [Yap Online Dictation](https://yapapp.cc/online-dictation) - Free, no-account browser dictation with editable text, two-minute recordings and a downloaded Whisper model for local recognition. Closed-source web tool; review recognition errors and copy or download text before closing the tab.
- [YazSes](https://github.com/MSKazemi/yazses) - Free, open-source offline dictation for Linux, macOS, and Windows. Hold-to-talk rather than always-listening, so the speaker decides when recognition starts and stops; includes a dysfluency-friendly mode intended for stuttered and dysarthric speech. Runs entirely on-device, useful for RSI and privacy-sensitive work.

### Speech and AAC

Augmentative and alternative communication (AAC) apps, devices and resources, voice banking, and tools for people with speech disabilities. The next section covers symbols and communication boards.

- [AAC Board AI](https://github.com/shayc/aac-board-ai) - Free AAC web app for symbol-based communication that runs with no account or server, with keyboard navigation, one- or two-switch scanning, 35 interface languages and Open Board Format import and export. Boards cannot be edited in the app, and the optional on-device sentence suggestions need experimental flags in desktop Chrome or Edge. Open source (MIT).
- [AAC Institute](https://aacinstitute.org/) - Evidence-based information on AAC for clinical practice, research and education.
- [AAC Language Lab](https://aaclanguagelab.com) - PRC-Saltillo's language-development resources for AAC users and support teams, with selected free lesson plans, activities and [resource downloads](https://aaclanguagelab.com/resources?free=1); full access is $19.95/year. The company also has a [resource library for families and caregivers](https://prc-saltillo.com/caregivers).
- [AAC: Low-Cost Voice & Gesture Recognition](https://github.com/wilmerjoseperezorozco-dev/aac-voz-gestos-bajo-costo) - Research prototype that trains a personal voice and gesture classifier from as few as 10 samples per word, for people with motor speech disorders such as dysarthria and apraxia. Works offline with no special hardware. Open source (MIT).
- [Accent AAC Devices](https://prc-saltillo.com/device/accent) - PRC-Saltillo speech generating devices with touch, switch, head and eye tracking access, including Unity and LAMP Words for Life vocabularies.
- [ASHA: augmentative and alternative communication](https://www.asha.org/practice-portal/professional-issues/augmentative-and-alternative-communication/) - American Speech-Language-Hearing Association practice portal on AAC assessment and intervention.
- [AssistiveWare Learn AAC](https://www.assistiveware.com/learn-aac) - AssistiveWare's free articles and guides for families and professionals supporting AAC users.
- [AssistiveWare Proloquo](https://www.assistiveware.com/products/proloquo) - Symbol-based AAC app for iOS from AssistiveWare; the earlier [Proloquo2Go](https://www.assistiveware.com/products/proloquo2go) has customizable vocabulary and natural voices.
- [AsTeRICS Grid](https://grid.asterics.eu/) - Web-based AAC communicator and board editor that works offline in the browser, with ARASAAC symbols and touch, switch, head or eye tracking access. Open source (AGPL-3.0).
- [BridgeAAC](https://bridgeaac.org/) - Free AAC web app that speaks sentences built from picture buttons, with on-device neural voices, original symbols, ready-made core vocabulary boards and .ce and OBF/OBZ import and export. Works offline once installed on iPad, iPhone, Android, Chromebook or a computer, with no account or tracking; optional ARASAAC symbol search and online voices send words to outside services. Open source (MIT).
- [Cboard](https://www.cboard.io/) - Free, open-source symbol-based communication board for the web and mobile.
- [Cognixion Axon-R](https://www.cognixion.com/) - Non-invasive brain-computer interface headset combining EEG with augmented reality so people with ALS and other severe motor impairments can select words; a research device in clinical trials, not cleared for clinical use.
- [Communicator](https://ecksquad.github.io/communicator2/) - Free browser-based gesture-to-speech app: the camera turns head movements, blinks, and hand gestures into customizable spoken phrases, or plays recordings of the user's own voice. All processing on-device, no install or account required, available in seven languages. Open source (MIT).
- [CoughDrop](https://www.mycoughdrop.com/) - Cloud-based AAC app that syncs communication boards across devices; the source code is open (AGPL-3.0).
- [Grid 3](https://smartboxaac.com/ukie/grid-software/) - Smartbox AAC software for Windows with symbol and text communication, environmental control and computer access by touch, eye gaze or switch; also sold on the dedicated [Grid Pad](https://smartboxaac.com/ukie/grid-pad-overview/) communication aid. Free trial, then paid.
- [ISAAC](https://isaac-online.org/english/home/) - The International Society for Augmentative and Alternative Communication offers a [public collection of AAC webinars](https://isaac-online.org/english/webinars/archived-webinars/), including sessions on visual scene displays and working with families remotely. Most recordings require membership.
- [Jabbla Mind Express](https://www.jabbla.co.uk/mind-express/) - Jabbla UK’s guide to AAC software with symbol and text communication, eye gaze access and environmental control.
- [JAN: voice amplification](https://askjan.org/solutions/Voice-Amplification.cfm) - Job Accommodation Network guide to voice amplifiers for people with weak or tiring voices.
- [LAMP Words for Life](https://lampwflapp.com/) - Paid AAC app for iOS built on a motor planning approach to language; a separate Discover app provides a 30-day trial.
- [Look to Speak](https://play.google.com/store/apps/details?id=com.androidexperiments.looktospeak) - Free Android app that lets people choose pre-written phrases by glancing left, right or up, then speaks them aloud, with no eye tracker needed.
- [NovaChat](https://prc-saltillo.com/device/novachat) - PRC-Saltillo speech generating device with vocabulary options, word prediction and customizable layouts.
- [OpenAAC](https://www.openaac.org) - Community-driven initiative for free, open standards and tools in AAC.
- [Personal Voice](https://support.apple.com/en-us/104993) - Built-in iPhone, iPad and Mac feature that creates a synthesized voice that sounds like you from recorded phrases, for use with Live Speech and AAC apps. Generated on the device.
- [Proloquo4Text](https://www.assistiveware.com/products/proloquo4text) - Text-based AAC app for iOS from AssistiveWare, with word prediction and natural voices. One-time purchase.
- [Shirley Ryan AbilityLab: AAC resources](https://www.sralab.org/lifecenter/resources/listing-augmentative-and-alternative-communication) - Listing of AAC blogs, websites and books.
- [SilentVoice](https://github.com/blaite164/SilentVoice-TTS) - Free Windows text-to-speech app for non-verbal users and people with speech disabilities, routing typed speech into voice calls, games and streams (routing into calls requires a separate virtual audio cable driver). Requests administrator rights by default, though it can run without them. Runs offline with local CPU/GPU voice models and optional local LLM typo correction; optional cloud TTS and LLM providers send text to external services and may require API keys or paid tiers. Open source (GPL-3.0).
- [TD Snap](https://us.tobiidynavox.com/pages/td-snap) - Tobii Dynavox AAC app with Picture Communication Symbols, page sets such as Core First and Motor Plan, and touch, eye gaze or switch access. Free trial, then subscription.
- [Team Gleason](https://teamgleason.org/) - U.S. nonprofit that provides communication devices, eye trackers and other technology to people living with ALS.
- [Tobii Dynavox I-Series](https://us.tobiidynavox.com/pages/td-i-series) - Eye-tracking speech generating devices for people with ALS, cerebral palsy and other conditions that affect speech and movement.
- [Voiceitt](https://www.voiceitt.com/) - Speech recognition trained on each user's own speech, so people with dysarthria and other non-standard speech can dictate text and control smart devices. Paid subscription.

### AAC symbols and communication boards

- [ARASAAC](https://arasaac.org/) - Aragonese portal of AAC with free pictograms, software and resources for making AAC materials. Pictograms use CC BY-NC-SA 4.0, with attribution and noncommercial reuse requirements.
- [Boardmaker](https://us.tobiidynavox.com/pages/boardmaker-7) - Paid Tobii Dynavox software for designing and printing symbol-based communication materials. The product page also links to printable AAC activities and books.
- [Global Symbols](https://globalsymbols.com/) - Free symbol library and board builder with AAC symbol sets localized for different cultures and languages.
- [Open Board Format](https://www.openboardformat.org/) - Open specification for moving AAC communication boards and linked board sets between applications using OBF and OBZ files, with documentation, validation and conversion tools. Supporting website and tools are open source (MIT).
- [OpenSymbols](https://www.opensymbols.org/) - Searchable collection of AAC symbol sets for building communication boards. Licenses vary by set, including noncommercial restrictions; check the license for the symbols you use.
- [ParticiPics](https://www.aphasia.ca/participics/) - Free searchable library of pictographs from the Aphasia Institute for conversations with people who have aphasia. A free Community Hub account is required, and the institute asks for credit in published materials.
- [Widgit symbols](https://www.widgit.com/products/inprint/) - Paid InPrint software for creating printable materials with Widgit symbols.

### Cognitive and learning

- [Alzheimer's Society: memory loss](https://www.alzheimers.org.uk/about-dementia/stages-and-symptoms/dementia-symptoms/memory-loss) - Practical strategies and aids for living with memory loss.
- [Bold-Start Reader](https://dimastoolbox.com/bionic-reading) - Free web tool that bolds the first part of every word in pasted text or a PDF, EPUB, FB2 or DOCX file and exports it as PDF, EPUB, FB2, DOCX or HTML for e-readers; EPUB-to-EPUB keeps the cover and images with their alt text. A reading preference some people find easier to focus on, not a proven speed or comprehension aid. Runs in the browser with no account, and files are not uploaded.
- [Calm Chat](https://chromewebstore.google.com/detail/calm-chat-readable-chat-f/gkjgahmigjbjbfbpajfannaaofcobfak) - Browser extension that makes Twitch and Kick live chat easier to read, with still emotes, a slower pace, high contrast, OpenDyslexic and screen reader support. Free and open source (MIT).
- [Kurzweil 3000](https://www.kurzweiledu.com/) - Reading and writing support software for students with learning disabilities, on the web, Windows, Mac and iPad.
- [LDRFA assistive technology tools](https://www.ldrfa.org/assistive-technology-tools/) - Learning Disabilities Resources Foundation Action's list of assistive tools and apps for people with learning disabilities.
- [OpenDyslexic](https://opendyslexic.org/) - Free typeface with distinctive letter shapes, intended as a reading preference for some people with dyslexia; it is not a treatment or a guaranteed reading improvement.
- [ReadSpeaker](https://www.readspeaker.com/) - Text-to-speech products for reading support on websites, documents and learning platforms.
- [ReCalibri](https://lukesteuber.com/downloads/recalibri/) - Free browser extension that swaps Times New Roman for more readable fonts, including Calibri, Open Sans and OpenDyslexic. [Source](https://github.com/lukeslp/recalibri).
- [Safari Reader](https://support.apple.com/guide/safari/hide-distractions-when-reading-sfri32632/mac) - Safari's reading view that removes ads, navigation and other distractions from articles.
- [SimpleMind](https://simplemind.eu/) - Mind-mapping app for organizing thoughts and ideas visually.

### Neurodiversity

- [Autism accessibility guidelines](https://hassellinclusion.com/blog/autism-accessibility-guidelines-resource/) - Hassell Inclusion's design guidance for sensory and other access needs of autistic people.
- [Autism crisis communication cards](https://www.maskedbutaware.nl/en/tools/crisis-mode) - Free, phone-friendly communication support for moments when sensory overload makes speaking difficult. Available in English and Dutch without tracking; printable templates are [open source](https://github.com/maskedbutaware/autism-crisis-communication-cards).
- [Carol Gray Social Stories](https://carolgraysocialstories.com/) - Short structured stories that describe social situations, developed for autistic people.
- [Dopastep](https://dopastep.com/) - Body doubling in live focus rooms: break a task into small steps, then work alongside other people in synced focus and break cycles. Free room access and limited monthly task breakdowns; no camera or booking.
- [Focusmate](https://www.focusmate.com/) - Virtual coworking platform that pairs users for live, focused work sessions using body doubling.
- [Goblin.tools](https://goblin.tools/) - Collection of small, single-task tools built on a large language model for people who find certain tasks overwhelming, including task breakdown and tone checking. Free on the web; outputs can be wrong.
- [How to ADHD](https://www.youtube.com/@HowtoADHD) - YouTube channel by Jessica McCabe, who has ADHD, explaining ADHD research and practical strategies in short videos.
- [Neurodiversity Design System](https://neurodiversity.design/) - Design principles for typography, color, layout and interaction aimed at neurodivergent users, including people with dyslexia, autism and ADHD.
- [Structured](https://structured.app/) - Visual day planner app with a timeline-based interface, particularly helpful for individuals with time blindness.
- [Tiimo](https://www.tiimoapp.com/) - Visual planner for iOS, Android and web designed with neurodivergent people, with timelines, visual timers and routines; free tier with subscription.
- [Time Timer](https://www.timetimer.com/) - Visual countdown timers that show time passing, helpful for time blindness.
- [ZeroLoginFocus](https://zerologinfocus.com/) - Free ADHD focus tools that run in the browser with no login or signup, including a task breaker, visual timer, dopamine menu and voice brain dump. Your data stays on the device, apart from anonymous aggregate analytics and the browser's own speech recognition service used by the voice tool.

## Gaming

- [AbleGamers Charity](https://ablegamers.org/) - Nonprofit that creates opportunities for players with disabilities through grants, custom setups, and the Player Panels program.
- [Can I Play That?](https://caniplaythat.com/) - Disability-led game accessibility review site, covering new releases with detailed breakdowns of accessibility features.
- [Eye Gaze Games](https://www.eyegazegames.com/) - Free browser games from SpecialEffect with adjustable target sizes and support for eye tracking, a mouse, a joystick or one or two switches.
- [Game Accessibility Guidelines](https://gameaccessibilityguidelines.com/) - Straightforward reference for inclusive game design, with actionable guidance for developers.
- [Makers Making Change](https://www.makersmakingchange.com/) - Open-source assistive switches, joysticks, and accessories designed to work with adaptive controllers, offering affordable and customizable options.
- [Microsoft Accessible Games Initiative Tags](https://developer.microsoft.com/en-us/games/articles/2025/07/accessible-games-initiative-tags-now-available/) - Accessibility feature tags for Xbox games, letting players know before purchase what accessibility features a game includes.
- [PlayStation Access Controller](https://www.playstation.com/en-us/accessories/access-controller/) - A highly customizable controller kit for the PS5, allowing gamers with disabilities to create personalized controller layouts.
- [Xbox Adaptive Controller](https://www.xbox.com/en-US/accessories/controllers/xbox-adaptive-controller) - Microsoft's controller for Xbox and PC with large programmable buttons and ports for external switches. The one-handed [Xbox Adaptive Joystick](https://news.xbox.com/en-us/2024/10/02/xbox-gaming-disability-community-accessibility-2024/), released in 2025, works on its own or with it.

## Built environment and maps

Accessible buildings, housing, public spaces and mapping.

- [A11yJSON](https://a11yjson.org) - Open data schema from Sozialhelden for describing the accessibility of physical places, such as entrances and toilets, in a machine-readable way. Open source (MIT).
- [Accessibility Cloud](https://www.accessibility.cloud/) - Sozialhelden's open data exchange for place accessibility data, based on A11yJSON.
- [AccessNow](https://accessnow.com/) - Crowd-sourced app and map that rates the accessibility of places.
- [ADA Accessibility Standards (Access Board)](https://www.access-board.gov/ada/) - U.S. Access Board's ADA accessibility guidelines and standards for buildings and facilities, with technical guides.
- [ADA Standards for Accessible Design](https://www.ada.gov/law-and-regs/design-standards/) - Department of Justice standards for making buildings and facilities physically accessible.
- [City of Vaughan Inclusive Design Standards (PDF)](https://www.vaughan.ca/sites/default/files/Vaughan%20IDS_Final%20%28Aug%2010%202020%29.pdf?file-verison=1680739200052) - City of Vaughan's inclusive design standards for municipal buildings and spaces (PDF).
- [Inclusive Design Standards](https://thekelsey.org/learn-center/design-standards/) - The Kelsey's standards for inclusive housing design, with more than 300 elements covering design and operations.
- [National Public Toilet Map (Australia)](https://toiletmap.gov.au/) - Free map of public toilets and adult changing facilities, with access features, opening hours and key requirements where reported.
- [OpenStreetMap: Key:wheelchair](https://wiki.openstreetmap.org/wiki/Key:wheelchair) - OpenStreetMap's tagging guidance for recording wheelchair accessibility of places.
- [Project Sidewalk](https://makeabilitylab.cs.washington.edu/project/sidewalk/) - University of Washington project for mapping sidewalk accessibility problems from street-level imagery. Includes the research and links to the tool.
- [The principles of inclusive design](https://www.designcouncil.org.uk/fileadmin/uploads/dc/Documents/the-principles-of-inclusive-design.pdf) - Design Council and CABE guide (PDF) to inclusive design principles for buildings and places.
- [Touch Mapper](https://touch-mapper.org/) - Free service that creates 3D-printable or embossable tactile maps from OpenStreetMap data.
- [Wheelmap](https://wheelmap.org/) - Crowd-sourced map of wheelchair accessibility built on OpenStreetMap, from the Berlin nonprofit Sozialhelden.

## Learning

### Courses and training

- [A11y Collective](https://www.a11y-collective.com/) - Online web accessibility courses for designers, developers and content creators, with a free introductory course.
- [Accessible and inclusive design patterns](https://ixdf.org/master-classes/accessible-and-inclusive-design-patterns) - Interaction Design Foundation master class by Vitaly Friedman on design guidelines and patterns for inclusive, accessible design.
- [Accessible Campus educator's toolkit](https://accessiblecampus.ca/tools-resources/educators-tool-kit/) - Ontario guidelines and tips for making courses and teaching more accessible.
- [Deque University](https://dequeuniversity.com/) - Deque's online courses on web accessibility, WCAG, ARIA and accessible documents. Free for people with disabilities.
- [Digital Accessibility Foundations](https://www.w3.org/WAI/courses/foundations-course/) - Free, self-paced W3C WAI course on edX for technical and non-technical learners, with an optional paid certificate.
- [eCampusOntario digital accessibility resources](https://accessibility.ecampusontario.ca/accessibility/resources/) - Repository of digital accessibility resources for educators.
- [Microsoft Learn: Accessibility Fundamentals](https://learn.microsoft.com/training/paths/accessibility-fundamental/) - Free learning path of about three hours covering disability and assistive technology, WCAG principles, accessible Microsoft 365 content and testing.
- [Section508.gov accessibility training](https://www.section508.gov/training/) - Free U.S. government courses, tools and events on Section 508, procurement, testing and accessible content.
- [Teach Access](https://www.teachaccess.org/) - Collaboration between universities and tech companies that helps teach accessibility in higher education, with free curriculum resources.
- [web.dev: Learn Accessibility](https://web.dev/learn/accessibility) - Free course by Carie Fisher on Google's web.dev covering ARIA, structure, focus, color, forms, media and testing, with a short assessment per module.
- [WebAIM Accessibility Training](https://webaim.org/services/training/) - Paid live online training from WebAIM on accessibility principles and techniques; its free articles are listed under Start here.

### Certification

- [DHS Trusted Tester](https://www.section508.gov/test/trusted-tester/) - U.S. Department of Homeland Security training and certification in a repeatable manual test process for Section 508 web conformance.
- [IAAP CPACC](https://www.accessibilityassociation.org/cpacc) - Certified Professional in Accessibility Core Competencies, IAAP's foundational certification covering disabilities, universal design, standards and laws. IAAP also offers WAS (web) and ADS (documents). Paid exams; the linked overview is free.
- [NVDA Expert Certification](https://certification.nvaccess.org/) - Free online exam from NV Access on working knowledge of the NVDA screen reader; a listed certificate costs extra.

### Books

- [Accessibility for Everyone by Laura Kalbag](https://accessibilityforeveryone.site/) - Laura Kalbag (A Book Apart, 2017). Introduction to disability, laws and guidelines, and how to plan, evaluate and test accessible design. Paid book.
- [Agile Accessibility Handbook](https://accessibility.deque.com/agile-accessibility-handbook) - Dylan Barrell (Amplify, 2020). Short guide to building accessibility into agile teams at scale. Free PDF and EPUB; registration required.
- [Design for Real Life](https://dfrlbook.com/) - Eric Meyer and Sara Wachter-Boettcher (A Book Apart, 2016). Designing for people in stress or crisis instead of idealized users. Free to read online.
- [Design Justice](https://doi.org/10.7551/mitpress/12255.001.0001) - Sasha Costanza-Chock (MIT Press, 2020). The case for design practices led by marginalized communities. Free open access edition.
- [Inclusive Design Patterns](https://shop.smashingmagazine.com/printed-books/inclusive-front-end-design-patterns/) - Heydon Pickering (Smashing Media, 2016). Front-end techniques for building accessible, inclusive interfaces from the start. Paid book.

### Podcasts and video

- [Accessibility Craft Podcast](https://accessibilitycraft.com/) - Podcast on web accessibility, including recordings from the WordPress Accessibility Meetup.
- [Blind Abilities](https://blindabilities.com/) - Podcast by blind hosts on assistive technology, employment and independent living.
- [Carrie on Accessibility](https://www.youtube.com/@carrieonaccessibility) - YouTube channel with tutorials and discussion of accessibility from a blind user's perspective.
- [Disability Visibility Project](https://disabilityvisibilityproject.com/) - Alice Wong's online community for disability media and culture, including the archive of the Disability Visibility podcast.
- [Double Tap](https://doubletaponair.com/) - Daily show and podcast from AMI-audio on assistive technology news and reviews from the perspective of blind and partially sighted people.
- [Reid My Mind Radio](https://reidmymind.com/) - Thomas Reid's podcast of conversations with people with disabilities, many of them blind or low vision.

### Newsletters and blogs

- [Adrian Roselli](https://adrianroselli.com/) - Detailed, test-backed posts on HTML, ARIA, WCAG and screen reader behavior.
- [Axess Lab](https://axesslab.com/) - Plain-language articles on accessibility, many based on research with disabled users.
- [Ben Myers](https://benmyers.dev/) - Approachable explainers on the accessibility tree, semantics and assistive technology.
- [Eric Bailey](https://ericwbailey.website/) - Essays on inclusive design, accessibility culture and the ethics of building for the web.
- [GOV.UK accessibility blog](https://accessibility.blog.gov.uk/) - UK Government Digital Service posts on accessibility regulations, monitoring and research with disabled users.
- [Heydon Pickering](https://heydonworks.com/) - Writing and videos on inclusive interface design.
- [Hidde de Vries](https://hidde.blog/) - Posts on accessibility standards, authoring tools and the web platform.
- [Kitty Giraudel](https://kittygiraudel.com/) - Practical posts on accessible components and front-end engineering.
- [Lainey Feingold](https://www.lflegal.com/) - Disability rights lawyer's blog and legal updates on digital accessibility laws, settlements and structured negotiation.
- [Manuel Matuzović](https://www.matuzo.at/blog/) - Short, frequent posts on HTML, CSS and accessibility.
- [Microsoft Accessibility Blog](https://blogs.microsoft.com/accessibility/) - Microsoft's announcements on accessibility features, research, training and inclusive hiring.
- [Sara Soueidan](https://www.sarasoueidan.com/blog/) - In-depth articles on accessible front-end development, SVG and CSS.
- [Sarah Higley](https://sarahmhigley.com/) - Articles on complex ARIA widgets such as comboboxes, grids and tooltips, with test results.
- [Scott O'Hara](https://www.scottohara.me/) - Posts on ARIA, HTML semantics and accessible components from an HTML and ARIA specification editor.
- [Tink](https://tink.uk/) - Léonie Watson's writing on screen readers, web standards and accessibility.
- [Vispero blog (formerly TPGi)](https://vispero.com/resources/category/blog/) - Technical posts from Vispero's accessibility engineers, formerly the TPGi blog, on ARIA, testing and browser and assistive technology support.
- [Web Axe](https://www.webaxe.org/) - Dennis Lembree's long-running blog and resource lists on web accessibility practice.
- [WebAIM blog](https://webaim.org/blog/) - WebAIM's posts, including the annual WebAIM Million report and screen reader user surveys.

## Community

### Disability organizations

Organizations run by, or representing, disabled people.

- [AbilityNet](https://abilitynet.org.uk/) - UK charity that helps disabled people of all ages use technology.
- [Accessible Community](https://accessiblecommunity.org/) - Nonprofit led by disabled people and caregivers. Its free [ta11y learning library](https://www.ta11y.org/en/learning/) covers inclusive language, page structure and image accessibility.
- [American Association of People with Disabilities](https://www.aapd.com/) - National disability-led, cross-disability rights organization in the United States.
- [American Council of the Blind](https://www.acb.org/) - Membership organization of blind and low-vision people in the United States, with an active audio description project.
- [American Foundation for the Blind](https://www.afb.org/) - U.S. nonprofit with research, policy work and resources on blindness and low vision.
- [Autistic Self Advocacy Network](https://autisticadvocacy.org/) - Nonprofit run by and for autistic people, publishing policy resources, toolkits and Easy Read materials.
- [Autistic Women & Nonbinary Network](https://awnnetwork.org/) - Autistic-led nonprofit supporting autistic women, girls, nonbinary and gender-diverse people.
- [Bazelon Center: disability rights organizations](https://www.bazelon.org/resource-library/disability-rights-organizations/) - Directory of disability rights organizations.
- [British Deaf Association](https://bda.org.uk/) - Deaf-led UK charity campaigning for British Sign Language rights.
- [Canadian Accessibility Network](https://www.can-rca.ca/communities-of-practice/) - Canadian network that brings members together to drive accessibility forward.
- [CommunicationFIRST](https://communicationfirst.org/) - Organization led by people who use AAC, advocating for the rights of people who cannot rely on speech.
- [Disability Rights Education & Defense Fund](https://dredf.org/) - National disability civil rights law and policy center directed by disabled people.
- [Disability Rights UK](https://www.disabilityrightsuk.org/) - UK organization led by disabled people, working on policy, rights advice and campaigns.
- [European Disability Forum](https://www.edf-feph.org/) - Umbrella organization of persons with disabilities in Europe, active on the European Accessibility Act and EU policy.
- [G3ict](https://g3ict.org/) - Global Initiative for Inclusive ICTs, an advocacy initiative launched with the UN to promote digital accessibility.
- [Hadley](https://hadleyhelps.org/) - Free workshops, podcasts and discussion groups for adults adjusting to vision loss.
- [Hearing Loss Association of America](https://www.hearingloss.org/) - Consumer organization run by and for people with hearing loss, focused on captioning, hearing technology and policy.
- [Inclusion International](https://inclusion-international.org/) - Global network of people with intellectual disabilities and their families.
- [International Disability Alliance](https://www.internationaldisabilityalliance.org/) - Global alliance of organizations of persons with disabilities that engages with the UN on implementing the CRPD.
- [Knowbility](https://knowbility.org/) - Nonprofit working to make technology accessible to people with disabilities, through training, testing and events.
- [National Association of the Deaf](https://nad.org/) - Civil rights organization of, by and for deaf and hard-of-hearing people in the United States.
- [National Council on Independent Living](https://ncil.org/) - Cross-disability membership organization representing Centers for Independent Living in the United States.
- [National Disability Rights Network](https://www.ndrn.org/) - Membership organization for the Protection and Advocacy Systems and Client Assistance Programs in each U.S. state and territory.
- [National Federation of the Blind](https://nfb.org/) - U.S. organization offering [free white canes and NFB-NEWSLINE](https://nabslink.org/national-federation-blind-programs). Blind people in the 50 states, D.C. and Puerto Rico can request a cane, and people with print disabilities can sign up for free news in audio and braille.
- [National Organization on Disability](https://nod.org/) - Works with companies to assess and improve disability inclusion practices.
- [People with Disability Australia](https://pwd.org.au/) - Australian cross-disability rights organization led by people with disability.
- [RNIB](https://www.rnib.org.uk/) - UK charity with [assistive technology guides](https://www.rnib.org.uk/living-with-sight-loss/assistive-aids-and-technology/) for blind and partially sighted people. Learn how to magnify a screen, choose a phone or tablet, or use apps for reading and navigation.
- [Sightsavers](https://www.sightsavers.org/) - International organization working to eliminate avoidable blindness and advance disability rights.
- [Sins Invalid](https://sinsinvalid.org/) - Disability justice performance project and collective led by disabled people of color.
- [The Arc](https://thearc.org/) - Promotes and protects the human rights of people with intellectual and developmental disabilities.
- [Vestibular Disorders Association](https://vestibular.org/) - Patient organization for people with vestibular disorders, with information on motion triggers that matters for animation and reduced-motion design.
- [Vision Australia](https://www.visionaustralia.org/) - Australia's largest provider of blindness and low vision services.
- [World Blind Union](https://wbu.ngo/) - International organization representing blind and partially sighted people.
- [World Federation of the Deaf](https://wfdeaf.org/) - International federation of national Deaf associations, advocating for sign language rights.

### Professional communities

- [A11y Book Club](https://www.a11ybookclub.com/) - Community book club that reads and discusses accessibility books.
- [AppleVis](https://www.applevis.com/) - Community site for blind and low-vision users of Apple products, with app reviews, guides and forums.
- [International Association of Accessibility Professionals](https://www.accessibilityassociation.org/) - Professional association for accessibility practitioners, with certifications, chapters and events.
- [r/accessibility](https://www.reddit.com/r/accessibility/) - Reddit community for digital accessibility questions, career advice and news.
- [WebAIM discussion list](https://webaim.org/discussion/) - Long-running email list for discussing web accessibility.

### Events and conferences

- [Accessing Higher Ground](https://accessinghigherground.org/) - Conference on accessible media, universal design and assistive technology in higher education.
- [AHEAD Conference](https://www.ahead.org/events-programming/conferences) - Annual conference of the Association on Higher Education And Disability.
- [ATIA Conference](https://www.atia.org/conference/) - Assistive Technology Industry Association's annual conference.
- [axe-con](https://www.deque.com/axe-con/) - Free virtual digital accessibility conference from Deque for beginners through advanced practitioners.
- [Beyond Limits](https://beyondlimitscanada.ca/) - Annual Canadian conference on diversity and accessibility.
- [Closing The Gap Assistive Technology Conference](https://www.closingthegap.com/) - Assistive technology conference and professional development platform.
- [CSUN Assistive Technology Conference](https://www.csun.edu/cod/conference) - Annual conference on assistive technology research and practice, held by California State University, Northridge.
- [DigitalA11Y: accessibility conferences and events](https://www.digitala11y.com/accessibility-conferences-events/) - Curated list of accessibility conferences, events and meetups.
- [Disability:IN Global Conference & Expo](https://www.disabilityin.org/conference) - Global corporate disability inclusion conference.
- [Global Accessibility Awareness Day](https://accessibility.day/) - Annual day, on the third Thursday of May, for talking, thinking and learning about digital access and inclusion.
- [IAAP accessibility conferences](https://www.accessibilityassociation.org/event-category/a1AIV00000IFhyn2AD/accessibility-conferences) - Dated calendar of accessibility and assistive technology conferences kept by the International Association of Accessibility Professionals, split into upcoming and past events with a short description of each.
- [Inclusive Design 24](https://inclusivedesign24.org/) - Free 24-hour online event on inclusive design, with past talks available to watch.
- [M-Enabling Summit](https://www.m-enabling.com/) - Conference on accessible and assistive technology for older adults and users of all abilities.
- [Sight Tech Global](https://sighttechglobal.com/) - Free virtual conference on AI and assistive technology for blind and low-vision people.
- [The AIDC Accessible and Inclusive Design Conference](https://www.theaidc.com/) - Virtual conference on accessible and inclusive learning environments.
- [Web for All (W4A)](https://www.w4a.info/) - Annual research conference on web accessibility.
- [WordPress Accessibility Day](https://wpaccessibility.day/) - Free 24-hour online conference on accessibility in WordPress and the wider web, with recordings published afterward.
- [Zero Project Conference](https://zeroproject.org/) - Annual conference at the UN in Vienna on innovative practices and policies for disability inclusion worldwide.

## Research and data

### Journals and proceedings

Article access varies: some venues mix open-access articles with subscription content.

- [ACM Transactions on Accessible Computing](https://dl.acm.org/journal/taccess) - ACM journal on computing and accessibility research.
- [arXiv accessibility research report](https://info.arxiv.org/about/accessibility_research_report.html) - arXiv's report on accessibility barriers in research papers and approaches to making scientific content accessible.
- [ASSETS proceedings](https://dl.acm.org/conference/assets) - Proceedings of the ACM SIGACCESS Conference on Computers and Accessibility.
- [Assistive Technology Outcomes and Benefits](https://www.atia.org/atobcurrentvolume/) - Journal focused on the outcomes and benefits of assistive technologies for individuals with disabilities.
- [Disability and Rehabilitation: Assistive Technology](https://www.tandfonline.com/journals/iidt20) - Journal focusing on the application of technology to improve individual functioning and quality of life.
- [Disability Studies Quarterly](https://dsq-sds.org/) - An academic journal on disability studies.
- [International Journal of Human–Computer Interaction](https://www.tandfonline.com/toc/hihc20/current) - Research journal on human-computer interaction, including accessibility.
- [Journal of Accessibility and Design for All](https://www.jacces.org/index.php/jacces) - Multidisciplinary journal that publishes theoretical and empirical research on accessibility.
- [Journal of Disability Research](https://www.scienceopen.com/collection/e1e3fd98-e818-47dc-a396-69009efa34e7) - Open-access disability research journal with CC BY 4.0 articles. Free to read; author publication charges apply, with eligibility-based waivers and discounts.
- [Journal of Enabling Technologies](https://www.emerald.com/insight/publication/issn/2398-6263) - Peer-reviewed journal formerly titled *Journal of Assistive Technologies*, covering technologies that support independence and participation.
- [Journal of Postsecondary Education and Disability](https://www.ahead.org/ahead-resources/written-resources/jped) - Peer-reviewed journal on disabled college students and disability services in higher education.
- [Journal of Special Education Technology](https://journals.sagepub.com/home/jst) - Journal focusing on technology used in special education.
- [Journal on Technology & Persons with Disabilities](https://www.csun.edu/cod/journal) - Open-access proceedings from the journal track of the CSUN Assistive Technology Conference, with links to current and previous volumes.
- [Review of Disability Studies](https://rdsjournal.org/index.php/journal) - A peer-reviewed, open-access academic journal providing an international forum for disability studies.
- [Taylor & Francis Online Disability & Society](https://www.tandfonline.com/journals/cdso20) - A disability studies journal focusing on human rights, discrimination, and policy.
- [Technology and Disability](https://journals.sagepub.com/home/tad) - AAATE's journal on assistive technology devices and services, now hosted by Sage. Articles mix open access and subscription access.
- [Universal Access in the Information Society](https://dblp.org/db/journals/uais/index.html) - Browse the journal’s volumes and articles on accessible technology and universal access in the dblp bibliography.

### Data and statistics

- [Accessibility Atlas](https://github.com/data-poems/accessibility-atlas-dataset) - A collection of 62 datasets on disability demographics, employment, assistive technology usage, and web accessibility compliance.
- [Accessibility audit findings: 90 audits](https://complicorp.com/research/accessibility-audit-findings-study) - CompliCorp's analysis of 10,743 findings from its archive of 90 audit workbooks (2021 to 2026), mostly from manual testing, with counts by WCAG success criterion. The sample isn't random, one row isn't one unique defect, and the raw data isn't published; the company sells audits.
- [Annual Disability Statistics Collection](https://www.researchondisability.org/annual-disability-statistics-collection) - A collection of tools and reports offering over 16 years of disability statistics.
- [BFSG study 2026](https://bfsgradar.de/studie/bfsg-studie-2026) - Automated accessibility analysis of 60 of 100 selected German shops and booking portals, up to five pages each, with findings by barrier and industry; blocked or insufficient sites were excluded. In German, from a paid monitoring vendor, with CC BY 4.0 aggregate CSVs and a separate 179-shop comparison by shop system; results do not establish legal compliance.
- [Disability and Health Data System (DHDS)](https://dhds.cdc.gov/) - State-level data on adults with disabilities from the CDC.
- [EU Accessibility Mapping](https://github.com/sergordienko/eu-accessibility-mapping) - Open MIT dataset (JSON + CSV) crosswalking every WCAG 2.x A/AA success criterion to EN 301 549, the EU Accessibility Act, and Germany's BFSG, documenting the harmonized-standard chain that grants presumption of conformity.
- [The WebAIM Million](https://webaim.org/projects/million/) - WebAIM's annual automated accessibility analysis of the home pages of the top one million websites.
- [Web Almanac: accessibility](https://almanac.httparchive.org/en/2025/accessibility) - HTTP Archive's annual report on the state of the web, with a chapter measuring accessibility across millions of sites.
- [WebAIM Screen Reader User Survey](https://webaim.org/projects/screenreadersurvey10/) - Results of WebAIM's survey of screen reader users' preferences and habits; the tenth survey ran from December 2023 to January 2024.

## Contributing

Contributions are welcome: new resources, broken-link reports, better descriptions and ideas for organizing the list. Please read the [contribution guidelines](CONTRIBUTING.md) first, check the resource isn't already listed, and add it to the section where people would look for it.

Released under [CC0 1.0](LICENSE).
