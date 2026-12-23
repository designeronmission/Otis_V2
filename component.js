const headerHTML = `
<style>
  /* desktop: menu sits in the exact centre of the bar */
  @media (min-width: 992px) {
    #mainNav > .container { position: relative; }
    #mainNav .navbar-collapse { position: static; justify-content: flex-end; }
    #mainNav .navbar-nav { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); white-space: nowrap; }
  }
  @media (min-width: 992px) and (max-width: 1199.98px) {
    #mainNav .navbar-brand img { height: 48px; width: auto; }
    #mainNav .nav-link { padding-left: .4rem; padding-right: .4rem; font-size: .88rem; }
  }
</style>
<nav class="navbar navbar-expand-lg fixed-top site-nav" id="mainNav" data-bs-theme="dark" aria-label="Main">
  <div class="container">
    <a class="navbar-brand me-lg-4" href="#home" aria-label="Otis, has you covered. Home"><img src="assets/logo.webp" alt="Otis, has you covered." width="520" height="340"></a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navPanel" aria-controls="navPanel" aria-expanded="false" aria-label="Toggle menu"><span class="navbar-toggler-icon"></span></button>
    <div class="collapse navbar-collapse" id="navPanel">
      <ul class="navbar-nav gap-lg-1">
        <li class="nav-item"><a class="nav-link" href="./index.html#how">How it works</a></li>
        <li class="nav-item"><a class="nav-link" href="./index.html#features">Features</a></li>
        <li class="nav-item"><a class="nav-link" href="./index.html#pricing">Pricing</a></li>
        <li class="nav-item"><a class="nav-link" href="./index.html#about">Our Story</a></li>
        <li class="nav-item"><a class="nav-link" href="./index.html#faq">FAQ</a></li>
        <li class="nav-item"><a class="nav-link" href="./contact.html">Contact Us</a></li>
      </ul>
      <a class="btn btn-primary mt-2 mt-lg-0 ms-lg-3" href="index.html#get">Get Otis</a>
    </div>
  </div>
</nav>
`;


const footerHTML = `
        <!-- Footer Bottom -->
<footer class="site-footer" data-bs-theme="dark">
  <div class="container">
    <div class="row g-5">
      <div class="col-lg-4">
        <img src="assets/logo.webp" width="520" height="340" alt="Otis, has you covered." style="height:84px;width:auto" class="mb-3">
        <p class="mb-0" style="max-width:26rem">Earned wage access and everyday financial wellness.</p>
      </div>
      <div class="col-6 col-lg-2 offset-lg-1">
        <h2>Company</h2>
        <ul class="list-unstyled mb-0"><li><a href="./index.html#about">Our Story</a></li><li><a href="./index.html#features">Features</a></li><li><a href="./index.html#how">How it works</a></li><li><a href="./index.html#pricing">Pricing</a></li><li><a href="./index.html#faq">FAQs</a></li></ul>
      </div>
      <div class="col-6 col-lg-3">
        <h2>Contact us</h2>
        <ul class="list-unstyled mb-0"><li><a href="mailto:info@myotisapp.com">info@myotisapp.com</a></li> <li class="small">5900 Balcones Drive Ste 100 Austin TX 78731 USA</li> <li class="small">Monday to Friday<br>9:00 AM to 6:00 PM CT </li></ul>
      </div>
      <div class="col-12 col-lg-2"> 
        <h2>Legal and compliance</h2>
        <ul class="list-unstyled mb-0"><li><a href="termsofuse.html">Terms of Use</a></li><li><a href="privacypolicy.html">Privacy Policy</a></li><li><a href="opt_out_form.html">Opt Out Request</a></li><li><a href="california_privacy_policy.html">California Privacy Policy</a></li><li><a href="cancellation_policy.html">Cancellation Policy</a></li><li><a href="cookie_policy.html">Cookie Policy</a></li></ul>
      </div>
    </div>
    <div class="ft-disclosure mt-5 pt-4" style="border-top:1px solid rgba(150,185,255,.14)">
      <p>Otis Financial Technologies LLC offers earned wage access, financial wellness tools, and Marketplace services.</p>
      <p>Financial insights and budgeting tools are based on available account data and are intended for informational purposes only, not as financial, investment, tax, or legal advice.</p>
      <p>Earned wage advances are subject to eligibility, income verification, available limits, and geographic availability. Approval and funding are not guaranteed. Applicable fees and repayment terms are disclosed before confirmation.</p>
      <p>Third-party products and services are subject to their respective terms, eligibility requirements, and fees. Otis Financial Technologies LLC may receive compensation from certain Marketplace offerings.</p>
    </div>
    <div class="ft-bar d-flex flex-column flex-md-row justify-content-between gap-2">
      <span class="text-center">&#169; <span id="yr">2026</span> Otis Financial Technologies, LLC.</span>
    </div>
  </div>
</footer>
`;

document.addEventListener("DOMContentLoaded", function () {
  // 1. Inject Header and Footer
  const header = document.getElementById('header-placeholder');
  const footer = document.getElementById('footer-placeholder');

  if (header) {
    header.innerHTML = headerHTML;
  }

  if (footer) {
    footer.innerHTML = footerHTML;
  }

  // Initialize theme after header injection
  if (typeof window.initThemeToggle === "function") {
    window.initThemeToggle();
  }

  // 2. Re-initialize the Active Nav Logic
  initActiveNav();
});

// Function to highlight the active nav link
function initActiveNav() {
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  if (navLinks.length === 0) return;

  // ---- NEW: Handle standalone pages (e.g., contact.html) ----
  // Get the current page filename from the URL
  const currentPath = window.location.pathname.split("/").pop() || "index.html";

  // If we're on contact.html, mark the "Contact Us" nav link active
  // and skip the scroll-based observer entirely.
  if (currentPath === "contact.html") {
    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href").includes("contact.html")) {
        link.classList.add("active");
      }
    });
    return; // No scroll-based highlighting needed on a single-page view
  }

  // ---- Existing scroll-based logic for index.html ----
  const sections = document.querySelectorAll("section[id], header[id]");

  if (sections.length === 0) return;

  const navObserverOptions = {
    root: null,
    rootMargin: "-20% 0px -60% 0px",
    threshold: 0
  };

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");

        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href").includes(`#${id}`)) {
            link.classList.add("active");
          }
        });
      }
    });
  }, navObserverOptions);

  sections.forEach((section) => {
    navObserver.observe(section);
  });

  // Set Home as active if at the very top
  window.addEventListener('scroll', () => {
    if (window.scrollY < 100) {
      navLinks.forEach(link => link.classList.remove('active'));
      const firstLink = document.querySelector('.navbar-nav .nav-link[href*="#home"]');
      if (firstLink) firstLink.classList.add('active');
    }
  });
}