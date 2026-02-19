import { type CaseStudy } from "./types"

export const caseStudies: CaseStudy[] = [
  {
    id: "flavors-of-pakistan",
    slug: "flavors-of-pakistan-ecommerce-launch",
    clientName: "Flavors of Pakistan",
    clientOverview:
      "A Lahore-based premium food brand specializing in artisanal sauces, chutneys, and spice blends. They had a loyal local following through weekend markets and Instagram orders but were processing everything manually via WhatsApp — losing orders, mismanaging inventory, and unable to scale beyond Lahore.",
    industry: "Food & Beverage / Ecommerce",
    coverImage: "/images/Gemini_Generated_Image_1xud5f1xud5f1xud (1).png",
    problem:
      "Flavors of Pakistan was processing 40-60 orders per week entirely through WhatsApp and manual bank transfers. There was no inventory tracking, no automated order confirmation, and no way to handle COD — which their customers repeatedly requested. They were losing an estimated 30% of inquiries because the manual process was too slow. Expanding beyond Lahore was impossible without a proper ecommerce system.",
    strategy:
      "We built a Shopify store optimized for Pakistani buying behavior: mobile-first design, COD integration with Leopards Courier, JazzCash and EasyPaisa for digital payments, and WhatsApp order notifications. The product pages were designed to replicate the trust and personality of their Instagram presence. We set up abandoned cart recovery via WhatsApp (not email, since their audience rarely checks email) and integrated a loyalty points system to drive repeat purchases.",
    execution: [
      "Conducted a 2-day discovery workshop to map their product catalog, pricing tiers, shipping zones, and customer personas",
      "Designed a custom Shopify theme reflecting their artisanal brand — warm colors, handcrafted feel, product stories alongside product listings",
      "Integrated COD through Leopards Courier API with automated tracking and delivery status updates",
      "Set up JazzCash, EasyPaisa, and bank transfer payment methods with instant order confirmation",
      "Built automated WhatsApp flows for order confirmation, shipping updates, and abandoned cart recovery using the WhatsApp Business API",
      "Uploaded 35 products with SEO-optimized descriptions, high-quality compressed images, and structured data markup",
      "Configured Google Analytics 4 and Meta Pixel with server-side tracking for accurate campaign attribution",
      "Ran a soft launch with their existing Instagram audience before opening to paid traffic",
    ],
    results: [
      {
        metric: "Monthly Revenue",
        value: "PKR 2.8M",
        description:
          "From zero online revenue to PKR 2.8 million per month within 4 months of launch",
      },
      {
        metric: "Order Processing Time",
        value: "85% Reduction",
        description:
          "Average order processing dropped from 25 minutes (manual WhatsApp) to under 4 minutes (automated)",
      },
      {
        metric: "COD Adoption",
        value: "62%",
        description:
          "62% of all orders placed via COD — validating the integration as critical for their audience",
      },
      {
        metric: "Cart Recovery Rate",
        value: "18%",
        description:
          "WhatsApp-based abandoned cart recovery captured 18% of drop-offs, generating an additional PKR 320K/month",
      },
      {
        metric: "Geographic Reach",
        value: "47 Cities",
        description:
          "Expanded from Lahore-only to delivering across 47 cities in Pakistan within the first 3 months",
      },
    ],
    featured: true,
    metadata: {
      title: "Flavors of Pakistan Ecommerce Case Study | Auriv Media",
      description:
        "How we helped a Lahore-based food brand go from manual WhatsApp orders to PKR 2.8M monthly revenue with a conversion-optimized Shopify store.",
    },
  },
  {
    id: "luxe-threads",
    slug: "luxe-threads-social-media-growth",
    clientName: "Luxe Threads",
    clientOverview:
      "A Karachi-based premium pret wear brand targeting urban women aged 22-38. They had 15,000 Instagram followers but engagement had flatlined, their content looked inconsistent, and their social media was generating almost no website traffic or direct sales despite posting 4-5 times per week.",
    industry: "Fashion / Retail",
    coverImage: "/images/Gemini_Generated_Image_6gxwru6gxwru6gxw.png",
    problem:
      "Luxe Threads was posting frequently but without strategy. Their feed mixed product shots, random quotes, blurry behind-the-scenes photos, and reposted memes. There was no content calendar, no brand voice, and no connection between their social activity and business goals. Their engagement rate had dropped to 0.8% — well below the 2-3% benchmark for fashion brands in Pakistan. DMs were going unanswered for days, and they had no system for converting social interest into website visits or purchases.",
    strategy:
      "We rebuilt their entire social presence from the ground up. Starting with a brand audit and competitor analysis, we defined three content pillars: styling education, behind-the-brand storytelling, and product showcases. We developed a bilingual content strategy (English captions with Urdu story overlays), implemented a structured Reels strategy targeting Pakistani fashion search behavior, and set up a community management system to respond to every DM and comment within 2 hours during business days.",
    execution: [
      "Completed a full audit of their Instagram, Facebook, and TikTok presence including competitor benchmarking against 5 similar Pakistani pret brands",
      "Defined brand voice guidelines: confident, modern, culturally rooted — not the generic 'girl boss' tone their competitors were using",
      "Created a monthly content calendar with 28 posts: 10 product showcases, 8 styling/education carousels, 6 behind-the-brand stories, 4 community engagement posts",
      "Designed a cohesive visual system for their feed — consistent color grading, typography, and layout templates",
      "Launched a weekly Reels series 'Style It Three Ways' showing the same piece styled for office, brunch, and evening — averaged 45K views per reel",
      "Implemented a DM response protocol with saved replies for common questions and a handoff system for purchase-ready leads",
      "Ran monthly giveaways structured to drive email list growth and website traffic, not just follower count",
      "Created an Instagram Shopping integration so followers could purchase directly from tagged posts",
    ],
    results: [
      {
        metric: "Engagement Rate",
        value: "0.8% to 4.2%",
        description:
          "Engagement rate grew from 0.8% to 4.2% within 90 days — well above the industry benchmark",
      },
      {
        metric: "Follower Growth",
        value: "15K to 52K",
        description:
          "Grew from 15,000 to 52,000 followers in 6 months with minimal paid promotion — organic growth driven by Reels and carousel shares",
      },
      {
        metric: "Website Traffic from Social",
        value: "340% Increase",
        description:
          "Monthly website visits from social media increased from 800 to 3,500 per month",
      },
      {
        metric: "DM Response Time",
        value: "Under 2 Hours",
        description:
          "Average DM response time dropped from 2-3 days to under 2 hours, directly improving conversion from inquiries",
      },
      {
        metric: "Social-Attributed Revenue",
        value: "PKR 1.2M/month",
        description:
          "Trackable revenue from social media channels grew to PKR 1.2 million per month by month 5",
      },
    ],
    featured: true,
    metadata: {
      title: "Luxe Threads Social Media Case Study | Auriv Media",
      description:
        "How we transformed a struggling fashion brand's social media from 0.8% to 4.2% engagement and drove PKR 1.2M monthly revenue through strategic content.",
    },
  },
  {
    id: "greenscape-nursery",
    slug: "greenscape-nursery-paid-ads-campaign",
    clientName: "GreenScape Nursery",
    clientOverview:
      "An Islamabad-based online nursery and garden supplies business selling plants, pots, soil, and gardening tools through their WooCommerce store. They had been running Facebook ads in-house for 8 months with a monthly spend of PKR 150,000 but could not get their cost per purchase below PKR 1,800 — making most orders unprofitable.",
    industry: "Home & Garden / Ecommerce",
    coverImage: "/images/Gemini_Generated_Image_1xud5f1xud5f1xud (1).png",
    problem:
      "GreenScape was boosting posts directly from the Facebook app with broad targeting (All Pakistan, 18-65, interested in 'gardening'). They had no Meta Pixel properly configured — events were firing on page views only, not on add-to-cart or purchase. Their ad creative was limited to single product images with generic captions. There was no funnel structure, no retargeting, and no creative testing. Their PKR 150K monthly spend was generating orders at PKR 1,800 per purchase against an average order value of PKR 2,200 — leaving almost no margin after product cost and shipping.",
    strategy:
      "We restructured their entire ad operation. First, we fixed tracking: full Pixel implementation with Conversions API, tracking add-to-cart, initiate checkout, and purchase events. Then we built a three-tier funnel — prospecting with video content showing plant care tips, consideration with carousel ads featuring customer reviews and plant collections, and conversion with dynamic product ads retargeting visitors who added to cart but did not purchase. We geo-targeted to cities where their shipping costs were lowest and created seasonal campaigns around Pakistan's spring planting season.",
    execution: [
      "Audited their Facebook Ads Manager, identified 12 active campaigns with overlapping audiences cannibalizing each other",
      "Installed Meta Pixel correctly with all standard ecommerce events and set up Conversions API for server-side tracking",
      "Consolidated campaigns into a 3-tier funnel structure: TOF (awareness), MOF (consideration), BOF (conversion/retargeting)",
      "Created video ads showing plant care tips and home garden transformations for top-of-funnel — educational content, not direct selling",
      "Built carousel ads featuring themed collections: 'Balcony Garden Starter Kit', 'Air Purifying Plants for Islamabad Winters', 'Low Maintenance Office Plants'",
      "Set up dynamic product ads retargeting users who viewed or carted products in the last 14 days",
      "Geo-targeted campaigns to Islamabad, Rawalpindi, Lahore, and Karachi where shipping was flat-rate and margins were healthy",
      "Ran structured A/B tests on ad hooks, creatives, and audiences with weekly review cycles",
    ],
    results: [
      {
        metric: "Cost Per Purchase",
        value: "PKR 1,800 to PKR 680",
        description:
          "Reduced cost per purchase by 62% from PKR 1,800 to PKR 680 within 45 days through proper tracking and funnel structure",
      },
      {
        metric: "ROAS",
        value: "3.8x",
        description:
          "Return on ad spend improved from 1.2x (barely breaking even) to 3.8x — every PKR 1 spent generated PKR 3.80 in revenue",
      },
      {
        metric: "Monthly Revenue from Ads",
        value: "PKR 570K to PKR 1.9M",
        description:
          "Ad-attributed monthly revenue grew from PKR 570K to PKR 1.9 million while ad spend only increased to PKR 500K",
      },
      {
        metric: "Average Order Value",
        value: "PKR 2,200 to PKR 2,850",
        description:
          "Collection-based ads and bundling strategy increased AOV by 30%, improving profitability per order",
      },
      {
        metric: "Retargeting Conversion Rate",
        value: "8.4%",
        description:
          "Dynamic retargeting ads converted at 8.4% — compared to 1.1% on their old boosted posts",
      },
    ],
    featured: false,
    metadata: {
      title: "GreenScape Nursery Paid Ads Case Study | Auriv Media",
      description:
        "How we reduced an online nursery's cost per purchase by 62% and scaled ad revenue from PKR 570K to PKR 1.9M/month through structured Meta ad campaigns.",
    },
  },
]
