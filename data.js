// ============================================================
// YOUSEF AMIR ACADEMY — Lessons & Scenarios
// All brand names in scenarios are fictional. Any resemblance
// to real Egyptian brands is intentional in category only.
// ============================================================

const LESSONS = [
  // ============ LEVEL 1 ============
  {
    id: "l1-1", level: 1, title: "The Funnel",
    tags: ["funnel", "tof", "mof", "bof", "strategy"],
    html: `
      <div class="lesson-meta">Level 1 — Lesson 1</div>
      <h1>The Funnel: TOF, MOF, BOF</h1>
      <p>Every buying decision happens in stages. Your job as a media buyer is to know which stage a user is in and serve them the right message, on the right placement, at the right budget.</p>
      <h2>The three stages</h2>
      <h3>TOF — Top of Funnel (Cold)</h3>
      <p>Users who don't know the brand. They're scrolling Instagram or Facebook and have never heard of you. Your creative here has one job: <strong>stop the scroll and introduce the brand or the problem the product solves.</strong></p>
      <ul>
        <li>Objective: Reach / Traffic / sometimes Conversions (if pixel is strong)</li>
        <li>Creative: hook-driven video, lifestyle, UGC, problem/solution</li>
        <li>Budget: usually 60–70% of spend</li>
      </ul>
      <h3>MOF — Middle of Funnel (Warm)</h3>
      <p>Users who engaged with your brand — watched a video, visited the site, engaged with a post. They know you exist but haven't bought.</p>
      <ul>
        <li>Objective: Conversions optimized for ATC or View Content</li>
        <li>Creative: social proof, reviews, product demos, "why us"</li>
        <li>Budget: 15–25%</li>
      </ul>
      <h3>BOF — Bottom of Funnel (Hot)</h3>
      <p>Users who added to cart or initiated checkout but didn't buy. The most valuable audience you have.</p>
      <ul>
        <li>Objective: Conversions for Purchase</li>
        <li>Creative: urgency, discount, testimonials, objection handling</li>
        <li>Budget: 10–15%</li>
      </ul>
      <div class="callout"><strong>Reality check:</strong> In Egypt with smaller audiences and COD-dominant ecommerce, many accounts run 80%+ on TOF Advantage+ Shopping campaigns and treat MOF/BOF as retargeting layers only. Don't over-engineer a funnel when your pixel data is thin.</div>
    `
  },
  {
    id: "l1-2", level: 1, title: "Core Metrics",
    tags: ["metrics", "cpm", "ctr", "roas", "cpa", "aov", "frequency"],
    html: `
      <div class="lesson-meta">Level 1 — Lesson 2</div>
      <h1>Core Metrics You Must Know</h1>
      <p>If you can't read the metrics, you can't diagnose anything. Memorize these — they're the alphabet of the job.</p>
      <table>
        <tr><th>Metric</th><th>What it means</th><th>What it tells you</th></tr>
        <tr><td>CPM</td><td>Cost per 1,000 impressions</td><td>How expensive the auction is for your targeting</td></tr>
        <tr><td>CTR</td><td>Clicks ÷ Impressions</td><td>How compelling the creative + audience fit is</td></tr>
        <tr><td>CPC</td><td>Cost per link click</td><td>How efficiently you're buying traffic</td></tr>
        <tr><td>CVR</td><td>Purchases ÷ Link clicks</td><td>How well the site + offer converts</td></tr>
        <tr><td>ROAS</td><td>Revenue ÷ Spend</td><td>The final scoreboard</td></tr>
        <tr><td>CPA</td><td>Cost per acquisition</td><td>What a purchase costs you</td></tr>
        <tr><td>AOV</td><td>Avg order value</td><td>How much each customer spends</td></tr>
        <tr><td>Frequency</td><td>Avg times a user saw your ad</td><td>Fatigue indicator (above 4 = red flag)</td></tr>
        <tr><td>Thumbstop</td><td>3s views ÷ Impressions</td><td>Hook strength</td></tr>
      </table>
      <h2>The diagnostic chain</h2>
      <p>When ROAS is bad, walk down the chain:</p>
      <ol>
        <li><strong>Bad CTR?</strong> → Creative or audience problem</li>
        <li><strong>Good CTR, bad CVR?</strong> → Landing page, offer, or pricing problem</li>
        <li><strong>Good CVR, bad ROAS?</strong> → AOV too low for your CPA, upsell/bundle problem</li>
      </ol>
      <div class="callout warn"><strong>Trap:</strong> A 5% CTR looks great until you realize you're only clicking because the hook was clickbait — and nobody converts. CTR without CVR is a vanity metric.</div>
    `
  },
  {
    id: "l1-3", level: 1, title: "Meta Account Structure",
    tags: ["structure", "cbo", "abo", "campaign", "ad set", "placements", "attribution"],
    html: `
      <div class="lesson-meta">Level 1 — Lesson 3</div>
      <h1>Meta Account Structure</h1>
      <p>Meta is three layers: Campaign → Ad Set → Ad. Most mistakes happen because people put things at the wrong layer.</p>
      <h2>Campaign layer</h2>
      <p>Objective is set here (Sales, Leads, Traffic, etc.) and the budget <em>if</em> you're using CBO.</p>
      <h2>Ad Set layer</h2>
      <p>Targeting, placements, optimization goal, schedule, and budget <em>if</em> you're using ABO all live here.</p>
      <h2>Ad layer</h2>
      <p>The creative itself — page, copy, media, link.</p>
      <h2>CBO vs ABO</h2>
      <table>
        <tr><th></th><th>CBO (Campaign Budget)</th><th>ABO (Ad Set Budget)</th></tr>
        <tr><td>Budget lives at</td><td>Campaign</td><td>Ad set</td></tr>
        <tr><td>Best for</td><td>Scaling winners, letting Meta distribute</td><td>Testing — forces each set to spend equally</td></tr>
        <tr><td>Risk</td><td>Meta dumps 90% into one set, you lose data on others</td><td>Less algorithmic efficiency</td></tr>
      </table>
      <div class="callout"><strong>Rule of thumb:</strong> Test in ABO, scale in CBO. Or run Advantage+ Shopping and skip the debate entirely when your pixel is mature enough.</div>
      <h2>Attribution windows</h2>
      <p>The default is <strong>7-day click, 1-day view</strong>. This means Meta counts a purchase if the user clicked your ad in the last 7 days OR saw it in the last 1 day. Shorter windows = fewer conversions attributed but more "true" signal.</p>
    `
  },
  {
    id: "l1-4", level: 1, title: "Pixel & CAPI",
    tags: ["pixel", "capi", "tracking", "events"],
    html: `
      <div class="lesson-meta">Level 1 — Lesson 4</div>
      <h1>Pixel & Conversions API (CAPI)</h1>
      <p>If tracking is broken, nothing else matters. Your optimization is feeding on bad data.</p>
      <h2>The Pixel</h2>
      <p>A JavaScript snippet on the site that fires events (ViewContent, AddToCart, InitiateCheckout, Purchase) back to Meta. Browser-side, so iOS14+ and ad blockers hurt it.</p>
      <h2>CAPI — Conversions API</h2>
      <p>Server-side tracking. The site's server sends events directly to Meta. Not blockable. Critical for recovering the ~20–40% of events that browser tracking misses.</p>
      <h2>Deduplication</h2>
      <p>When both Pixel and CAPI fire the same event, Meta needs an <code>event_id</code> to match them and not count twice. This is the #1 thing that breaks when someone sets up CAPI wrong.</p>
      <h2>Event quality score</h2>
      <p>Check <strong>Events Manager → Overview</strong>. Purchase events should be Excellent (8–10). If they're Fair or Poor, add more parameters: hashed email, phone, IP, user agent, FBP, FBC.</p>
      <div class="callout warn"><strong>Red flags:</strong> Purchase EMQ below 7, CAPI disabled, test events not firing, event_id missing on Purchase. Fix these before you touch a campaign.</div>
    `
  },
  {
    id: "l1-5", level: 1, title: "Creative Fundamentals",
    tags: ["creative", "hook", "ugc", "lifestyle", "video", "static"],
    html: `
      <div class="lesson-meta">Level 1 — Lesson 5</div>
      <h1>Creative Fundamentals</h1>
      <p>In 2026, creative is the only lever that consistently beats the algorithm. Targeting is mostly automated. Creative is what you control.</p>
      <h2>The three parts of an ad</h2>
      <h3>1. Hook (first 3 seconds)</h3>
      <p>Pattern interrupt. A question, a surprising visual, a problem stated out loud. If the thumbstop is below 25%, the hook is dead.</p>
      <h3>2. Body</h3>
      <p>The pitch. Value proposition, social proof, demo, before/after, features-to-benefits translation.</p>
      <h3>3. CTA</h3>
      <p>Tell them what to do. "Shop now." "Try it today." "Get 20% off with code." Specificity wins.</p>
      <h2>Formats</h2>
      <ul>
        <li><strong>Static image:</strong> fastest to produce, best for retargeting and offer-based ads</li>
        <li><strong>Video (under 30s):</strong> best for cold, higher thumbstop potential</li>
        <li><strong>Carousel:</strong> good for product variety, catalog ads, multi-step explainers</li>
        <li><strong>UGC:</strong> a real person (or an actor playing one) talking to camera — converts higher on cold because it feels organic</li>
        <li><strong>Lifestyle:</strong> model/product in a scene, aesthetic-forward, works for fashion and beauty</li>
        <li><strong>Studio:</strong> clean, flat, product hero — best for BOF and catalog</li>
      </ul>
      <h2>Egypt-specific creative notes</h2>
      <ul>
        <li>Arabic subtitles on Arabic voiceover dramatically lifts retention</li>
        <li>COD messaging ("دفع عند الاستلام") works because it removes payment friction</li>
        <li>Price anchoring in EGP with strikethrough is a proven device</li>
        <li>Influencer-style UGC beats studio for fashion and skincare; studio still wins for jewelry and watches</li>
      </ul>
    `
  },

  // ============ LEVEL 2 ============
  {
    id: "l2-1", level: 2, title: "Diagnosing Low ROAS",
    tags: ["diagnosis", "roas", "troubleshooting"],
    html: `
      <div class="lesson-meta">Level 2 — Lesson 1</div>
      <h1>Diagnosing Low ROAS</h1>
      <p>ROAS is a symptom, never a cause. Your job is to find which part of the chain is broken. Walk the funnel left to right.</p>
      <h2>The 5-checkpoint diagnosis</h2>
      <ol>
        <li><strong>Impressions firing?</strong> If spend is delivering but no impressions → campaign is in learning limbo or audience too small.</li>
        <li><strong>CTR above 1.5%?</strong> If no → creative or audience issue. If yes → move on.</li>
        <li><strong>CPC reasonable for category?</strong> Fashion: 3–8 EGP. Beauty: 5–12 EGP. If CPC is inflating → audience overlap or creative fatigue.</li>
        <li><strong>CVR above 1%?</strong> If site is getting clicks but not buying → landing page, offer, pricing, or speed issue.</li>
        <li><strong>AOV covering CPA?</strong> If CPA is 180 EGP and AOV is 220 EGP, margin is eating you alive — fix bundles or raise prices.</li>
      </ol>
      <h2>The most common misdiagnosis</h2>
      <p>Media buyers see bad ROAS and immediately blame creative. 40% of the time it's the site: slow checkout, no COD, no Arabic, too many fields, shipping reveal-shock at checkout.</p>
      <div class="callout"><strong>Always ask:</strong> "If I gave this audience 10x more traffic, would it convert?" If no, it's not a targeting problem — it's a product, offer, or site problem.</div>
    `
  },
  {
    id: "l2-2", level: 2, title: "Creative Fatigue Signals",
    tags: ["creative", "fatigue", "frequency", "refresh"],
    html: `
      <div class="lesson-meta">Level 2 — Lesson 2</div>
      <h1>Creative Fatigue Signals</h1>
      <p>Fatigue doesn't announce itself. By the time ROAS tanks, you've already lost a week of performance. Learn the early signals.</p>
      <h2>Early indicators (in order of appearance)</h2>
      <ol>
        <li><strong>CPM climbing 15%+</strong> while frequency is above 3</li>
        <li><strong>CTR dropping 20%+</strong> week-over-week</li>
        <li><strong>Thumbstop rate</strong> falling below 20%</li>
        <li><strong>Frequency above 5</strong> on cold campaigns</li>
        <li>Then and only then — ROAS drops</li>
      </ol>
      <h2>What to do</h2>
      <ul>
        <li>Prepare 2–3 new creative variations <strong>before</strong> you kill the winner</li>
        <li>Duplicate the ad set, swap creatives, leave the old one running at reduced budget for 48h to compare</li>
        <li>Don't kill a winner — retire it, then revive it 30 days later when the audience has refreshed</li>
      </ul>
      <h2>The refresh cadence</h2>
      <p>For a healthy account running 1,500–5,000 EGP/day, you should be shipping 2–3 new creatives per week minimum. Below that and fatigue wins.</p>
    `
  },
  {
    id: "l2-3", level: 2, title: "Tracking & Pixel Issues",
    tags: ["tracking", "pixel", "capi", "attribution", "diagnosis"],
    html: `
      <div class="lesson-meta">Level 2 — Lesson 3</div>
      <h1>When Tracking is the Problem</h1>
      <p>If Shopify shows 30 orders and Meta shows 8, either attribution is off or tracking is broken. Don't make optimization decisions on broken data.</p>
      <h2>Common tracking issues</h2>
      <ul>
        <li><strong>Double-firing:</strong> a Purchase event fires from both Pixel and CAPI without deduplication → inflated numbers, Meta optimizes for phantom conversions</li>
        <li><strong>Missing CAPI:</strong> browser-only tracking misses 20–40% of iOS users</li>
        <li><strong>Wrong conversion event:</strong> optimizing for ATC when you should be on Purchase (or vice versa, if pixel is too thin for Purchase)</li>
        <li><strong>Shopify native pixel enabled alongside custom:</strong> creates duplicate events</li>
        <li><strong>Thank-you page Purchase firing on reload:</strong> one customer, many purchases attributed</li>
      </ul>
      <h2>How to verify</h2>
      <ol>
        <li>Events Manager → Test Events. Go through a purchase yourself. Count events firing.</li>
        <li>Compare Meta Purchase count to Shopify order count over the same window.</li>
        <li>Check Event Match Quality — Purchase should be 8+.</li>
        <li>Pixel Helper extension on the thank-you page.</li>
      </ol>
      <div class="callout warn"><strong>Before ever recommending "the creative is dead":</strong> confirm tracking is clean. A broken pixel mimics creative fatigue perfectly.</div>
    `
  },
  {
    id: "l2-4", level: 2, title: "Audience vs Creative vs LP",
    tags: ["diagnosis", "audience", "creative", "landing page"],
    html: `
      <div class="lesson-meta">Level 2 — Lesson 4</div>
      <h1>Where Does the Problem Live?</h1>
      <p>Three possible failure points in any underperforming campaign. Isolate which one is broken before spending a pound fixing the wrong thing.</p>
      <h2>The isolation test</h2>
      <table>
        <tr><th>Symptom</th><th>Likely cause</th></tr>
        <tr><td>Low CTR, low CVR</td><td>Audience mismatch or creative — hook is not landing with this audience</td></tr>
        <tr><td>High CTR, low CVR</td><td>Landing page, price, or offer — creative overpromises or site underdelivers</td></tr>
        <tr><td>Low CTR, high CVR</td><td>Creative is weak but the audience that does click is the right one — refresh creative</td></tr>
        <tr><td>High CTR, high CVR, bad ROAS</td><td>AOV is too low or ad costs too high — fix pricing, bundles, or scale-kill</td></tr>
      </table>
      <h2>How to actually test</h2>
      <ul>
        <li>Run the same creative to two different audiences — if one works and one doesn't, audience is the variable</li>
        <li>Run two creatives to the same audience — if one works and one doesn't, creative is the variable</li>
        <li>Drive the same traffic to two landing pages — if one converts and one doesn't, page is the variable</li>
      </ul>
    `
  },
  {
    id: "l2-5", level: 2, title: "Reading the Numbers Correctly",
    tags: ["metrics", "attribution", "cohorts", "reading"],
    html: `
      <div class="lesson-meta">Level 2 — Lesson 5</div>
      <h1>Reading the Numbers Correctly</h1>
      <p>Numbers lie when you read them wrong. The three most common traps:</p>
      <h2>1. Comparing attribution windows</h2>
      <p>A ROAS of 2.1 on 7-day click might be 3.0 on 7-click-1-view. Always check what window you're looking at and keep it consistent week over week.</p>
      <h2>2. Ignoring learning phase</h2>
      <p>Ad sets need 50 conversions in 7 days to exit learning. Anything below that is not stable data. Don't kill ad sets in learning.</p>
      <h2>3. Confusing correlation with causation</h2>
      <p>You changed the creative AND the budget AND the audience on the same day. ROAS went up. You don't know which change caused it. Change one variable at a time.</p>
      <h2>Cohort thinking</h2>
      <p>A campaign's Day 1–3 ROAS is usually inflated by BOF spillover. Day 4–14 is when you see the real story. Don't panic in the first 72 hours, don't get lazy after Day 10.</p>
      <div class="callout"><strong>Sanity check:</strong> Before any major decision (scaling, killing, changing objective), look at a 7-day rolling window, not yesterday's numbers. One bad day proves nothing.</div>
    `
  },

  // ============ LEVEL 3 ============
  {
    id: "l3-1", level: 3, title: "Scaling Strategies",
    tags: ["scaling", "vertical", "horizontal", "cbo", "budget"],
    html: `
      <div class="lesson-meta">Level 3 — Lesson 1</div>
      <h1>Scaling: Vertical vs Horizontal</h1>
      <p>There are exactly two ways to scale. Mixing them without intention is how accounts crash.</p>
      <h2>Vertical scaling — push more budget into what works</h2>
      <ul>
        <li>Increase existing ad set budget 20–30% every 48–72h</li>
        <li>Do not double it overnight — you reset the learning phase</li>
        <li>Stop when CPA creeps up more than 20% from baseline</li>
      </ul>
      <h2>Horizontal scaling — duplicate into new structures</h2>
      <ul>
        <li>Duplicate the winning ad set into a new campaign with higher budget</li>
        <li>Expand to new audiences (lookalikes, different countries, different placements)</li>
        <li>Add new creatives to widen the top of funnel</li>
      </ul>
      <h2>The safe scale cadence</h2>
      <table>
        <tr><th>Day</th><th>Action</th></tr>
        <tr><td>Day 0</td><td>Winner identified at 500 EGP/day, ROAS 3.5</td></tr>
        <tr><td>Day 2</td><td>Raise to 650 (30%)</td></tr>
        <tr><td>Day 4</td><td>Duplicate at 1,000 in parallel CBO</td></tr>
        <tr><td>Day 6</td><td>Raise duplicate to 1,300</td></tr>
        <tr><td>Day 8</td><td>Add 2nd duplicate with fresh creative at 800</td></tr>
      </table>
      <div class="callout warn"><strong>Don't:</strong> triple the budget on the original ad set on a good day. You'll reset learning, CPA will spike, and the client will panic.</div>
    `
  },
  {
    id: "l3-2", level: 3, title: "Creative Testing Framework",
    tags: ["creative", "testing", "abo", "iteration"],
    html: `
      <div class="lesson-meta">Level 3 — Lesson 2</div>
      <h1>The Creative Testing Framework</h1>
      <p>A systematic way to ship 2–5 new creative angles per week and know what works.</p>
      <h2>Structure</h2>
      <ul>
        <li>One dedicated testing campaign, ABO, 200–400 EGP per ad set</li>
        <li>Each ad set = one creative concept (not a variation — a distinct angle)</li>
        <li>Run 3–5 days or until 50 link clicks per ad set, whichever comes first</li>
      </ul>
      <h2>The angles to test</h2>
      <ol>
        <li>Problem/solution (pain point → product fixes it)</li>
        <li>Social proof (testimonial, review, screenshot)</li>
        <li>Demo (show the product doing the thing)</li>
        <li>Price anchor (strike-through old price, reveal new)</li>
        <li>Contrarian (everyone says X, we say Y)</li>
        <li>Founder/origin story</li>
        <li>Lifestyle aspiration (who you become)</li>
        <li>Comparison (us vs the alternative)</li>
      </ol>
      <h2>How to judge a winner</h2>
      <ul>
        <li>Thumbstop &gt; 25%</li>
        <li>CTR &gt; 1.5%</li>
        <li>Hold rate (75% view) &gt; 15%</li>
        <li>ROAS within 80% of account baseline even at test budget</li>
      </ul>
      <p>Winners go into the scaling campaign. Everything else gets the creative killed but the insight kept — "problem/solution beat social proof for this SKU" is data for next time.</p>
    `
  },
  {
    id: "l3-3", level: 3, title: "Retargeting & Exclusions",
    tags: ["retargeting", "exclusions", "bof", "warm"],
    html: `
      <div class="lesson-meta">Level 3 — Lesson 3</div>
      <h1>Retargeting & Exclusions</h1>
      <p>The easiest money in the account is BOF retargeting. The easiest money wasted is retargeting the wrong people.</p>
      <h2>The retargeting ladder</h2>
      <table>
        <tr><th>Audience</th><th>Days</th><th>Typical ROAS</th></tr>
        <tr><td>Video viewers (75%)</td><td>180</td><td>1.5–3x</td></tr>
        <tr><td>IG/FB page engagers</td><td>90</td><td>1.5–2.5x</td></tr>
        <tr><td>Site visitors</td><td>30</td><td>2–4x</td></tr>
        <tr><td>ATC (not purchased)</td><td>14</td><td>3–8x</td></tr>
        <tr><td>Checkout initiated</td><td>7</td><td>5–15x</td></tr>
      </table>
      <h2>Exclusions that always matter</h2>
      <ul>
        <li>Exclude purchasers (30–60 days) from TOF and MOF — don't pay to re-acquire buyers</li>
        <li>Exclude ATC audiences from TOF — they should only see BOF</li>
        <li>Exclude IC from ATC ad sets — each audience gets served the right message</li>
      </ul>
      <div class="callout"><strong>Rule:</strong> the deeper the intent, the tighter the window. A checkout-initiator from 3 days ago is gold. From 14 days ago is lukewarm. From 30 days ago is gone.</div>
    `
  },
  {
    id: "l3-4", level: 3, title: "CRO & Offer Structure",
    tags: ["cro", "offer", "landing page", "aov", "bundles"],
    html: `
      <div class="lesson-meta">Level 3 — Lesson 4</div>
      <h1>CRO & Offer Structure</h1>
      <p>You can only optimize creative so far. Eventually, the unit economics have to work — and that's an offer problem, not an ad problem.</p>
      <h2>The offer stack</h2>
      <ol>
        <li><strong>Hero product</strong> — the thing they came for</li>
        <li><strong>Bundle</strong> — hero + complement at a 10–15% discount</li>
        <li><strong>Upsell on cart</strong> — "add this for +80 EGP"</li>
        <li><strong>Post-purchase upsell</strong> — after card is entered, one more offer</li>
        <li><strong>Free shipping threshold</strong> — push AOV 15–30% by setting it just above hero price</li>
      </ol>
      <h2>Landing page essentials for Egypt</h2>
      <ul>
        <li>Arabic and English toggle (Arabic default if audience is Arabic-speaking)</li>
        <li>COD option visible on the product page, not hidden in checkout</li>
        <li>Shipping cost shown before checkout — no reveal-shock</li>
        <li>Social proof above the fold (reviews, star rating, UGC gallery)</li>
        <li>Size chart for fashion, ingredient list for beauty, spec sheet for tech</li>
        <li>Mobile site speed under 3s on 4G — otherwise you bleed 30%+ of clicks</li>
      </ul>
      <h2>AOV levers</h2>
      <p>If CPA is 200 EGP and AOV is 280 EGP, you're barely breaking on ads. Fix AOV first, then worry about creative:</p>
      <ul>
        <li>Bundle 2 items with 10% off — AOV jumps 40–60%</li>
        <li>Free shipping above 500 EGP pushes single-item buyers to add a second</li>
        <li>"Buy 2 get 1 free" beats "30% off" in perceived value</li>
      </ul>
    `
  },
  {
    id: "l3-5", level: 3, title: "Client Constraints",
    tags: ["client", "constraints", "strategy"],
    html: `
      <div class="lesson-meta">Level 3 — Lesson 5</div>
      <h1>When the Client Won't Change Anything</h1>
      <p>Half the job is operating inside constraints you didn't choose. The client won't change the site. Can't lower the price. Won't shoot more creative. Now what?</p>
      <h2>The constraint playbook</h2>
      <h3>"We can't change the site"</h3>
      <ul>
        <li>Shift the offer to pre-landing page: run lead ads that capture email/phone → send to WhatsApp</li>
        <li>Switch optimization to ATC if the checkout is broken but the ATC event works</li>
        <li>Drive to a Linktree/product-specific URL that bypasses the weak pages</li>
      </ul>
      <h3>"We can't lower the price"</h3>
      <ul>
        <li>Bundle — two items at 10% off beats a single item at 15% off in conversion rate</li>
        <li>Payment plans — Valu, Sympl, installments remove sticker shock</li>
        <li>Shift creative to justify the price: show the craft, the material, the process</li>
      </ul>
      <h3>"We can't shoot new creative"</h3>
      <ul>
        <li>Edit existing footage into 5 new angles — same clips, different hooks, different captions</li>
        <li>Re-use customer UGC with permission — the best-performing ad is usually free</li>
        <li>Static variations from video frames — 10 statics from one video in an hour</li>
      </ul>
      <div class="callout"><strong>The meta-skill:</strong> your job is to make the machine profitable inside whatever box the client gives you. Don't moan about the box. Find the leverage inside it.</div>
    `
  }
];

// ============================================================
// SCENARIOS — each can optionally randomize numbers within ranges
// to produce many variations. Fictional brand names only.
// ============================================================

const BRANDS = [
  { name: "Zahra Couture", cat: "women's fashion" },
  { name: "Khedive Threads", cat: "men's fashion" },
  { name: "Nile Activewear", cat: "activewear" },
  { name: "Sahel Swim Co", cat: "swimwear" },
  { name: "Desert Rose Perfume", cat: "fragrance" },
  { name: "Cairo Candle Co", cat: "home fragrance" },
  { name: "Hurghada Fit", cat: "supplements" },
  { name: "Nefertiti Skincare", cat: "skincare" },
  { name: "Masr Sneakers", cat: "footwear" },
  { name: "Delta Denim", cat: "denim" },
  { name: "Pyramid Supplements", cat: "supplements" },
  { name: "Souk Home Goods", cat: "home goods" },
  { name: "Aswan Jewelry", cat: "jewelry" },
  { name: "Bahr Swimwear", cat: "swimwear" },
  { name: "Luxor Leather", cat: "leather goods" },
  { name: "Cleopatra Cosmetics", cat: "beauty" },
  { name: "Tahrir Tees", cat: "streetwear" },
  { name: "Giza Grooming", cat: "men's grooming" },
  { name: "Siwa Skincare", cat: "skincare" },
  { name: "Red Sea Watches", cat: "watches" }
];

const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
const brand = () => pick(BRANDS);

// Each scenario is a function that returns a fresh scenario instance
// (with randomized numbers + brand where applicable)
const SCENARIOS = [
  // ======= LEVEL 1: Metrics & structure =======
  {
    level: 1, topic: "metrics", gen: () => {
      const b = brand();
      return {
        tag: `Metrics · ${b.cat}`,
        title: "Reading CTR in isolation",
        body: `<strong>${b.name}</strong> is running a new cold video. CTR is <strong>4.2%</strong>, link clicks are 612, but only 1 purchase in 3 days on ${rand(3, 6)},000 EGP spend. Team wants to scale because CTR is "amazing."`,
        stats: [["CTR", "4.2%"], ["Clicks", "612"], ["Purchases", "1"], ["Spend", `${rand(3,6)}k EGP`]],
        options: [
          { t: "Scale the budget 2x since CTR is strong", c: false },
          { t: "Kill the ad, creative is clearly weak", c: false },
          { t: "Pause and investigate CVR — CTR without conversions likely means clickbait hook or broken LP", c: true },
          { t: "Duplicate into a new audience", c: false }
        ],
        explain: "CTR in isolation is a vanity metric. 4.2% with 612 clicks and 1 purchase = 0.16% site CVR. Either the hook is misleading, the site is broken, or the offer isn't matching the promise. Diagnose before scaling."
      };
    }
  },
  {
    level: 1, topic: "structure", gen: () => {
      return {
        tag: "Structure",
        title: "CBO or ABO for testing?",
        body: `You need to test 5 new creative concepts. Budget is 2,000 EGP/day total. Which structure?`,
        options: [
          { t: "One CBO with 5 ad sets at 400 EGP each, let Meta distribute", c: false },
          { t: "5 ABO ad sets at 400 EGP each so each creative gets equal data", c: true },
          { t: "One ad set with 5 ads, let Meta pick the winner", c: false },
          { t: "Advantage+ Shopping with all 5 creatives in one campaign", c: false }
        ],
        explain: "Testing requires equal spend per variable. CBO will dump 80% into one set within 24h, starving the others of data. ABO forces each creative to spend and gives you a clean read. Use CBO when scaling a known winner, not when testing."
      };
    }
  },
  {
    level: 1, topic: "metrics", gen: () => {
      const cpm = rand(180, 320);
      return {
        tag: "Metrics",
        title: "CPM spike — what does it mean?",
        body: `Your CPM jumped from 150 to <strong>${cpm} EGP</strong> over 5 days. Frequency is 4.1. CTR dropped from 2.8% to 1.6%.`,
        stats: [["CPM", `${cpm} EGP`], ["Frequency", "4.1"], ["CTR now", "1.6%"], ["CTR before", "2.8%"]],
        options: [
          { t: "Ad auction got more competitive — bid higher", c: false },
          { t: "Classic creative fatigue — frequency too high, ad burning itself out", c: true },
          { t: "Audience changed on Meta's side", c: false },
          { t: "iOS update broke tracking", c: false }
        ],
        explain: "CPM climbing + frequency above 4 + CTR dropping is the textbook fatigue signature. Users have seen this ad too many times and are ignoring it, so Meta has to pay more to place impressions. Ship new creative."
      };
    }
  },
  {
    level: 1, topic: "metrics", gen: () => {
      const b = brand();
      const ts = (rand(8, 18));
      return {
        tag: `Creative · ${b.cat}`,
        title: "Low thumbstop rate",
        body: `<strong>${b.name}</strong>'s new video ad has a thumbstop rate of <strong>${ts}%</strong>. CTR is 1.1%. Before you ship new creative, what's the first diagnosis?`,
        stats: [["Thumbstop", `${ts}%`], ["CTR", "1.1%"]],
        options: [
          { t: "The body of the ad is boring", c: false },
          { t: "The CTA is weak", c: false },
          { t: "The first 3 seconds (hook) are not stopping the scroll", c: true },
          { t: "Audience is wrong", c: false }
        ],
        explain: "Thumbstop = 3-second views ÷ impressions. Below 20% means the hook is failing. Nothing else in the ad matters if the first 3 seconds don't stop the scroll."
      };
    }
  },

  // ======= LEVEL 2: Diagnosis =======
  {
    level: 2, topic: "diagnosis", gen: () => {
      const b = brand();
      const spend = rand(12, 25);
      return {
        tag: `Diagnosis · ${b.cat}`,
        title: "Good CTR, terrible ROAS",
        body: `<strong>${b.name}</strong> has been running 5 days. CTR 3.1%, CPC 3.8 EGP, ${spend},000 EGP spent, 2 purchases, 14 ATCs. ROAS 0.4. What's the primary problem?`,
        stats: [["CTR", "3.1%"], ["CPC", "3.8 EGP"], ["Spend", `${spend}k EGP`], ["Purchases", "2"], ["ATCs", "14"], ["ROAS", "0.4"]],
        options: [
          { t: "Creative is weak — kill and replace", c: false },
          { t: "Audience is wrong — change targeting", c: false },
          { t: "Checkout friction — ATCs prove intent, but people abandon at checkout (shipping reveal, payment options, trust)", c: true },
          { t: "Budget too low to exit learning", c: false }
        ],
        explain: "CTR and CPC are healthy — creative is doing its job. 14 ATCs with only 2 purchases is a 14% cart-to-purchase rate, which is broken. Check: shipping cost reveal at checkout, COD availability, payment flow, form field count, page load speed. The money leak is post-click, not in the ad."
      };
    }
  },
  {
    level: 2, topic: "diagnosis", gen: () => {
      const b = brand();
      return {
        tag: `Tracking · ${b.cat}`,
        title: "Shopify vs Meta mismatch",
        body: `<strong>${b.name}</strong> — Shopify shows 42 orders yesterday worth 38,000 EGP. Meta Ads Manager shows 67 purchases worth 61,000 EGP. What's the most likely cause?`,
        options: [
          { t: "Meta is taking credit for organic orders via view-through attribution", c: false },
          { t: "Pixel and CAPI are both firing on purchases without deduplication — double counting", c: true },
          { t: "Shopify is broken", c: false },
          { t: "Attribution window is too long", c: false }
        ],
        explain: "Meta showing ~60% more than Shopify = classic double-fire. Both Pixel and CAPI are sending Purchase events but event_id isn't matching, so Meta counts each purchase twice. Fix: deduplicate via event_id or disable one of the sources. Without this fix, every optimization decision is corrupt."
      };
    }
  },
  {
    level: 2, topic: "diagnosis", gen: () => {
      const b = brand();
      return {
        tag: `Fatigue · ${b.cat}`,
        title: "The slow decline",
        body: `<strong>${b.name}</strong> winning ad has been running 3 weeks. ROAS has slid from 3.8 → 2.9 → 2.1 → 1.4 across those weeks. Frequency is 6.7. CPM has climbed 40%.`,
        stats: [["Week 1 ROAS", "3.8"], ["Week 4 ROAS", "1.4"], ["Frequency", "6.7"], ["CPM change", "+40%"]],
        options: [
          { t: "Kill the ad immediately and wait to test new creative", c: false },
          { t: "Duplicate ad set with 2 new creatives, keep original at reduced budget, compare for 72h", c: true },
          { t: "Broaden the audience to fight frequency", c: false },
          { t: "Raise budget to push through the fatigue", c: false }
        ],
        explain: "Don't kill a proven winner cold — you lose all the learning. Duplicate the ad set with fresh creative, reduce old ad set budget by 50%, run both for 48–72h. New creative with the same targeting almost always recovers performance. In 30 days you can revive the original — the audience has rotated."
      };
    }
  },
  {
    level: 2, topic: "cro", gen: () => {
      const b = brand();
      return {
        tag: `CRO · ${b.cat}`,
        title: "Low CVR, client refuses to change the site",
        body: `<strong>${b.name}</strong> has 2.1% site CVR on Shopify. Client won't change the site (their dev is booked for 2 months). ROAS is 0.9. You need to make ads profitable now.`,
        options: [
          { t: "Switch campaign optimization from Purchase to Add to Cart, and run retargeting for ATC audiences", c: true },
          { t: "Pause all ads until the site is fixed", c: false },
          { t: "Increase budget to force more volume", c: false },
          { t: "Change to Traffic objective", c: false }
        ],
        explain: "When the site converts poorly but ATC works, shift optimization to ATC (more signal for Meta) and build aggressive BOF retargeting — ATC audiences from last 14 days see offer-heavy creative. You can also consider WhatsApp/lead-form funnels that bypass the broken checkout entirely."
      };
    }
  },
  {
    level: 2, topic: "diagnosis", gen: () => {
      const b = brand();
      return {
        tag: `Diagnosis · ${b.cat}`,
        title: "CTR 0.6%, everything else unknown",
        body: `<strong>${b.name}</strong>'s new cold video. Day 2. Spend 1,800 EGP. CTR 0.6%. Only 11 link clicks. Client is panicking.`,
        options: [
          { t: "Kill it, the creative is dead", c: false },
          { t: "Let it run — day 2 isn't enough data, you need 72h and 50 clicks minimum before deciding", c: true },
          { t: "Double the budget to force more impressions", c: false },
          { t: "Change the audience", c: false }
        ],
        explain: "Day 2 decisions are noise. Meta's learning phase needs 50+ conversions (or 50+ link clicks for lower-funnel metrics) to stabilize. Let it run another 24–48h. If CTR is still below 1% with 50+ clicks, then creative is confirmed weak."
      };
    }
  },
  {
    level: 2, topic: "tracking", gen: () => {
      const b = brand();
      return {
        tag: `Tracking · ${b.cat}`,
        title: "Purchase EMQ is 5.2",
        body: `<strong>${b.name}</strong>'s Purchase event has an Event Match Quality of <strong>5.2</strong>. Meta says "Fair." What's your priority?`,
        options: [
          { t: "Ignore it, EMQ doesn't affect performance much", c: false },
          { t: "Disable CAPI to simplify the setup", c: false },
          { t: "Add more customer parameters to CAPI — hashed email, phone, IP, user agent, FBP, FBC", c: true },
          { t: "Switch to Traffic objective until EMQ improves", c: false }
        ],
        explain: "EMQ below 7 means Meta can't match most purchases back to users — you're optimizing on noise. Adding hashed customer data (email, phone) and browser parameters (FBP, FBC, IP, UA) usually lifts EMQ to 8–10 within a week. Better signal = better optimization = better CPA."
      };
    }
  },
  {
    level: 2, topic: "diagnosis", gen: () => {
      const b = brand();
      const aov = rand(220, 380);
      const cpa = rand(180, 280);
      return {
        tag: `Unit economics · ${b.cat}`,
        title: "CPA is close to AOV",
        body: `<strong>${b.name}</strong>: average order value is <strong>${aov} EGP</strong>, CPA is <strong>${cpa} EGP</strong>. Client says "keep scaling." What do you tell them?`,
        stats: [["AOV", `${aov} EGP`], ["CPA", `${cpa} EGP`]],
        options: [
          { t: "Scale, Meta will optimize down the CPA", c: false },
          { t: "Stop and fix AOV first: bundles, free shipping threshold, post-purchase upsells — scaling a bad unit economy just loses money faster", c: true },
          { t: "Raise prices 50%", c: false },
          { t: "Switch to a different product", c: false }
        ],
        explain: "If CPA ≈ AOV, every sale nets zero (or negative after COGS). Scaling multiplies losses. Fix AOV with bundles (2-for-X pricing), free shipping over a threshold, cart upsells. A 30% AOV lift turns a broken account profitable overnight."
      };
    }
  },

  // ======= LEVEL 3: Optimization / Scaling =======
  {
    level: 3, topic: "scaling", gen: () => {
      const b = brand();
      const budget = rand(500, 900);
      const roas = (2.8 + Math.random() * 1.2).toFixed(1);
      return {
        tag: `Scaling · ${b.cat}`,
        title: "The winning ad set",
        body: `<strong>${b.name}</strong>: one ad set at ${budget} EGP/day has been holding ROAS ${roas} for 8 days. Client wants to 3x the budget immediately.`,
        stats: [["Daily budget", `${budget} EGP`], ["ROAS", roas], ["Days stable", "8"]],
        options: [
          { t: "Raise to 3x in one move — it's been stable", c: false },
          { t: "Duplicate at 2x budget in a parallel CBO, raise original by 30% every 48h, add fresh creatives incrementally", c: true },
          { t: "Kill the ad set and launch Advantage+ Shopping", c: false },
          { t: "Keep it at current budget, diversify to new products", c: false }
        ],
        explain: "3x in one move resets learning and almost always spikes CPA. Safe scaling: 30% vertical lifts every 48h on the original + horizontal duplicates at higher budgets in parallel. This way you capture upside without torching what works."
      };
    }
  },
  {
    level: 3, topic: "creative", gen: () => {
      const b = brand();
      return {
        tag: `Creative testing · ${b.cat}`,
        title: "Structuring a creative test",
        body: `<strong>${b.name}</strong>: you have 4 new creative concepts to test. Total daily budget 1,600 EGP. Pick the cleanest structure.`,
        options: [
          { t: "One CBO campaign, 4 ad sets with 1 ad each, budget split automatically by Meta", c: false },
          { t: "One ABO campaign, 4 ad sets, 400 EGP each, same audience, run 3–5 days", c: true },
          { t: "4 separate campaigns", c: false },
          { t: "One ad set with all 4 creatives, let Meta rotate", c: false }
        ],
        explain: "ABO with identical audience and one creative per ad set gives clean reads — you isolate creative as the only variable. CBO would distort the test within 24h. One ad set with 4 creatives lets Meta pick a winner but you lose the ability to see per-creative data clearly."
      };
    }
  },
  {
    level: 3, topic: "scaling", gen: () => {
      const b = brand();
      return {
        tag: `Retargeting · ${b.cat}`,
        title: "Setting up the BOF ladder",
        body: `<strong>${b.name}</strong>'s pixel data is mature — 90 days of warm audiences. You're building retargeting. Rank these in descending order of expected ROAS:`,
        options: [
          { t: "Site visitors 30d > IG engagers 90d > ATC 14d > IC 7d", c: false },
          { t: "IC 7d > ATC 14d > Site visitors 30d > IG engagers 90d", c: true },
          { t: "Video viewers 180d > IG engagers 90d > ATC 14d > IC 7d", c: false },
          { t: "All retargeting audiences perform the same", c: false }
        ],
        explain: "Intent depth determines ROAS. Someone who initiated checkout 7 days ago is gold — they showed highest intent most recently. ATCs are strong. Site visitors are warm. Page engagers are lukewarm. The deeper the intent + tighter the window = higher ROAS."
      };
    }
  },
  {
    level: 3, topic: "scaling", gen: () => {
      const b = brand();
      return {
        tag: `Retargeting · ${b.cat}`,
        title: "Exclusions that actually matter",
        body: `<strong>${b.name}</strong>: you're running TOF, MOF, and BOF campaigns. Which exclusion is non-negotiable?`,
        options: [
          { t: "Exclude competitor brand followers from TOF", c: false },
          { t: "Exclude purchasers (30–60 days) from TOF and MOF", c: true },
          { t: "Exclude employees from all campaigns", c: false },
          { t: "Exclude men from skincare ads", c: false }
        ],
        explain: "Paying to acquire someone who just bought is the single biggest waste in most accounts. Exclude purchasers from TOF and MOF for 30–60 days (longer if your buy cycle is longer). BOF can still retarget them for complementary products or upsells."
      };
    }
  },
  {
    level: 3, topic: "cro", gen: () => {
      const b = brand();
      const aov = rand(300, 500);
      return {
        tag: `CRO · ${b.cat}`,
        title: "AOV lever",
        body: `<strong>${b.name}</strong> has AOV of <strong>${aov} EGP</strong>. CPA is 240 EGP. Margin is bleeding. Client can't change prices. Best AOV lever?`,
        options: [
          { t: "Run a 10% off sitewide", c: false },
          { t: "Add bundles (2-for-X pricing) and set free shipping threshold at ~1.4x AOV", c: true },
          { t: "Change ad creative to push 'limited stock'", c: false },
          { t: "Switch to a different campaign objective", c: false }
        ],
        explain: "A bundle at 10% off + free shipping threshold above AOV are the fastest non-price levers. Customers rationalize adding a second item to unlock free shipping. Bundle discount feels like added value without touching the hero SKU's price. 20–40% AOV lift is typical."
      };
    }
  },
  {
    level: 3, topic: "scaling", gen: () => {
      const b = brand();
      return {
        tag: `Scaling · ${b.cat}`,
        title: "Ramadan spike strategy",
        body: `<strong>${b.name}</strong>: it's 10 days to Ramadan. Your proven winner runs at 1,500 EGP/day. Client wants to scale hard for the Ramadan window. Best approach?`,
        options: [
          { t: "Launch 1 CBO with 5x budget overnight", c: false },
          { t: "Begin scaling now: +30% every 2 days on original, duplicate into new CBO at 2x starting today, build retargeting, ship 3 new creative angles before Ramadan starts", c: true },
          { t: "Wait until Ramadan day 1 to scale", c: false },
          { t: "Keep current budget, let the season do the work", c: false }
        ],
        explain: "Scaling needs runway. 10 days is enough to do it right: lift the original steadily, launch parallel CBOs at higher budgets, and prep creative ahead of time because CPMs will spike during Ramadan. Waiting until day 1 means scaling into a hot auction with a cold learning phase."
      };
    }
  },
  {
    level: 3, topic: "creative", gen: () => {
      const b = brand();
      return {
        tag: `Creative · ${b.cat}`,
        title: "Client won't shoot more creative",
        body: `<strong>${b.name}</strong>: client refuses to shoot new UGC for 60 days. Current winners are fatiguing. What do you do?`,
        options: [
          { t: "Pause all ads until new creative arrives", c: false },
          { t: "Re-cut existing footage into 5 new angles (different hooks, captions, music), pull static frames for 10 image ads, rotate customer UGC from reviews with permission", c: true },
          { t: "Use AI-generated images only", c: false },
          { t: "Hope fatigue plateaus", c: false }
        ],
        explain: "Good media buyers produce inside constraints. Existing footage can become: different-hook recuts, static frames repurposed, customer-UGC with permission, voiceover changes, caption-only variants. You can squeeze 20+ creatives out of 1 shoot day if you have to."
      };
    }
  },
  {
    level: 3, topic: "diagnosis", gen: () => {
      const b = brand();
      const spend = rand(40, 80);
      return {
        tag: `Diagnosis · ${b.cat}`,
        title: "Advantage+ Shopping is underperforming",
        body: `<strong>${b.name}</strong>: Advantage+ Shopping at ${spend},000 EGP over 7 days. ROAS 1.3. Your manual CBO pulling 2.8. Kill A+?`,
        stats: [["A+ ROAS", "1.3"], ["Manual ROAS", "2.8"], ["Spend", `${spend}k EGP`]],
        options: [
          { t: "Kill A+, it's clearly worse", c: false },
          { t: "Before killing, check creative in A+ — most A+ failures are creative mismatch (A+ surfaces a mix of your creatives Meta picks, not always your winners). Upload only your proven winners into A+.", c: true },
          { t: "Raise A+ budget to force learning", c: false },
          { t: "Switch to manual ABO", c: false }
        ],
        explain: "Advantage+ Shopping uses whatever creatives you upload — but it's Meta picking the mix, not you. If you only uploaded untested creative, A+ will burn budget on losers. Always upload your proven winners into A+ alongside the new ones. Often that single change doubles A+ ROAS."
      };
    }
  },
  {
    level: 3, topic: "scaling", gen: () => {
      const b = brand();
      return {
        tag: `Horizontal scaling · ${b.cat}`,
        title: "Expanding to GCC",
        body: `<strong>${b.name}</strong> (Egypt-only so far) is profitable at 5,000 EGP/day. Client wants to expand to Saudi and UAE. Best first move?`,
        options: [
          { t: "Duplicate the Egypt campaign into KSA/UAE at the same budget", c: false },
          { t: "Launch a fresh campaign with USD/SAR/AED budgets, creative localized (English + Arabic with KSA/UAE dialect cues where useful), and pricing in local currency on the site first", c: true },
          { t: "Run one campaign targeting all three countries", c: false },
          { t: "Wait and scale Egypt more first", c: false }
        ],
        explain: "New markets need prep, not just a duplicate. KSA/UAE have different CPMs (2–4x higher), different consumer expectations, different pricing sensitivity, and COD works differently. Your site needs to handle the currency. Treat each market as a fresh launch with its own creative + landing page localization."
      };
    }
  },
  {
    level: 3, topic: "cro", gen: () => {
      const b = brand();
      return {
        tag: `Offer · ${b.cat}`,
        title: "The stalled account",
        body: `<strong>${b.name}</strong>: ROAS has been stuck at 1.6–1.8 for 6 weeks. Creative is fresh. Audience is broad. Site speed is fine. Where's the hidden lever?`,
        options: [
          { t: "Change ad objective", c: false },
          { t: "Restructure the offer: introduce a bundle, add a free shipping threshold, add a post-purchase upsell. Offer work often breaks plateaus that creative can't.", c: true },
          { t: "Run a 50% off sale", c: false },
          { t: "Rebuild the campaign structure", c: false }
        ],
        explain: "Plateaus usually signal an offer problem, not a creative problem. When ROAS is stable but stuck, unit economics are capping you. Bundles, shipping thresholds, and post-purchase upsells change AOV, which changes the ROAS equation without needing the ad to work harder."
      };
    }
  },
  {
    level: 2, topic: "diagnosis", gen: () => {
      const b = brand();
      return {
        tag: `Diagnosis · ${b.cat}`,
        title: "Everything looks fine except purchases",
        body: `<strong>${b.name}</strong>: CTR 2.4% (ok), CPC 4.1 EGP (ok), ATC rate 4.8% (strong), 0 purchases in 48h on 6,000 EGP spend. Pixel Helper on the thank-you page shows... nothing.`,
        options: [
          { t: "Creative is weak", c: false },
          { t: "Pause spend immediately — Purchase event is not firing, Meta has no signal to optimize on, every hour is wasted budget", c: true },
          { t: "Audience is wrong", c: false },
          { t: "Just wait for Meta to optimize", c: false }
        ],
        explain: "If Pixel Helper shows no Purchase event on the thank-you page, tracking is broken. Every pound you spend now trains Meta on nothing. Pause, fix the pixel/CAPI, test a real purchase, confirm the event fires, then unpause. This is the #1 hidden budget killer."
      };
    }
  },
  {
    level: 1, topic: "metrics", gen: () => {
      const b = brand();
      return {
        tag: `Metrics · ${b.cat}`,
        title: "Frequency is 2.1 — good or bad?",
        body: `<strong>${b.name}</strong>: day 10 of a cold campaign. Frequency 2.1. CTR steady. ROAS holding. What does frequency 2.1 mean here?`,
        options: [
          { t: "Too high, users are over-exposed", c: false },
          { t: "Healthy — under 3 on cold is fine, monitor it but don't act yet", c: true },
          { t: "Too low, audience is too big", c: false },
          { t: "Frequency doesn't matter", c: false }
        ],
        explain: "Frequency under 3 on cold audiences is healthy. The fatigue threshold is usually 4–5 on cold, higher is acceptable on retargeting. 2.1 means each user has seen the ad about twice — well within safe range. Keep monitoring CTR and CPM for early fatigue signals."
      };
    }
  },
  {
    level: 2, topic: "creative", gen: () => {
      const b = brand();
      return {
        tag: `Creative · ${b.cat}`,
        title: "The lifestyle ad plateau",
        body: `<strong>${b.name}</strong>'s lifestyle video has run 6 weeks. Still profitable at ROAS 2.1 but slipping. You have budget for 3 new creatives. What angles do you test?`,
        options: [
          { t: "3 more lifestyle videos with different models", c: false },
          { t: "Mix it up: 1 problem-solution, 1 social proof (customer UGC), 1 founder/origin video — different angles, not just variations", c: true },
          { t: "3 static images", c: false },
          { t: "Wait for the lifestyle ad to fully die", c: false }
        ],
        explain: "Testing more variations of the same angle gives diminishing returns. You already know lifestyle works for this brand. Now test different angles entirely — problem/solution, social proof, founder story — to find the next pillar. Portfolio diversity beats a single winning angle when it's fatiguing."
      };
    }
  },
  {
    level: 3, topic: "creative", gen: () => {
      const b = brand();
      return {
        tag: `Creative · ${b.cat}`,
        title: "Ad stacking question",
        body: `<strong>${b.name}</strong>'s ad set has 1 winning ad (hero) and 5 new test ads. Meta is dumping 85% of spend into the hero and starving the tests. What do you do?`,
        options: [
          { t: "Leave it — Meta knows best", c: false },
          { t: "Move the 5 test ads into a separate ABO ad set so each can spend evenly, keep the hero running solo at full budget", c: true },
          { t: "Pause the hero so tests can breathe", c: false },
          { t: "Add more ads to the same set", c: false }
        ],
        explain: "When Meta has a clear winner, it won't spend on alternatives — which is correct for performance but kills your ability to test. Separate testing from scaling: ABO for tests (forced equal spend), CBO/single ad for winner. Never mix a proven winner with untested ads in the same ad set."
      };
    }
  },
  {
    level: 2, topic: "cro", gen: () => {
      const b = brand();
      return {
        tag: `CRO · ${b.cat}`,
        title: "COD abandonment rate is 38%",
        body: `<strong>${b.name}</strong>: of 100 COD orders placed, 38 are rejected on delivery. Client is losing money on shipping and returns. Your role as media buyer?`,
        options: [
          { t: "Ignore — that's an ops problem", c: false },
          { t: "Coordinate with client: use creative to pre-qualify (clear price, shipping time, product specs); run retargeting to reduce impulse-only buyers; consider requiring partial prepayment creative to filter buyer intent", c: true },
          { t: "Stop running COD ads", c: false },
          { t: "Lower prices to reduce rejection", c: false }
        ],
        explain: "COD rejection rate is a media + ops problem. Media side: creative that shows price and shipping time clearly filters out surprise-reject buyers. Retargeting ATC audiences (higher intent) lowers rejection rate vs cold. Some brands switch to 50-EGP partial prepayment via Fawry/Valu — rejection drops 20–30% overnight."
      };
    }
  },
  {
    level: 1, topic: "structure", gen: () => {
      return {
        tag: "Structure",
        title: "When should you use Advantage+ Shopping?",
        body: `Advantage+ Shopping (ASC) replaces manual campaign structure with one AI-managed campaign. When is it the right call?`,
        options: [
          { t: "Always, it's newer so it's better", c: false },
          { t: "When pixel is mature (50+ purchases/week), you have 5+ proven creatives, and you want to scale efficiently without micromanaging ad sets", c: true },
          { t: "For new accounts with no data", c: false },
          { t: "Only for ecommerce above 50M EGP/year", c: false }
        ],
        explain: "ASC shines when Meta has enough pixel signal to optimize well (50+ purchases/week is the rough threshold) and you have a creative library it can work from. New accounts with thin pixel data should build signal with manual campaigns first, then layer ASC on top once signal is strong."
      };
    }
  },
  {
    level: 3, topic: "diagnosis", gen: () => {
      const b = brand();
      return {
        tag: `Diagnosis · ${b.cat}`,
        title: "ROAS dropped after a site redesign",
        body: `<strong>${b.name}</strong>: client launched a new Shopify theme 3 days ago. ROAS dropped from 3.1 → 1.4. Ads didn't change. What do you check first?`,
        options: [
          { t: "Assume Meta changed something", c: false },
          { t: "Verify pixel and CAPI are still firing correctly on the new theme, check site speed, confirm Purchase event still has event_id, test a real purchase end-to-end", c: true },
          { t: "Change campaign objective", c: false },
          { t: "Kill the campaign and relaunch", c: false }
        ],
        explain: "Theme redesigns break pixels 80% of the time — custom JavaScript, event listeners, and thank-you page paths change. When ROAS drops the day after a theme change, tracking is the first suspect. Test a real purchase, check event_id, verify EMQ. The creative and audience didn't suddenly break."
      };
    }
  },
  {
    level: 2, topic: "diagnosis", gen: () => {
      const b = brand();
      return {
        tag: `Diagnosis · ${b.cat}`,
        title: "Everything's fine until the weekend",
        body: `<strong>${b.name}</strong>: ROAS is 2.8 Mon–Fri but drops to 1.2 Sat–Sun for 3 weeks straight. Creative and audience haven't changed. What do you do?`,
        options: [
          { t: "Ignore, it averages out", c: false },
          { t: "Schedule ad delivery to Mon–Fri only, OR reduce weekend budgets 60–70% and test weekend-specific creative (leisure/rest angle vs weekday commute angle)", c: true },
          { t: "Change the whole strategy", c: false },
          { t: "Assume weekends will improve", c: false }
        ],
        explain: "Day-of-week patterns are real in Egypt — weekend shopping behavior differs (more family, more leisure browsing, less checkout). Options: dayparting (run only on profitable days), reduced weekend budgets, or weekend-specific creative that matches the mood. Don't let a consistent pattern 'average out' — shape spend around it."
      };
    }
  },
  {
    level: 1, topic: "metrics", gen: () => {
      const b = brand();
      return {
        tag: `Metrics · ${b.cat}`,
        title: "AOV vs CPA relationship",
        body: `<strong>${b.name}</strong>: AOV is 420 EGP. CPA is 140 EGP. Gross margin on product is 60%. Are ads profitable?`,
        stats: [["AOV", "420 EGP"], ["CPA", "140 EGP"], ["Gross margin", "60%"]],
        options: [
          { t: "Yes, CPA < AOV so it's profitable", c: false },
          { t: "Calculate: Revenue 420 × 60% margin = 252 EGP gross profit. Minus 140 CPA = 112 EGP net per order. Yes — healthy.", c: true },
          { t: "Not profitable", c: false },
          { t: "Can't tell without more info", c: false }
        ],
        explain: "CPA < AOV isn't enough. You need: (AOV × margin%) - CPA = net profit per order. Here: 420 × 0.6 = 252, minus 140 CPA = 112 EGP profit. Many accounts 'look profitable' by CPA:AOV but actually lose money because margin is thin. Always run the margin math."
      };
    }
  },
  {
    level: 3, topic: "scaling", gen: () => {
      const b = brand();
      return {
        tag: `Scaling · ${b.cat}`,
        title: "When to consolidate vs split",
        body: `<strong>${b.name}</strong>: you have 6 active ad sets across 3 campaigns, each at 200–400 EGP/day, all roughly breaking even. Is this the right structure?`,
        options: [
          { t: "Yes, diversification is good", c: false },
          { t: "Consolidate: merge into 1–2 CBOs with bigger budgets so Meta has enough signal to optimize. Small fragmented ad sets starve each other of conversions.", c: true },
          { t: "Add more ad sets for more testing", c: false },
          { t: "Kill them all and start fresh", c: false }
        ],
        explain: "Fragmented structures often fail because no ad set hits 50 conversions/week (learning threshold), so nothing ever stabilizes. Consolidating into fewer ad sets with higher budgets lets Meta actually optimize. More isn't better — more signal per ad set is better."
      };
    }
  },
  {
    level: 2, topic: "creative", gen: () => {
      const b = brand();
      return {
        tag: `Creative · ${b.cat}`,
        title: "Testing hooks vs bodies",
        body: `<strong>${b.name}</strong>: you have 1 ad that works. Want to iterate. Best first test?`,
        options: [
          { t: "Swap the entire ad", c: false },
          { t: "Change only the hook (first 3 seconds) and run it against the original — hooks are the #1 lever, isolating them lets you compound wins on a proven body+CTA", c: true },
          { t: "Change only the CTA text", c: false },
          { t: "Change the audience", c: false }
        ],
        explain: "Iteration beats full reinvention. If the body+CTA works, keep them and test new hooks. A new hook on a proven body is the highest-EV test you can run. Once you find a better hook, then test body variations on top of the new winning hook."
      };
    }
  },
  {
    level: 3, topic: "cro", gen: () => {
      const b = brand();
      return {
        tag: `CRO · ${b.cat}`,
        title: "The checkout funnel leak",
        body: `<strong>${b.name}</strong>'s funnel: View Content 10,000 → ATC 800 (8%) → Initiate Checkout 400 (50%) → Purchase 80 (20%). Where's the biggest leak?`,
        stats: [["VC → ATC", "8%"], ["ATC → IC", "50%"], ["IC → Purchase", "20%"]],
        options: [
          { t: "VC → ATC is the weakest, fix product page", c: false },
          { t: "IC → Purchase at 20% is alarming — 80% of checkouts abandon. Likely shipping reveal-shock, payment options, or a broken form. Biggest % lift available here.", c: true },
          { t: "ATC → IC is the problem", c: false },
          { t: "Everything is normal", c: false }
        ],
        explain: "IC → Purchase at 20% is a red flag. Healthy is 50–70% for COD-friendly checkouts. The 80% who initiated but didn't complete are telling you something's wrong at the final step: shipping cost surprise, no COD, too many fields, payment gateway issues, trust cues missing. This is the single highest-leverage fix."
      };
    }
  },
  {
    level: 1, topic: "structure", gen: () => {
      return {
        tag: "Structure",
        title: "Where does the optimization goal live?",
        body: `You want to optimize for Purchase instead of ATC. Where in Meta do you change this?`,
        options: [
          { t: "Campaign level", c: false },
          { t: "Ad set level", c: true },
          { t: "Ad level", c: false },
          { t: "Events Manager", c: false }
        ],
        explain: "Optimization goal is an ad set-level setting. Campaign sets the objective (Sales/Leads/Traffic), but the specific event to optimize for (Purchase vs ATC vs IC) lives at the ad set. Know your layers — this is one of the most common structural mistakes new media buyers make."
      };
    }
  },
  {
    level: 2, topic: "diagnosis", gen: () => {
      const b = brand();
      return {
        tag: `Learning phase · ${b.cat}`,
        title: "Stuck in learning phase",
        body: `<strong>${b.name}</strong>'s new ad set has been running 12 days. Meta still shows "Learning Limited." What's happening?`,
        options: [
          { t: "Wait longer", c: false },
          { t: "Not hitting 50 conversions in 7 days. Either: budget is too low, optimization event is too deep (switch Purchase → ATC temporarily), or audience is too small. Pick one and fix.", c: true },
          { t: "Kill and relaunch", c: false },
          { t: "Meta is broken", c: false }
        ],
        explain: "'Learning Limited' means the ad set isn't getting enough conversions to stabilize (need 50/week). Fix: raise budget, switch to a shallower event (ATC if Purchase is too rare), or broaden the audience. Don't leave ad sets in perma-learning — they deliver worse CPA than stable ones."
      };
    }
  }
];

// Quick lookup for "take quiz for this lesson" deep links
const LESSON_TOPIC_MAP = {
  "l1-1": ["structure"],
  "l1-2": ["metrics"],
  "l1-3": ["structure"],
  "l1-4": ["tracking"],
  "l1-5": ["creative"],
  "l2-1": ["diagnosis"],
  "l2-2": ["creative"],
  "l2-3": ["tracking"],
  "l2-4": ["diagnosis"],
  "l2-5": ["metrics", "diagnosis"],
  "l3-1": ["scaling"],
  "l3-2": ["creative"],
  "l3-3": ["scaling"],
  "l3-4": ["cro"],
  "l3-5": ["cro", "creative"]
};
