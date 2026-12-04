const assetPath = 'assets/images/projects%20folder';
const homepageBanner = `${assetPath}/synthel-homepage-banner.jpg`;
const idShowcase = `${assetPath}/synthel-lanyard-and-id-cards.png`;
const logo = `${assetPath}/synthel_logo_gold_v2.jpg`;

export const synthelProject = {
  id: 'synthel',
  slug: 'synthel-technologies',
  title: 'Synthel Technologies',
  type: 'Company Website',
  date: 'Nov 2026 – Dec 2026',
  shortDescription: 'I designed, developed, and launched a company website for a digital product studio, including cookie preferences and a Google Sheets contact-form integration.',
  technologies: ['HTML', 'CSS', 'JavaScript', 'Google Sheets', 'Cloudflare'],
  liveUrl: 'https://syntheltechnologies.com/'
};

export const renderSynthelCaseStudy = (container) => {
  if (!document.getElementById('synthel-case-styles')) {
    const stylesheet = document.createElement('link');
    stylesheet.id = 'synthel-case-styles';
    stylesheet.rel = 'stylesheet';
    stylesheet.href = 'assets/css/synthel-case-study.css';
    document.head.appendChild(stylesheet);
  }

  container.innerHTML = `
    <article class="synthel-case" aria-labelledby="synthel-title">
      <nav class="synthel-breadcrumb" aria-label="Breadcrumb">
        <a href="projects.html">Projects</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">${synthelProject.title}</span>
      </nav>

      <header class="synthel-hero">
        <div>
          <p class="synthel-kicker">Website design &amp; development</p>
          <h1 id="synthel-title">${synthelProject.title}</h1>
          <p class="synthel-intro">I designed, built, and launched a company website for a digital product studio offering web, mobile, and custom software services.</p>
          <a class="btn btn-primary synthel-live" href="${synthelProject.liveUrl}" target="_blank" rel="noopener noreferrer">Visit live website</a>
        </div>
        <figure class="synthel-cover">
          <img src="${logo}" alt="Synthel Technologies logo in blue and gold" width="1080" height="1080" decoding="async">
        </figure>
      </header>

      <dl class="synthel-facts">
        <div><dt>My role</dt><dd>Website design, development &amp; launch</dd></div>
        <div><dt>Built with</dt><dd>HTML · CSS · JavaScript</dd></div>
        <div><dt>Hosting</dt><dd>Cloudflare</dd></div>
      </dl>

      <section class="synthel-section" aria-labelledby="synthel-design">
        <div class="synthel-section-heading">
          <h2 id="synthel-design">Website design</h2>
          <p>I defined the website’s color and typography system and designed the homepage banner around the illustrated skyline, headline, and services call to action.</p>
        </div>
        <figure class="synthel-banner">
          <figcaption>syntheltechnologies.com</figcaption>
          <a href="${homepageBanner}" target="_blank" rel="noopener" aria-label="Open the Synthel homepage banner screenshot at full size (opens in a new tab)">
            <img src="${homepageBanner}" alt="Synthel’s homepage with the headline Big ideas. Beautifully built., an illustrated skyline, and an Explore services button" width="1900" height="869" loading="lazy" decoding="async">
          </a>
        </figure>
      </section>

      <section class="synthel-section" aria-labelledby="synthel-brand">
        <div class="synthel-section-heading">
          <h2 id="synthel-brand">Brand in use</h2>
          <p>Supplied brand assets show how Synthel’s visual identity carries across the website and printed materials.</p>
        </div>
        <div class="synthel-gallery">
          <figure>
            <a class="synthel-brand-image synthel-id-display" href="${idShowcase}" target="_blank" rel="noopener" aria-label="Open the lanyard and ID card showcase at full size (opens in a new tab)">
              <img src="${idShowcase}" alt="Synthel lanyard fabric and logo close-ups beside the front and back of the ID card" width="1920" height="1080" loading="lazy" decoding="async">
            </a>
            <figcaption>ID card &amp; lanyard</figcaption>
          </figure>
          <figure>
            <div class="synthel-brand-image">
              <img src="${assetPath}/letterhead6.png" alt="Original Synthel letterhead with its branded header and footer" width="2480" height="3508" loading="lazy" decoding="async">
            </div>
            <figcaption>Letterhead</figcaption>
          </figure>
        </div>
      </section>

      <section class="synthel-section" aria-labelledby="synthel-build">
        <div class="synthel-section-heading">
          <h2 id="synthel-build">Development &amp; launch</h2>
          <p>I built the site with HTML, CSS, and JavaScript, implemented the contact form and cookie preferences, and deployed the site to Cloudflare.</p>
        </div>
        <div class="synthel-workflows">
          <div><h3>Contact form</h3><p>Website inquiries are recorded in Google Sheets.</p></div>
          <div><h3>Cookie preferences</h3><p>Visitors can accept all cookies, reject optional cookies, or customize their preferences.</p></div>
        </div>
      </section>

      <footer class="synthel-footer">
        <a href="projects.html">Back to Projects</a>
        <a href="${synthelProject.liveUrl}" target="_blank" rel="noopener noreferrer">Visit live website</a>
      </footer>
    </article>
  `;
};
