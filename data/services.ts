import { type Service } from "./types"

export const services: Service[] = [
  {
    id: "ecommerce",
    name: "Ecommerce Store Setup",
    slug: "ecommerce",
    shortDescription:
      "We build high-converting online stores on Shopify and WooCommerce — designed for Pakistani buyers, optimized for conversions, and ready to scale from day one.",
    headline: "Launch an Online Store That Actually Sells",
    heroSubtext:
      "Most ecommerce stores in Pakistan fail because they look like templates and convert like brochures. We build stores engineered for trust, speed, and repeat purchases.",
    icon: "ShoppingCart",
    problem: {
      title: "Why Most Pakistani Ecommerce Stores Struggle",
      description:
        "The Pakistani ecommerce market is growing fast, but most new stores fail within the first year. The problem is rarely the product — it is the experience. Slow load times on 3G connections, no COD integration, weak product pages, and zero trust signals mean customers bounce before they ever reach checkout.",
      painPoints: [
        "Store takes 8+ seconds to load on mobile — losing 70% of Pakistani traffic that browses on budget smartphones",
        "No Cash on Delivery integration, which accounts for over 65% of all ecommerce transactions in Pakistan",
        "Generic product pages with no trust signals — no reviews, no guarantees, no social proof",
        "No abandoned cart recovery — losing thousands in revenue every month to drop-offs",
        "Platform confusion: stuck between Shopify, WooCommerce, and Daraz with no clear strategy for which fits your business model",
      ],
    },
    solution: {
      title: "A Store Built for How Pakistanis Actually Shop",
      description:
        "We do not just set up a store — we engineer a complete buying experience. Every element, from product page layout to checkout flow, is designed around Pakistani consumer behavior: mobile-first browsing, COD preference, WhatsApp-driven customer service, and price sensitivity.",
      highlights: [
        "Mobile-first design optimized for low-bandwidth connections across Pakistan",
        "Full COD integration with courier partners like Leopards, TCS, and BlueEx",
        "Conversion-optimized product pages with local trust signals and urgency triggers",
        "Abandoned cart recovery via WhatsApp and SMS — not just email",
        "Payment gateway setup: JazzCash, EasyPaisa, and bank transfers alongside international cards",
      ],
    },
    deliverables: [
      {
        title: "Custom Store Design & Development",
        description:
          "A fully responsive Shopify or WooCommerce store with custom theme, branded design system, and up to 50 product listings with optimized descriptions and imagery.",
      },
      {
        title: "Payment & Logistics Integration",
        description:
          "Complete setup of JazzCash, EasyPaisa, bank transfers, COD, and courier API integrations with automated order tracking.",
      },
      {
        title: "Conversion Optimization Kit",
        description:
          "Abandoned cart flows, exit-intent popups, WhatsApp chat widget, review system, and urgency/scarcity elements configured and tested.",
      },
      {
        title: "Analytics & Tracking Setup",
        description:
          "Google Analytics 4, Meta Pixel, and server-side tracking configured so you can measure ROAS and customer journeys from day one.",
      },
      {
        title: "Launch Support & Training",
        description:
          "2-week post-launch support period plus a recorded training session so your team can manage orders, products, and promotions independently.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Discovery & Strategy",
        description:
          "We audit your product line, competitors, and target market. We define your platform choice, pricing strategy, and launch roadmap based on your budget and goals.",
      },
      {
        step: 2,
        title: "Design & Architecture",
        description:
          "We create wireframes and a branded design system. You approve the homepage, product page, and checkout layouts before we write a single line of code.",
      },
      {
        step: 3,
        title: "Development & Integration",
        description:
          "We build the store, integrate payments, set up shipping rules, configure tax settings, and connect all third-party tools. Every feature is tested on real Pakistani mobile networks.",
      },
      {
        step: 4,
        title: "Content & Product Upload",
        description:
          "We upload your products with SEO-optimized titles, descriptions, and structured data. Product images are compressed for fast loading without sacrificing quality.",
      },
      {
        step: 5,
        title: "Testing & Launch",
        description:
          "End-to-end testing of the buying journey: browsing, carting, checkout, payment, order confirmation, and tracking. We fix every friction point before going live.",
      },
    ],
    results: {
      title: "What You Walk Away With",
      outcomes: [
        "A fully operational online store ready to take orders on launch day",
        "Average page load under 3 seconds on 4G connections across Pakistan",
        "COD and digital payment acceptance covering 95%+ of Pakistani buyers",
        "Automated abandoned cart recovery expected to recapture 10-15% of lost sales",
        "Complete analytics setup so every rupee spent on ads is trackable to a sale",
      ],
    },
    faqs: [
      {
        question: "Shopify or WooCommerce — which one should I choose?",
        answer:
          "It depends on your scale and technical capacity. Shopify is better if you want zero server management and plan to scale quickly. WooCommerce is better if you need deep customization, have a developer on staff, or want to avoid monthly platform fees. We will recommend the right fit during our discovery call.",
      },
      {
        question: "How long does the full store setup take?",
        answer:
          "A standard store with up to 50 products takes 3-4 weeks from kickoff to launch. Complex stores with custom features, multiple categories, or heavy integrations can take 5-6 weeks. We set a clear timeline in the discovery phase.",
      },
      {
        question: "Do you handle product photography?",
        answer:
          "We do not offer photography directly, but we have trusted partners in Lahore and Karachi for product shoots. We handle all post-production: image optimization, background removal, and formatting for web.",
      },
      {
        question: "Can you set up Daraz or other marketplace integration?",
        answer:
          "Yes. We can set up multi-channel selling where your inventory syncs between your own store and marketplaces like Daraz. This is an add-on to the base package.",
      },
      {
        question: "What happens after launch? Do you offer ongoing support?",
        answer:
          "The base package includes 2 weeks of post-launch support. After that, we offer monthly retainer plans for ongoing maintenance, product updates, and conversion optimization.",
      },
    ],
    metadata: {
      title: "Ecommerce Store Setup in Pakistan | Auriv Media",
      description:
        "Launch a high-converting online store built for Pakistani buyers. Shopify & WooCommerce setup with COD, local payments, and mobile-first design. Get started with Auriv Media.",
    },
  },
  {
    id: "social-media",
    name: "Social Media Management",
    slug: "social-media",
    shortDescription:
      "We manage your social media with a clear strategy — not random posts. Content calendars, brand-consistent creatives, and community engagement that builds real audience trust.",
    headline: "Social Media That Builds a Brand, Not Just a Feed",
    heroSubtext:
      "Posting daily without a strategy is just noise. We create social media systems that build brand authority, engage your actual buyers, and drive measurable business results.",
    icon: "Share2",
    problem: {
      title: "Why Your Social Media Is Not Working",
      description:
        "Most businesses in Pakistan treat social media as a checkbox — post something daily and hope for the best. The result is inconsistent branding, zero engagement from actual buyers, and a feed full of content that looks nothing like a serious business.",
      painPoints: [
        "Inconsistent posting with no content calendar — your page goes silent for weeks then floods with random posts",
        "No brand voice or visual identity — every post looks like it was made by a different person",
        "High follower count but zero engagement from people who would actually buy your product",
        "No strategy connecting social media activity to business goals like leads, sales, or store traffic",
        "Spending hours creating content in-house that gets 12 likes and no comments",
      ],
    },
    solution: {
      title: "A Social Media Engine That Runs on Strategy",
      description:
        "We do not just create pretty posts. We build a complete social media system: audience research, content pillars, a monthly calendar, brand-consistent creatives, copy that speaks to Pakistani audiences, and performance tracking that ties every post back to your business goals.",
      highlights: [
        "Monthly content strategy built around your business goals and seasonal trends in Pakistan",
        "Professional creatives designed in your brand system — not Canva templates",
        "Bilingual content (English/Urdu) crafted for your specific audience segments",
        "Active community management: responding to DMs, comments, and building conversations",
        "Monthly performance reports with clear metrics tied to business outcomes, not vanity numbers",
      ],
    },
    deliverables: [
      {
        title: "Content Strategy & Calendar",
        description:
          "A monthly content calendar with 20-30 posts planned across platforms, organized by content pillars, campaign themes, and Pakistani cultural moments.",
      },
      {
        title: "Creative Design & Copywriting",
        description:
          "Scroll-stopping visuals and captions for every post — carousels, stories, reels concepts, and static posts, all on-brand and platform-optimized.",
      },
      {
        title: "Community Management",
        description:
          "Daily monitoring and response to comments, DMs, and mentions. We protect your brand reputation and turn followers into conversations.",
      },
      {
        title: "Monthly Performance Report",
        description:
          "A clear report showing reach, engagement, follower growth, website clicks, and lead generation — with insights and recommendations for the next month.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Brand & Audience Audit",
        description:
          "We analyze your current social presence, competitor activity, and target audience behavior. We identify what is working, what is not, and where the opportunity gaps are.",
      },
      {
        step: 2,
        title: "Strategy Development",
        description:
          "We define your content pillars, brand voice, posting frequency, and platform priorities. Everything is documented in a strategy deck you approve before we start creating.",
      },
      {
        step: 3,
        title: "Content Production",
        description:
          "Our designers and copywriters produce the full month of content in advance. You review and approve everything before it goes live — no surprises.",
      },
      {
        step: 4,
        title: "Publishing & Engagement",
        description:
          "We schedule and publish all content at optimal times for Pakistani audiences. Our team handles daily community management and real-time engagement.",
      },
      {
        step: 5,
        title: "Reporting & Optimization",
        description:
          "At month-end, we analyze what performed, what did not, and why. Next month's strategy is refined based on real data, not guesswork.",
      },
    ],
    results: {
      title: "What You Can Expect",
      outcomes: [
        "A consistent, professional social media presence that reflects your brand standards",
        "2-3x increase in meaningful engagement within the first 90 days",
        "A clear content system that runs without your daily involvement",
        "Audience growth focused on your target market — not bots or irrelevant followers",
        "Direct correlation between social activity and website traffic or inquiry volume",
      ],
    },
    faqs: [
      {
        question: "Which platforms do you manage?",
        answer:
          "We focus on Instagram, Facebook, LinkedIn, and TikTok. We recommend starting with 2 platforms and expanding once we have a proven content system. We will advise which platforms matter most for your specific business during the audit.",
      },
      {
        question: "Do we need to provide content ideas or product photos?",
        answer:
          "We handle ideation and creative production. All we need from you is access to your products or services, basic brand assets, and a 30-minute monthly alignment call. If you have raw photos or videos, we can use those — otherwise, we create everything from scratch.",
      },
      {
        question: "How quickly will we see results?",
        answer:
          "Social media is a compounding channel. You will see improved consistency and engagement quality within the first month. Meaningful audience growth and business impact typically show within 60-90 days of consistent execution.",
      },
      {
        question: "Can you handle Urdu content?",
        answer:
          "Yes. We produce bilingual content in English and Urdu, and can also work in Roman Urdu for platforms where that performs better. Our copywriters are native Urdu speakers who understand cultural nuance.",
      },
      {
        question: "What if we need to post something urgently or off-calendar?",
        answer:
          "We accommodate up to 4 ad-hoc posts per month outside the planned calendar. For time-sensitive content like flash sales or trending topics, our turnaround is within 4-6 hours during business days.",
      },
    ],
    metadata: {
      title: "Social Media Management in Pakistan | Auriv Media",
      description:
        "Strategic social media management for Pakistani brands. Content strategy, professional creatives, community management, and performance reporting. Partner with Auriv Media.",
    },
  },
  {
    id: "paid-ads",
    name: "Paid Ads",
    slug: "paid-ads",
    shortDescription:
      "We run ROI-focused ad campaigns on Meta, Google, and TikTok — with real targeting, proper tracking, and transparent reporting. Every rupee is accountable.",
    headline: "Paid Advertising That Pays You Back",
    heroSubtext:
      "Running ads without proper tracking and strategy is just burning money. We build ad systems where every rupee spent is tracked, optimized, and tied to actual revenue.",
    icon: "Target",
    problem: {
      title: "Why Your Ads Are Burning Budget",
      description:
        "Most businesses in Pakistan boost posts from the Facebook app and call it advertising. The result is wasted budget on broad audiences, no conversion tracking, and zero understanding of what is actually generating sales versus what is just generating likes.",
      painPoints: [
        "Boosting posts from the Facebook app instead of running structured campaigns through Ads Manager",
        "No Meta Pixel, no Conversions API, no server-side tracking — you have no idea what is converting",
        "Targeting 'All Pakistan, 18-65' and wondering why cost per lead is through the roof",
        "No A/B testing on creatives or copy — running the same ad until it dies",
        "Agency showing you reach and impressions reports while your actual sales stay flat",
      ],
    },
    solution: {
      title: "Data-Driven Ad Campaigns Built for Profit",
      description:
        "We build full-funnel ad campaigns with proper tracking infrastructure, audience segmentation, creative testing, and transparent ROAS reporting. We do not optimize for vanity metrics — we optimize for revenue.",
      highlights: [
        "Full tracking setup: Meta Pixel, Conversions API, GA4, and UTM architecture before any ad goes live",
        "Audience segmentation based on buyer behavior, not just demographics",
        "Structured creative testing: we test hooks, formats, and offers systematically, not randomly",
        "Funnel-based campaign architecture: awareness, consideration, and conversion stages working together",
        "Weekly optimization cycles with transparent reporting on actual cost per acquisition and ROAS",
      ],
    },
    deliverables: [
      {
        title: "Tracking & Measurement Infrastructure",
        description:
          "Complete setup of Meta Pixel, Conversions API, Google Tag Manager, GA4, and UTM tracking. Server-side events configured for accurate attribution even with iOS privacy changes.",
      },
      {
        title: "Campaign Strategy & Architecture",
        description:
          "A documented campaign plan with funnel stages, audience segments, budget allocation, creative requirements, and KPI targets for each phase.",
      },
      {
        title: "Ad Creative Production",
        description:
          "Static ads, carousel ads, and video ad concepts designed and copywritten for each campaign. Includes multiple variants for A/B testing.",
      },
      {
        title: "Campaign Management & Optimization",
        description:
          "Daily monitoring, bid adjustments, audience refinement, and creative rotation. We kill underperformers fast and scale winners aggressively.",
      },
      {
        title: "Performance Reporting",
        description:
          "Weekly summary reports and a detailed monthly report with spend, CPA, ROAS, creative performance breakdown, and strategic recommendations.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Audit & Tracking Setup",
        description:
          "We audit your current ad accounts, fix or set up tracking infrastructure, and establish baseline metrics. Nothing runs until we can measure it properly.",
      },
      {
        step: 2,
        title: "Strategy & Funnel Design",
        description:
          "We map your customer journey, define audience segments, set budget allocation across funnel stages, and plan the first month of campaigns.",
      },
      {
        step: 3,
        title: "Creative Production",
        description:
          "We produce ad creatives and copy for each campaign. Multiple variants are prepared for testing. You approve all creatives before launch.",
      },
      {
        step: 4,
        title: "Launch & Testing",
        description:
          "Campaigns go live with structured A/B tests. We monitor performance daily and make adjustments based on data, not gut feeling.",
      },
      {
        step: 5,
        title: "Scale & Optimize",
        description:
          "Once we identify winning audiences and creatives, we scale budget to winners and cut losers. Monthly strategy reviews ensure we stay ahead of ad fatigue and market changes.",
      },
    ],
    results: {
      title: "What Proper Paid Ads Deliver",
      outcomes: [
        "Complete tracking infrastructure so every conversion is attributed accurately",
        "30-50% reduction in cost per acquisition within the first 60 days through systematic testing",
        "Clear ROAS reporting — you know exactly how much revenue each rupee of ad spend generates",
        "A scalable campaign structure that can grow budget without proportionally increasing CPA",
        "No more wasted spend on audiences, placements, or creatives that do not convert",
      ],
    },
    faqs: [
      {
        question: "What platforms do you run ads on?",
        answer:
          "We run campaigns on Meta (Facebook and Instagram), Google (Search, Display, YouTube), and TikTok. We recommend starting with 1-2 platforms based on where your customers actually spend time and expanding from there.",
      },
      {
        question: "What is the minimum ad budget you work with?",
        answer:
          "We recommend a minimum monthly ad spend of PKR 100,000 to generate meaningful data and results. Below that threshold, there is not enough budget to test properly. Our management fee is separate from the ad spend.",
      },
      {
        question: "How is your reporting different from other agencies?",
        answer:
          "We report on metrics that matter to your business: cost per lead, cost per purchase, ROAS, and customer acquisition cost. We do not pad reports with reach and impressions to make bad campaigns look good. If something is not working, we tell you directly.",
      },
      {
        question: "Do you create the ad creatives or do we need to provide them?",
        answer:
          "We handle full creative production — design, copywriting, and video editing for ad content. If you have existing brand assets, product photos, or video footage, we use those. Otherwise, we create everything from scratch.",
      },
      {
        question: "What if our ads are not performing well?",
        answer:
          "Underperformance is expected in the testing phase — that is why we test. We follow a structured process: if a creative or audience is not meeting benchmarks within the testing window, we cut it and test the next variant. We never let bad campaigns run unchecked.",
      },
    ],
    metadata: {
      title: "Paid Advertising Services in Pakistan | Auriv Media",
      description:
        "ROI-driven paid ad campaigns on Meta, Google, and TikTok for Pakistani businesses. Full tracking setup, creative production, and transparent ROAS reporting. Work with Auriv Media.",
    },
  },
  {
    id: "branding",
    name: "Branding & Creative",
    slug: "branding",
    shortDescription:
      "We build premium brand identities that command trust and justify pricing — from logo and visual system to brand guidelines that keep everything consistent as you scale.",
    headline: "A Brand Identity That Commands Premium Pricing",
    heroSubtext:
      "Your brand is not your logo. It is the reason a customer picks you over five cheaper alternatives. We build brand systems that create trust, recognition, and pricing power.",
    icon: "Palette",
    problem: {
      title: "Why Your Brand Feels Forgettable",
      description:
        "Most Pakistani businesses skip branding and jump straight to marketing. The result is a logo from Fiverr, inconsistent colors across every touchpoint, and a brand that looks exactly like every competitor. When your brand does not look premium, you cannot charge premium prices.",
      painPoints: [
        "A logo that was designed in a day with no strategy behind the choices — it does not communicate anything about your business",
        "No consistent visual system — your Instagram, website, packaging, and business cards all look like different companies",
        "Competitors with weaker products are winning because they look more professional and trustworthy",
        "Every new piece of marketing requires starting from scratch because there are no brand guidelines to follow",
        "Your pricing feels hard to justify because nothing about your visual presence signals quality",
      ],
    },
    solution: {
      title: "A Complete Brand System, Not Just a Logo",
      description:
        "We build comprehensive brand identities grounded in strategy. Starting with your market position and target audience, we develop a visual system — logo, typography, color palette, imagery style, and guidelines — that communicates exactly who you are, builds instant trust, and scales across every touchpoint.",
      highlights: [
        "Brand strategy and positioning before any design work begins — we define what your brand stands for",
        "A logo system with primary, secondary, and icon variations for every use case",
        "Complete visual identity: color palette, typography, imagery guidelines, and design patterns",
        "Brand guidelines document that anyone on your team or any vendor can follow to stay consistent",
        "Application design for key touchpoints: social media templates, business cards, packaging concepts",
      ],
    },
    deliverables: [
      {
        title: "Brand Strategy & Positioning",
        description:
          "A brand strategy document defining your market position, target audience, brand personality, tone of voice, and key messaging pillars.",
      },
      {
        title: "Logo System",
        description:
          "Primary logo, secondary variations, icon mark, and clear space rules. Delivered in all formats: SVG, PNG, PDF for print and digital use.",
      },
      {
        title: "Visual Identity System",
        description:
          "Complete color palette (primary, secondary, neutrals) with hex, RGB, and CMYK values. Typography system with font pairings and usage rules. Imagery and photography style guide.",
      },
      {
        title: "Brand Guidelines Document",
        description:
          "A comprehensive 20-30 page guidelines document that covers logo usage, colors, typography, imagery, tone of voice, and do/do-not examples. Your single source of truth for brand consistency.",
      },
      {
        title: "Brand Application Kit",
        description:
          "Designed templates for social media posts, stories, business cards, letterhead, email signatures, and packaging concepts — ready to use from day one.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Discovery & Research",
        description:
          "We study your business, competitors, target audience, and market position. We conduct a brand workshop to align on personality, values, and the perception you want to create.",
      },
      {
        step: 2,
        title: "Brand Strategy",
        description:
          "We define your brand positioning, messaging framework, and creative direction. This becomes the foundation that every design decision is built on.",
      },
      {
        step: 3,
        title: "Concept Development",
        description:
          "We present 2-3 distinct creative directions with mood boards, preliminary logo concepts, and color explorations. You select a direction and we refine.",
      },
      {
        step: 4,
        title: "Design Refinement",
        description:
          "The selected concept is developed into a full identity system: final logo, complete color palette, typography, and supporting design elements.",
      },
      {
        step: 5,
        title: "Guidelines & Handoff",
        description:
          "We compile everything into a brand guidelines document, design all application templates, and deliver the complete asset library in organized, production-ready files.",
      },
    ],
    results: {
      title: "What a Strong Brand Delivers",
      outcomes: [
        "A professional visual identity that instantly communicates credibility and quality",
        "Consistent brand presence across every touchpoint — digital, print, and physical",
        "Pricing power: customers associate polished branding with premium value",
        "Faster content creation: your team and vendors follow clear guidelines instead of guessing",
        "A brand asset library you own completely — no recurring fees or template limitations",
      ],
    },
    faqs: [
      {
        question: "How long does a full branding project take?",
        answer:
          "A complete brand identity project takes 4-6 weeks from kickoff to final delivery. This includes discovery, strategy, concept development, revisions, and guidelines creation. Rush timelines are possible for an additional fee.",
      },
      {
        question: "What if I already have a logo but need everything else?",
        answer:
          "We offer a brand extension package where we take your existing logo and build a complete visual system around it — colors, typography, guidelines, and templates. We will assess if the logo needs refinement or works as-is during the discovery phase.",
      },
      {
        question: "How many revision rounds are included?",
        answer:
          "The standard package includes 2 rounds of revisions at the concept stage and 2 rounds at the refinement stage. In our experience, this is sufficient when the strategy phase is done properly. Additional rounds are available at a per-round fee.",
      },
      {
        question: "Do we own the final brand assets?",
        answer:
          "Yes. Upon final delivery and payment, you receive full ownership of all brand assets, source files, and the guidelines document. You are free to use, modify, and distribute them as you see fit.",
      },
      {
        question: "Can you help with naming or tagline development?",
        answer:
          "Yes, brand naming and tagline development are available as add-on services. Naming projects typically take 2-3 weeks and include market research, linguistic screening, and domain availability checks.",
      },
    ],
    metadata: {
      title: "Branding & Creative Services in Pakistan | Auriv Media",
      description:
        "Premium brand identity design for Pakistani businesses. Logo systems, visual identity, brand guidelines, and creative direction. Build a brand that commands trust with Auriv Media.",
    },
  },
]
