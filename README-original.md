# BeRimot — corrected index.html

Replace your existing `index.html` with the code below. Your `css/`, `js/`, and `assets/` folders stay unchanged.

Changes:
- Rotating globe background removed
- Satellite and rocket removed
- Hero laptop enlarged (130% desktop, 110% tablet, 100% mobile) — see the `<style>` block in `<head>`

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="theme-color" content="#050b17" />
  <link rel="icon" type="image/svg+xml" href="assets/berimot-logo.svg" />
  <meta name="description" content="Meet BerimOt — designed to support remote work in challenging places." />
  <title>berimOt — Remote work, connected</title>
  <link rel="stylesheet" href="css/style.css" />
  <link rel="stylesheet" href="css/animations.css" />
  <style>
    /* Hero laptop size boost. zoom is used instead of transform so it doesn't clash with transform-based animations in animations.css. */
    .visual-stage .laptop { zoom: 1.3; }
    @media (max-width: 900px) { .visual-stage .laptop { zoom: 1.1; } }
    @media (max-width: 560px) { .visual-stage .laptop { zoom: 1; } }
  </style>
</head>
<body>
  <header class="site-header">
    <!-- Brand lockup: standalone O/Wi-Fi software mark beside the full berimOt name. -->
    <a class="brand-lockup" href="#home" aria-label="berimOt home">
      <span class="brand-mark" aria-hidden="true">
        <svg class="wifi-glyph" viewBox="0 0 32 28">
          <path d="M3 9.5C10.4 3.1 21.6 3.1 29 9.5"></path>
          <path d="M7.5 15C12.4 10.8 19.6 10.8 24.5 15"></path>
          <path d="M12 20.2C14.4 18.2 17.6 18.2 20 20.2"></path>
          <circle cx="16" cy="24" r="1.8"></circle>
        </svg>
      </span>
      <span class="brand-name">berim<span class="brand-o">O</span>t</span>
    </a>

    <button class="menu-toggle" id="menuToggle" aria-expanded="false" aria-controls="headerActions">Menu</button>
    <div class="header-actions" id="headerActions">
      <nav class="nav" aria-label="Main navigation">
        <a href="#about">About Us</a>
        <a href="#services">Services</a>
        <a href="#testimonials">Testimonials</a>
        <a href="#downloads">Downloads</a>
      </nav>
      <a class="button button-outline" href="#services">Explore Services <span aria-hidden="true">↗</span></a>
      <a class="button button-primary header-download" href="#downloads">Experience berimOt <span aria-hidden="true">↓</span></a>
    </div>
  </header>

  <main>
    <section class="hero" id="home">
      <div class="hero-copy">
        <div class="eyebrow">Remote work. No limits.</div>
        <h1>Stay connected.<br />Work <span class="accent">beyond limits.</span></h1>
        <p>Meet berimOt — software designed to support people working in isolated, challenging and remote environments. Discover a new approach to staying connected to your work, wherever the job takes you.</p>
        <div class="hero-buttons">
          <a class="button button-primary" href="#downloads">Experience berimOt <span aria-hidden="true">↓</span></a>
          <a class="button button-outline" href="#services">Explore Services <span aria-hidden="true">→</span></a>
        </div>
        <div class="micro-note">A visual introduction to the berimOt experience.</div>
      </div>

      <div class="visual-stage" aria-label="Animated berimOt connectivity illustration">

        <div class="laptop" id="heroLaptop">
          <div class="laptop-screen">
            <div class="screen-content">
              <div class="screen-logo">
                <span class="brand-mark" aria-hidden="true">
                  <svg class="wifi-glyph" viewBox="0 0 32 28">
                    <path d="M3 9.5C10.4 3.1 21.6 3.1 29 9.5"></path><path d="M7.5 15C12.4 10.8 19.6 10.8 24.5 15"></path><path d="M12 20.2C14.4 18.2 17.6 18.2 20 20.2"></path><circle cx="16" cy="24" r="1.8"></circle>
                  </svg>
                </span>
                <span class="screen-word">berimOt</span>
              </div>
              <p class="screen-title" id="laptopWelcome">Your work, beyond boundaries.</p>
              <p class="screen-subtitle" id="laptopSub">A connected workspace concept</p>
              <div class="client-chips"><span>Remote teams</span><span>Field work</span><span>Secure workspace</span></div>
            </div>
          </div>
          <div class="laptop-base"></div>
        </div>
        <div class="connection-status" id="connectionStatus"><span class="status-dot"></span><span id="statusText">Preparing connection</span></div>
      </div>
    </section>

    <section class="benefits" id="services">
      <div class="benefit-grid">
        <article class="benefit">
          <div class="feature-icon" aria-hidden="true"><svg viewBox="0 0 48 48"><path d="M14 34H10a7 7 0 0 1-1-13.9A13 13 0 0 1 34 17a9 9 0 0 1 4 17h-4"/><path d="M24 24v18m-7-7 7 7 7-7"/></svg></div>
          <h3>Autonomous Operation</h3>
          <p>Discover a workspace designed to operate independently within its intended environment.</p>
        </article>
        <article class="benefit">
          <div class="feature-icon" aria-hidden="true"><svg viewBox="0 0 48 48"><path d="M5 17a29 29 0 0 1 38 0M11 24a20 20 0 0 1 26 0M18 31a9 9 0 0 1 12 0"/><circle cx="24" cy="38" r="2" fill="currentColor" stroke="none"/></svg></div>
          <h3>Stay Connected</h3>
          <p>Explore a connectivity-focused approach to work in remote and hard-to-reach places.</p>
        </article>
        <article class="benefit">
          <div class="feature-icon" aria-hidden="true"><svg viewBox="0 0 48 48"><path d="M24 4 40 10v12c0 10-7 17-16 22C15 39 8 32 8 22V10z"/><path d="m17 24 5 5 10-11"/></svg></div>
          <h3>Built for Real Challenges</h3>
          <p>Created with the realities of isolated, demanding and difficult working locations in mind.</p>
        </article>
        <article class="benefit">
          <div class="feature-icon" aria-hidden="true"><svg viewBox="0 0 48 48"><circle cx="24" cy="25" r="18"/><path d="M24 13v13l9 5"/><path d="M17 4h14"/></svg></div>
          <h3>Work Without Limits</h3>
          <p>Keep your focus on the task at hand while learning how berimOt fits into remote work.</p>
        </article>
      </div>
    </section>

    <section class="gap-section" id="about">
      <div class="landscape-bg" id="landscapeBg" aria-hidden="true"></div>
      <div class="gap-content">
        <div class="eyebrow">The gap we aim to bridge</div>
        <h2>From isolation to <span>opportunity.</span></h2>
        <p>Remote work should not mean feeling cut off. berimOt is designed around the needs of people working far from conventional offices, helping bring the idea of a connected workspace to challenging locations.</p>
        <div class="location-tags">
          <span>◎ Remote areas</span><span>△ Challenging zones</span><span>⌖ Isolated locations</span>
        </div>
      </div>
    </section>

    <section class="benefits" id="testimonials">
      <div class="gap-content" style="padding-top:42px;padding-bottom:42px;">
        <div class="eyebrow">Designed for people in the field</div>
        <h2 style="font-size:clamp(1.8rem,3vw,2.5rem);">A clearer view of <span style="color:var(--cyan)">remote work.</span></h2>
        <p>As berimOt's client stories become available, this section can feature verified testimonials from people and teams who use the software.</p>
      </div>
    </section>

    <section class="gap-content" id="downloads">
      <div class="eyebrow">Get berimOt</div>
      <h2 style="font-size:clamp(2rem,3.5vw,3rem);">Ready to explore <span style="color:var(--cyan)">berimOt?</span></h2>
      <p>Download the software from its official source. Replace the placeholder URL in this file with the verified download link before publishing.</p>
      <a class="button button-primary" id="downloadButton" href="#" aria-label="Download berimOt software">Download berimOt <span aria-hidden="true">↓</span></a>
      <p class="micro-note">The download button is intentionally a placeholder until the official software URL is supplied.</p>
    </section>
  </main>

  <footer class="site-footer">© <span id="year"></span> berimOt. Website concept and visual demonstration.</footer>


  <script src="js/app.js" defer></script>
</body>
</html>

```
