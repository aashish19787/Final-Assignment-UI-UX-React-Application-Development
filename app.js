/* ======================================================
   ECOSELECT — app.js
   Vanilla JS. No backend. No build step.
   ====================================================== */

/* ------------------------------------------------------
   1. DATA
   Rating is NOT hardcoded — it's computed by scoreProduct()
   from factors (see section 2), per the brief's improvement #3.
   ------------------------------------------------------ */

const products = [
  {
    id: "plastic-bottle",
    name: "Plastic Bottle",
    category: "Kitchen",
    factors: { reusable:false, recyclable:true,  biodegradable:false, longLifespan:false },
    whyNot: [
      "Takes up to 450 years to fully decompose",
      "Single-use design drives plastic pollution in oceans and landfills",
      "Often made from petroleum-based plastics (PET)",
      "Microplastics can leach into water over time"
    ],
    alternatives: [
      { name:"Stainless Steel Bottle", factors:{ reusable:true, recyclable:true, biodegradable:false, longLifespan:true } },
      { name:"Glass Bottle", factors:{ reusable:true, recyclable:true, biodegradable:false, longLifespan:true } },
      { name:"Klean Kanteen Classic", factors:{ reusable:true, recyclable:true, biodegradable:false, longLifespan:true } }
    ],
    comparison: { reusable:["No","Yes"], plasticWaste:["High","Low"], lifespan:["~1 use","10+ years"], cost:["Cheap upfront","Better long-term"] },
    carbonNote: "Switching to a reusable bottle saves roughly 365 single-use plastic bottles per year, per daily user."
  },
  {
    id: "plastic-toothbrush",
    name: "Plastic Toothbrush",
    category: "Personal Care",
    factors: { reusable:false, recyclable:false, biodegradable:false, longLifespan:false },
    whyNot: [
      "Nearly impossible to recycle due to mixed plastic and nylon parts",
      "Over 1 billion toothbrushes are discarded yearly in the US alone",
      "Plastic handle persists in landfills for centuries",
      "Replaced every 3 months, generating constant waste"
    ],
    alternatives: [
      { name:"Bamboo Toothbrush", factors:{ reusable:false, recyclable:true, biodegradable:true, longLifespan:false } },
      { name:"Electric Toothbrush (Replaceable Heads)", factors:{ reusable:true, recyclable:true, biodegradable:false, longLifespan:true } }
    ],
    comparison: { reusable:["No","Partial"], plasticWaste:["High","Low"], lifespan:["3 months","3 months (handle reused)"], cost:["Cheap","Slightly more, less waste"] },
    carbonNote: "A bamboo handle replaces roughly 4 plastic toothbrushes a year with a compostable alternative."
  },
  {
    id: "disposable-razor",
    name: "Disposable Razor",
    category: "Personal Care",
    factors: { reusable:false, recyclable:false, biodegradable:false, longLifespan:false },
    whyNot: [
      "Mixed plastic and metal makes recycling nearly impossible",
      "Average user throws away 7+ disposable razors per year",
      "Blades and plastic bodies both end up in landfill",
      "Designed for short-term use, not durability"
    ],
    alternatives: [
      { name:"Safety Razor (Metal, Replaceable Blade)", factors:{ reusable:true, recyclable:true, biodegradable:false, longLifespan:true } },
      { name:"Electric Razor", factors:{ reusable:true, recyclable:true, biodegradable:false, longLifespan:true } }
    ],
    comparison: { reusable:["No","Yes"], plasticWaste:["High","Very low"], lifespan:["Weeks","Years"], cost:["Cheap, repeats","One-time, durable"] },
    carbonNote: "A safety razor can last 10+ years, replacing hundreds of disposable razors over its lifetime."
  },
  {
    id: "plastic-bag",
    name: "Plastic Bag",
    category: "Kitchen",
    factors: { reusable:false, recyclable:false, biodegradable:false, longLifespan:false },
    whyNot: [
      "Used for an average of 12 minutes before disposal",
      "Takes 20+ years to break down, never fully biodegrading",
      "A major source of ocean and marine wildlife harm",
      "Rarely accepted in curbside recycling programs"
    ],
    alternatives: [
      { name:"Reusable Tote Bag", factors:{ reusable:true, recyclable:true, biodegradable:false, longLifespan:true } },
      { name:"Cotton Mesh Produce Bag", factors:{ reusable:true, recyclable:true, biodegradable:true, longLifespan:true } }
    ],
    comparison: { reusable:["No","Yes"], plasticWaste:["High","Low"], lifespan:["Minutes","Years"], cost:["Free, repeats","Small one-time cost"] },
    carbonNote: "One reusable tote can replace 500+ single-use plastic bags over its lifetime."
  },
  {
    id: "paper-notebook",
    name: "Paper Notebook (Virgin Pulp)",
    category: "School Supplies",
    factors: { reusable:false, recyclable:true, biodegradable:true, longLifespan:false },
    whyNot: [
      "Virgin paper production drives deforestation",
      "Pulp processing uses large volumes of water and energy",
      "Spiral wire and plastic covers often aren't recycled with the paper",
      "Discarded once filled, with no reuse of the format"
    ],
    alternatives: [
      { name:"Recycled-Paper Notebook", factors:{ reusable:false, recyclable:true, biodegradable:true, longLifespan:false } },
      { name:"Reusable Smart Notebook (Erasable)", factors:{ reusable:true, recyclable:true, biodegradable:false, longLifespan:true } }
    ],
    comparison: { reusable:["No","Yes (erasable)"], plasticWaste:["Low","Low"], lifespan:["One school term","Reused indefinitely"], cost:["Cheap","Higher upfront"] },
    carbonNote: "Recycled paper uses about 60% less energy to produce than virgin paper."
  },
  {
    id: "plastic-pen",
    name: "Plastic Ballpoint Pen",
    category: "School Supplies",
    factors: { reusable:false, recyclable:false, biodegradable:false, longLifespan:false },
    whyNot: [
      "Most are made of mixed plastics that can't be separated for recycling",
      "Billions are discarded globally every year",
      "Ink cartridge and body are rarely designed for refilling",
      "Cheap manufacturing encourages a throwaway mindset"
    ],
    alternatives: [
      { name:"Refillable Metal Pen", factors:{ reusable:true, recyclable:true, biodegradable:false, longLifespan:true } },
      { name:"Wooden Pencil (FSC Certified)", factors:{ reusable:false, recyclable:false, biodegradable:true, longLifespan:false } }
    ],
    comparison: { reusable:["No","Yes"], plasticWaste:["High","Low"], lifespan:["Weeks","Years"], cost:["Cheap, repeats","One-time, refillable"] },
    carbonNote: "A refillable pen can replace 20+ disposable pens over a few years of regular use."
  },
  {
    id: "alkaline-batteries",
    name: "Single-Use Alkaline Batteries",
    category: "Electronics",
    factors: { reusable:false, recyclable:false, biodegradable:false, longLifespan:false },
    whyNot: [
      "Contain heavy metals that can leach into soil and water",
      "Most municipal recycling programs don't accept them",
      "Require new raw material extraction for every purchase",
      "Short usable life relative to manufacturing footprint"
    ],
    alternatives: [
      { name:"Rechargeable NiMH Batteries", factors:{ reusable:true, recyclable:true, biodegradable:false, longLifespan:true } }
    ],
    comparison: { reusable:["No","Yes (500+ cycles)"], plasticWaste:["Low","Low"], lifespan:["One use cycle","Years"], cost:["Cheap, repeats","Higher upfront, cheaper long-term"] },
    carbonNote: "One rechargeable battery can replace 300–500 disposable batteries over its life."
  },
  {
    id: "wired-earbuds-disposable",
    name: "Cheap Disposable Earbuds",
    category: "Electronics",
    factors: { reusable:false, recyclable:false, biodegradable:false, longLifespan:false },
    whyNot: [
      "Low-cost construction means they fail quickly and get discarded",
      "Mixed materials (plastic, copper, magnets) make recycling impractical",
      "Often not covered by e-waste take-back programs",
      "Encourages a buy-and-toss replacement cycle"
    ],
    alternatives: [
      { name:"Repairable Wired Headphones", factors:{ reusable:true, recyclable:true, biodegradable:false, longLifespan:true } },
      { name:"Durable Rechargeable Earbuds", factors:{ reusable:true, recyclable:true, biodegradable:false, longLifespan:true } }
    ],
    comparison: { reusable:["No","Yes"], plasticWaste:["Medium","Low"], lifespan:["Months","Years"], cost:["Cheap, repeats","Higher upfront, durable"] },
    carbonNote: "Choosing repairable electronics can cut personal e-waste significantly over a few years."
  },
  {
    id: "paper-towel",
    name: "Paper Towels",
    category: "Kitchen",
    factors: { reusable:false, recyclable:false, biodegradable:true, longLifespan:false },
    whyNot: [
      "Single-use by design, generating constant waste",
      "Production requires significant water, energy, and trees",
      "Soiled paper towels usually aren't recyclable",
      "Convenience encourages overuse"
    ],
    alternatives: [
      { name:"Reusable Cotton Cloths", factors:{ reusable:true, recyclable:true, biodegradable:true, longLifespan:true } },
      { name:"Washable Bamboo Towels", factors:{ reusable:true, recyclable:true, biodegradable:true, longLifespan:true } }
    ],
    comparison: { reusable:["No","Yes"], plasticWaste:["Low","Low"], lifespan:["One use","Hundreds of washes"], cost:["Ongoing cost","One-time, washable"] },
    carbonNote: "A set of reusable cloths can replace dozens of paper towel rolls per year."
  },
  {
    id: "plastic-cutlery",
    name: "Plastic Cutlery",
    category: "Kitchen",
    factors: { reusable:false, recyclable:false, biodegradable:false, longLifespan:false },
    whyNot: [
      "Thin, mixed plastics are rarely accepted by recyclers",
      "Used for minutes, then discarded for centuries",
      "Commonly littered, contributing to plastic pollution",
      "Often not designed to survive a second use"
    ],
    alternatives: [
      { name:"Reusable Travel Cutlery Set", factors:{ reusable:true, recyclable:true, biodegradable:false, longLifespan:true } },
      { name:"Bamboo Cutlery Set", factors:{ reusable:true, recyclable:true, biodegradable:true, longLifespan:false } }
    ],
    comparison: { reusable:["No","Yes"], plasticWaste:["High","Low"], lifespan:["Minutes","Years"], cost:["Cheap, repeats","Small one-time cost"] },
    carbonNote: "A reusable cutlery set can replace hundreds of single-use utensils a year."
  }
];

/* ------------------------------------------------------
   2. RATING LOGIC
   Points-based system per the brief's improvement #3:
     Reusable        +3
     Recyclable       +2
     Biodegradable    +3
     Long lifespan    +2
   Max = 10. This replaces any hardcoded/random rating.
   ------------------------------------------------------ */

const FACTOR_POINTS = {
  reusable: 3,
  recyclable: 2,
  biodegradable: 3,
  longLifespan: 2
};

function scoreProduct(factors){
  let total = 0;
  for (const key in FACTOR_POINTS){
    if (factors[key]) total += FACTOR_POINTS[key];
  }
  return total; // 0–10
}

function scoreBreakdown(factors){
  return Object.keys(FACTOR_POINTS).map(key => ({
    key,
    label: ({reusable:"Reusable", recyclable:"Recyclable", biodegradable:"Biodegradable", longLifespan:"Long Lifespan"})[key],
    earned: factors[key] ? FACTOR_POINTS[key] : 0,
    max: FACTOR_POINTS[key]
  }));
}

/* Precompute ratings for product + each alternative */
products.forEach(p => {
  p.rating = scoreProduct(p.factors);
  p.alternatives.forEach(a => { a.rating = scoreProduct(a.factors); });
  // best alternative = highest rating
  p.bestAlt = p.alternatives.reduce((best, a) => a.rating > best.rating ? a : best, p.alternatives[0]);
});

/* ------------------------------------------------------
   3. ECO TIPS (static advice, per brief section 5)
   ------------------------------------------------------ */
const ecoTips = [
  "Avoid single-use plastics whenever a reusable option exists.",
  "Buy durable products — longevity beats a low price tag.",
  "Prefer recyclable or biodegradable packaging when you have a choice.",
  "Repair before replacing, especially for electronics.",
  "Buy only what you'll actually use to cut waste at the source.",
  "Check for certifications (FSC, Energy Star) before assuming 'eco' claims are true."
];

/* ------------------------------------------------------
   4. DOM REFERENCES
   ------------------------------------------------------ */
const searchInput   = document.getElementById("searchInput");
const searchBtn     = document.getElementById("searchBtn");
const suggestionsEl = document.getElementById("suggestions");
const browseSection = document.getElementById("browseSection");
const browseGrid    = document.getElementById("browseGrid");
const resultSection = document.getElementById("resultSection");
const filterRow     = document.getElementById("filterRow");
const themeToggle    = document.getElementById("themeToggle");
const themeLabel     = document.getElementById("themeLabel");

let activeCategory = "all";

/* ------------------------------------------------------
   5. SEARCH
   ------------------------------------------------------ */
function findProduct(query){
  const q = query.trim().toLowerCase();
  if (!q) return null;
  // exact match first
  let match = products.find(p => p.name.toLowerCase() === q);
  if (match) return match;
  // partial match
  match = products.find(p => p.name.toLowerCase().includes(q) || q.includes(p.name.toLowerCase()));
  if (match) return match;
  // token match (e.g. "razor" matches "Disposable Razor")
  const tokens = q.split(/\s+/);
  match = products.find(p => tokens.some(t => t.length > 2 && p.name.toLowerCase().includes(t)));
  return match || null;
}

function getSuggestions(query){
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return products.filter(p => p.name.toLowerCase().includes(q)).slice(0, 6);
}

function runSearch(query){
  const product = findProduct(query);
  suggestionsEl.classList.remove("open");
  if (product){
    browseSection.style.display = "none";
    renderResult(product);
  } else {
    browseSection.style.display = "none";
    renderNoResults(query);
  }
}

searchBtn.addEventListener("click", () => runSearch(searchInput.value));
searchInput.addEventListener("keydown", e => {
  if (e.key === "Enter") runSearch(searchInput.value);
  if (e.key === "Escape") suggestionsEl.classList.remove("open");
});

searchInput.addEventListener("input", () => {
  const matches = getSuggestions(searchInput.value);
  if (matches.length === 0){
    suggestionsEl.classList.remove("open");
    suggestionsEl.innerHTML = "";
    return;
  }
  suggestionsEl.innerHTML = matches.map(p => `
    <button class="suggestion-item" data-id="${p.id}">
      <span>${p.name}</span>
      <span class="cat">${p.category}</span>
    </button>
  `).join("");
  suggestionsEl.classList.add("open");
});

suggestionsEl.addEventListener("click", e => {
  const item = e.target.closest(".suggestion-item");
  if (!item) return;
  const product = products.find(p => p.id === item.dataset.id);
  searchInput.value = product.name;
  runSearch(product.name);
});

document.addEventListener("click", e => {
  if (!e.target.closest(".search-card")) suggestionsEl.classList.remove("open");
});

document.querySelectorAll(".chip").forEach(chip => {
  chip.addEventListener("click", () => {
    searchInput.value = chip.dataset.q;
    runSearch(chip.dataset.q);
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

/* ------------------------------------------------------
   6. CATEGORY FILTERS / BROWSE GRID
   ------------------------------------------------------ */
filterRow.addEventListener("click", e => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  activeCategory = btn.dataset.cat;
  resultSection.classList.remove("visible");
  resultSection.innerHTML = "";
  browseSection.style.display = "block";
  renderBrowseGrid();
});

function renderBrowseGrid(){
  const list = activeCategory === "all"
    ? products
    : products.filter(p => p.category === activeCategory);

  browseGrid.innerHTML = list.map(p => `
    <button class="browse-card" data-id="${p.id}">
      <div class="name">${p.name}</div>
      <div class="arrow-to">↓ better alternative</div>
      <div class="alt-name">${p.bestAlt.name}</div>
      <div class="mini-rating">
        <span style="color:var(--clay)">${p.rating}/10</span>
        <span>→</span>
        <span style="color:var(--moss-dark)">${p.bestAlt.rating}/10</span>
      </div>
    </button>
  `).join("");
}

browseGrid.addEventListener("click", e => {
  const card = e.target.closest(".browse-card");
  if (!card) return;
  const product = products.find(p => p.id === card.dataset.id);
  searchInput.value = product.name;
  browseSection.style.display = "none";
  renderResult(product);
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ------------------------------------------------------
   7. RENDER RESULT (index card)
   ------------------------------------------------------ */
function circleDash(rating, radius){
  const circumference = 2 * Math.PI * radius;
  const fraction = rating / 10;
  return `${circumference * fraction} ${circumference}`;
}

function meterSvg(rating, kind){
  const r = 38;
  const dash = circleDash(rating, r);
  const fillClass = kind === "before" ? "before-fill" : "after-fill";
  return `
    <div class="eco-meter">
      <svg viewBox="0 0 92 92">
        <circle class="track" cx="46" cy="46" r="${r}"></circle>
        <circle class="fill ${fillClass}" cx="46" cy="46" r="${r}" stroke-dasharray="${dash}"></circle>
      </svg>
      <span class="meter-num">${rating}</span>
    </div>
  `;
}

function renderResult(product){
  const best = product.bestAlt;

  resultSection.innerHTML = `
    <button class="back-link" id="backLink">← Back to browse</button>

    <article class="index-card">
      <div class="card-top">
        <div>
          <div class="card-cat-label">${product.category}</div>
          <div class="before-after">
            <div class="product-block before">
              <div class="label">Normal product</div>
              <div class="pname">${product.name}</div>
            </div>
            <div class="transform-arrow">→</div>
            <div class="product-block after">
              <div class="label">Eco alternative</div>
              <div class="pname">${best.name}</div>
            </div>
          </div>
        </div>

        <div class="score-pair">
          <div class="meter-stack">
            ${meterSvg(product.rating, "before")}
            <div class="meter-cap">${product.rating}/10</div>
          </div>
          <div class="meter-stack">
            ${meterSvg(best.rating, "after")}
            <div class="meter-cap">${best.rating}/10</div>
          </div>
        </div>
      </div>

      <div class="why-not">
        <div class="why-not-head">
          <span class="stamp">Why not eco?</span>
        </div>
        <ul class="why-not-list">
          ${product.whyNot.map(reason => `<li>${reason}</li>`).join("")}
        </ul>
      </div>

      <div class="carbon-strip">
        <span class="carbon-icon">🌍</span>
        <div class="carbon-text">${product.carbonNote}</div>
      </div>

      <div class="compare-wrap">
        <div class="section-label">Side-by-side comparison</div>
        <table class="compare">
          <thead>
            <tr><th>Factor</th><th>${product.name}</th><th>${best.name}</th></tr>
          </thead>
          <tbody>
            <tr><td class="factor">Reusable</td><td class="bad">${product.comparison.reusable[0]}</td><td class="good">${product.comparison.reusable[1]}</td></tr>
            <tr><td class="factor">Plastic Waste</td><td class="bad">${product.comparison.plasticWaste[0]}</td><td class="good">${product.comparison.plasticWaste[1]}</td></tr>
            <tr><td class="factor">Lifespan</td><td class="bad">${product.comparison.lifespan[0]}</td><td class="good">${product.comparison.lifespan[1]}</td></tr>
            <tr><td class="factor">Cost</td><td class="bad">${product.comparison.cost[0]}</td><td class="good">${product.comparison.cost[1]}</td></tr>
          </tbody>
        </table>
      </div>

      <div class="breakdown">
        <div class="section-label">How the rating is calculated</div>
        <div class="breakdown-grid">
          ${renderBreakdownCols(product, best)}
        </div>
      </div>

      ${product.alternatives.length > 1 ? `
      <div class="alts-wrap">
        <div class="section-label">Other alternatives worth considering</div>
        <div class="alts-row">
          ${product.alternatives.map(a => `
            <div class="alt-pill">
              <span>${a.name}</span>
              <span class="pill-rating">${a.rating}/10</span>
            </div>
          `).join("")}
        </div>
      </div>` : ""}

      <div class="tips-wrap">
        <div class="section-label">Eco tips</div>
        <ul class="tips-list">
          ${pickTips(3).map(t => `<li>${t}</li>`).join("")}
        </ul>
      </div>
    </article>
  `;

  resultSection.classList.add("visible");
  document.getElementById("backLink").addEventListener("click", () => {
    resultSection.classList.remove("visible");
    resultSection.innerHTML = "";
    browseSection.style.display = "block";
  });

  // animate bars after paint
  requestAnimationFrame(() => {
    document.querySelectorAll(".bar-fill").forEach(bar => {
      bar.style.width = bar.dataset.target + "%";
    });
  });
}

function renderBreakdownCols(product, best){
  const before = scoreBreakdown(product.factors);
  const after = scoreBreakdown(best.factors);
  return before.map((f, i) => {
    const afterF = after[i];
    return `
      <div class="breakdown-item">
        <div class="bname">${f.label}</div>
        <div class="bar-track"><div class="bar-fill" data-target="${(afterF.earned/afterF.max)*100}"></div></div>
        <div class="bpts">
          <span style="color:var(--clay)">${product.name.split(" ")[0]}: ${f.earned}/${f.max}</span>
          <span style="color:var(--moss-dark)">Alt: ${afterF.earned}/${afterF.max}</span>
        </div>
      </div>
    `;
  }).join("");
}

function pickTips(n){
  const shuffled = [...ecoTips].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, n);
}

function renderNoResults(query){
  resultSection.innerHTML = `
    <button class="back-link" id="backLink">← Back to browse</button>
    <div class="no-results">
      <div class="big">No match for "${query}"</div>
      <p>Try one of the quick picks above, or browse by category below.</p>
    </div>
  `;
  resultSection.classList.add("visible");
  document.getElementById("backLink").addEventListener("click", () => {
    resultSection.classList.remove("visible");
    resultSection.innerHTML = "";
    browseSection.style.display = "block";
  });
}

/* ------------------------------------------------------
   8. THEME TOGGLE
   ------------------------------------------------------ */
function setTheme(theme){
  document.body.setAttribute("data-theme", theme);
  themeLabel.textContent = theme === "dark" ? "Dark" : "Light";
}

themeToggle.addEventListener("click", () => {
  const current = document.body.getAttribute("data-theme");
  setTheme(current === "dark" ? "light" : "dark");
});

/* Respect system preference on load */
if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches){
  setTheme("dark");
}

/* ------------------------------------------------------
   9. INITIAL RENDER
   ------------------------------------------------------ */
renderBrowseGrid();