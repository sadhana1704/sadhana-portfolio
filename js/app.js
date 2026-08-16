/**
 * ============================================================================
 * SADHANA SARAVANAN — PORTFOLIO APPLICATION LOGIC
 * ============================================================================
 * Handles UI rendering from data.js, theme toggling, scroll spy, project modals,
 * filter tabs, contact form validation, and toast notifications.
 */

import { PORTFOLIO_DATA } from './data.js';

document.addEventListener('DOMContentLoaded', () => {
  // Initialize all portfolio modules
  initTheme();
  renderHeroStats();
  renderAboutSection();
  renderSkillsSection();
  renderProjectsSection();
  renderExperienceSection();
  renderAchievementsSection();
  renderServicesSection();
  initNavigation();
  initProjectModal();
  initContactForm();
  initCopyEmail();
  initScrollReveals();
  initFooter();
});

/* --------------------------------------------------------------------------
   1. Theme Management (Dark / Light Mode)
   -------------------------------------------------------------------------- */
function initTheme() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  const storedTheme = localStorage.getItem('sadhana_portfolio_theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  // Set initial theme (default to dark if not explicitly light)
  const activeTheme = storedTheme ? storedTheme : (prefersDark ? 'dark' : 'dark');
  document.documentElement.setAttribute('data-theme', activeTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('sadhana_portfolio_theme', newTheme);
      showToast(`Switched to ${newTheme === 'dark' ? 'Dark' : 'Light'} theme`, 'info');
    });
  }
}

/* --------------------------------------------------------------------------
   2. Render Hero Stats
   -------------------------------------------------------------------------- */
function renderHeroStats() {
  const statsContainer = document.getElementById('hero-stats-grid');
  if (!statsContainer || !PORTFOLIO_DATA.personal.stats) return;

  const statsHtml = PORTFOLIO_DATA.personal.stats.map(stat => {
    let iconSvg = '';
    switch (stat.icon) {
      case 'graduation':
        iconSvg = '<svg width="20" height="20"><use href="#icon-graduation"></use></svg>';
        break;
      case 'code':
        iconSvg = '<svg width="20" height="20"><use href="#icon-code"></use></svg>';
        break;
      case 'trophy':
        iconSvg = '<svg width="20" height="20"><use href="#icon-award"></use></svg>';
        break;
      case 'users':
        iconSvg = '<svg width="20" height="20"><use href="#icon-users"></use></svg>';
        break;
      default:
        iconSvg = '<svg width="20" height="20"><use href="#icon-zap"></use></svg>';
    }

    return `
      <div class="stat-item">
        <div class="stat-icon-box">${iconSvg}</div>
        <div class="stat-info">
          <span class="stat-value">${stat.value}</span>
          <span class="stat-label">${stat.label}</span>
        </div>
      </div>
    `;
  }).join('');

  statsContainer.innerHTML = statsHtml;
}

/* --------------------------------------------------------------------------
   3. Render About Section
   -------------------------------------------------------------------------- */
function renderAboutSection() {
  const paragraphsContainer = document.getElementById('about-paragraphs-container');
  const pillarsContainer = document.getElementById('about-pillars-container');

  if (paragraphsContainer && PORTFOLIO_DATA.about.paragraphs) {
    paragraphsContainer.innerHTML = PORTFOLIO_DATA.about.paragraphs
      .map(p => `<p>${p}</p>`)
      .join('');
  }

  if (pillarsContainer && PORTFOLIO_DATA.about.highlights) {
    pillarsContainer.innerHTML = PORTFOLIO_DATA.about.highlights.map(item => {
      let icon = '#icon-code';
      if (item.icon === 'cpu') icon = '#icon-sparkles';
      if (item.icon === 'award') icon = '#icon-award';
      if (item.icon === 'users') icon = '#icon-users';

      return `
        <div class="pillar-card">
          <div class="pillar-icon-box">
            <svg width="18" height="18"><use href="${icon}"></use></svg>
          </div>
          <div class="pillar-content">
            <h4>${item.title}</h4>
            <p>${item.desc}</p>
          </div>
        </div>
      `;
    }).join('');
  }
}

/* --------------------------------------------------------------------------
   4. Render Skills Section & Category Filter
   -------------------------------------------------------------------------- */
function renderSkillsSection() {
  const skillsContainer = document.getElementById('skills-grid-container');
  const filterBtns = document.querySelectorAll('.filter-tab-btn');
  if (!skillsContainer || !PORTFOLIO_DATA.skills.categories) return;

  function displaySkills(filter = 'all') {
    const categories = PORTFOLIO_DATA.skills.categories.filter(cat => {
      if (filter === 'all') return true;
      return cat.id === filter;
    });

    skillsContainer.innerHTML = categories.map(cat => {
      let icon = '#icon-terminal';
      if (cat.icon === 'layout') icon = '#icon-layout';
      if (cat.icon === 'database') icon = '#icon-database';
      if (cat.icon === 'sparkles') icon = '#icon-sparkles';
      if (cat.icon === 'tool') icon = '#icon-tool';
      if (cat.icon === 'star') icon = '#icon-award';

      const itemsHtml = cat.items.map(item => `
        <div class="skill-item-row">
          <div class="skill-name-wrap">
            <span class="skill-item-dot"></span>
            <span class="skill-item-name">${item.name}</span>
          </div>
          <span class="skill-badge-tag">${item.tag || item.level}</span>
        </div>
      `).join('');

      return `
        <div class="skill-category-card" data-category="${cat.id}">
          <div class="category-card-header">
            <div class="category-icon-box">
              <svg width="20" height="20"><use href="${icon}"></use></svg>
            </div>
            <h3 class="category-title">${cat.name}</h3>
          </div>
          <div class="category-items-list">
            ${itemsHtml}
          </div>
        </div>
      `;
    }).join('');
  }

  displaySkills('all');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      displaySkills(filter);
    });
  });
}

/* --------------------------------------------------------------------------
   5. Render Projects Section & Category Filter
   -------------------------------------------------------------------------- */
function renderProjectsSection() {
  const projectsContainer = document.getElementById('projects-grid-container');
  const filterBtns = document.querySelectorAll('.project-tab-btn');
  if (!projectsContainer || !PORTFOLIO_DATA.projects) return;

  function displayProjects(filter = 'all') {
    const filteredProjects = PORTFOLIO_DATA.projects.filter(proj => {
      if (filter === 'all') return true;
      return proj.category === filter;
    });

    projectsContainer.innerHTML = filteredProjects.map(proj => {
      const techTags = proj.technologies.slice(0, 5).map(t => `<span class="tech-tag">${t}</span>`).join('');
      let artIcon = '#icon-code';
      if (proj.category === 'ai') artIcon = '#icon-sparkles';

      return `
        <article class="project-card" data-id="${proj.id}">
          <div class="project-card-header-art" style="background: ${proj.imageTheme};">
            <span class="project-card-badge">${proj.badge}</span>
            <div class="project-art-icon">
              <svg width="28" height="28"><use href="${artIcon}"></use></svg>
            </div>
          </div>
          <div class="project-card-body">
            <h3 class="project-title">${proj.title}</h3>
            <p class="project-tagline">${proj.tagline}</p>
            <p class="project-description">${proj.description}</p>
            
            <div class="project-tech-stack">
              ${techTags}
            </div>

            <div class="project-card-actions">
              <button class="btn btn-secondary btn-sm btn-details" data-project-id="${proj.id}">
                <span>View Details</span>
                <svg width="14" height="14"><use href="#icon-arrow-right"></use></svg>
              </button>
              <a href="${proj.github}" target="_blank" rel="noopener noreferrer" class="project-link-icon-btn" title="View Source Code on GitHub" aria-label="GitHub Source">
                <svg width="16" height="16"><use href="#icon-github"></use></svg>
              </a>
            </div>
          </div>
        </article>
      `;
    }).join('');

    // Attach listeners to newly generated details buttons
    const detailButtons = projectsContainer.querySelectorAll('.btn-details');
    detailButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = btn.getAttribute('data-project-id');
        openProjectModal(id);
      });
    });
  }

  displayProjects('all');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      displayProjects(filter);
    });
  });
}

/* --------------------------------------------------------------------------
   6. Render Experience Timeline
   -------------------------------------------------------------------------- */
function renderExperienceSection() {
  const expContainer = document.getElementById('experience-container');
  if (!expContainer || !PORTFOLIO_DATA.experience) return;

  expContainer.innerHTML = PORTFOLIO_DATA.experience.map(exp => {
    const highlightsHtml = exp.highlights.map(h => `
      <li>
        <svg width="16" height="16"><use href="#icon-check"></use></svg>
        <span>${h}</span>
      </li>
    `).join('');

    const techTags = exp.technologies.map(t => `<span class="tech-tag">${t}</span>`).join('');

    return `
      <div class="timeline-item">
        <div class="timeline-marker"></div>
        <div class="experience-card">
          <div class="exp-header">
            <div>
              <h3 class="exp-role">${exp.role}</h3>
              <div class="exp-company">${exp.company} &bull; ${exp.location}</div>
            </div>
            <div class="exp-badge-group">
              <span class="exp-duration-badge">${exp.duration}</span>
            </div>
          </div>

          <p class="exp-desc">${exp.description}</p>

          <h4 class="exp-highlights-title">Key Contributions & Learning:</h4>
          <ul class="exp-highlights-list">
            ${highlightsHtml}
          </ul>

          <div class="exp-tech-strip">
            <span class="exp-tech-label">Stack Used:</span>
            ${techTags}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

/* --------------------------------------------------------------------------
   7. Render Achievements & Extracurriculars
   -------------------------------------------------------------------------- */
function renderAchievementsSection() {
  const hackathonsContainer = document.getElementById('hackathons-container');
  const leadershipContainer = document.getElementById('leadership-container');

  if (hackathonsContainer && PORTFOLIO_DATA.achievements.hackathons) {
    hackathonsContainer.innerHTML = PORTFOLIO_DATA.achievements.hackathons.map(h => `
      <div class="achievement-card">
        <div class="ach-header">
          <h4 class="ach-title">${h.title}</h4>
          <span class="ach-tag">${h.tag}</span>
        </div>
        <div class="ach-category">${h.category}</div>
        <p class="ach-desc">${h.description}</p>
      </div>
    `).join('');
  }

  if (leadershipContainer && PORTFOLIO_DATA.achievements.leadership) {
    leadershipContainer.innerHTML = PORTFOLIO_DATA.achievements.leadership.map(l => `
      <div class="achievement-card">
        <div class="ach-header">
          <h4 class="ach-title">${l.title}</h4>
          <span class="ach-tag">Leadership</span>
        </div>
        <div class="ach-category">${l.organization}</div>
        <p class="ach-desc">${l.description}</p>
      </div>
    `).join('');
  }
}

/* --------------------------------------------------------------------------
   8. Render Services / Freelancing Section
   -------------------------------------------------------------------------- */
function renderServicesSection() {
  const servicesContainer = document.getElementById('services-grid-container');
  if (!servicesContainer || !PORTFOLIO_DATA.services) return;

  servicesContainer.innerHTML = PORTFOLIO_DATA.services.map(svc => {
    let icon = '#icon-globe';
    if (svc.icon === 'server') icon = '#icon-server';
    if (svc.icon === 'layout') icon = '#icon-layout';
    if (svc.icon === 'pen-tool') icon = '#icon-tool';
    if (svc.icon === 'cpu') icon = '#icon-sparkles';
    if (svc.icon === 'layers') icon = '#icon-database';

    const deliverablesHtml = svc.deliverables.map(d => `
      <li>
        <svg width="14" height="14"><use href="#icon-check"></use></svg>
        <span>${d}</span>
      </li>
    `).join('');

    return `
      <div class="service-card">
        <div class="service-icon-box">
          <svg width="24" height="24"><use href="${icon}"></use></svg>
        </div>
        <h3 class="service-title">${svc.title}</h3>
        <p class="service-desc">${svc.description}</p>
        <ul class="service-deliverables">
          ${deliverablesHtml}
        </ul>
        <a href="#contact" class="btn btn-secondary btn-sm service-cta-btn" data-service="${svc.title}">
          <span>Inquire for this</span>
          <svg width="14" height="14"><use href="#icon-arrow-right"></use></svg>
        </a>
      </div>
    `;
  }).join('');

  // Auto-fill contact form dropdown when clicking "Inquire for this"
  const serviceCtas = servicesContainer.querySelectorAll('.service-cta-btn');
  serviceCtas.forEach(btn => {
    btn.addEventListener('click', () => {
      const serviceName = btn.getAttribute('data-service');
      const selectElem = document.getElementById('service-interest');
      if (selectElem && serviceName) {
        // Try to match or set the closest option
        for (let i = 0; i < selectElem.options.length; i++) {
          if (selectElem.options[i].text.toLowerCase().includes(serviceName.toLowerCase().slice(0, 10))) {
            selectElem.selectedIndex = i;
            break;
          }
        }
      }
    });
  });
}

/* --------------------------------------------------------------------------
   9. Navigation, Sticky Header & ScrollSpy
   -------------------------------------------------------------------------- */
function initNavigation() {
  const header = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');
  const desktopNavLinks = document.querySelectorAll('.desktop-nav .nav-link');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileCloseBtn = document.getElementById('mobile-close-btn');
  const mobileBackdrop = document.getElementById('mobile-backdrop');

  // Sticky navbar shadow on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // ScrollSpy active link updater
    let currentSectionId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    if (currentSectionId) {
      desktopNavLinks.forEach(link => {
        if (link.getAttribute('href') === `#${currentSectionId}`) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });

      mobileNavLinks.forEach(link => {
        if (link.getAttribute('href') === `#${currentSectionId}`) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
    }
  });

  // Mobile Drawer toggles
  function toggleMobileMenu(open) {
    if (open) {
      mobileDrawer.classList.add('open');
      mobileBackdrop.classList.add('open');
      mobileDrawer.setAttribute('aria-hidden', 'false');
      mobileBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    } else {
      mobileDrawer.classList.remove('open');
      mobileBackdrop.classList.remove('open');
      mobileDrawer.setAttribute('aria-hidden', 'true');
      mobileBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  }

  if (mobileBtn) {
    mobileBtn.addEventListener('click', () => toggleMobileMenu(true));
  }
  if (mobileCloseBtn) {
    mobileCloseBtn.addEventListener('click', () => toggleMobileMenu(false));
  }
  if (mobileBackdrop) {
    mobileBackdrop.addEventListener('click', () => toggleMobileMenu(false));
  }

  // Auto-close mobile drawer when any link is clicked
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => toggleMobileMenu(false));
  });
  const mobileCta = document.querySelector('.mobile-contact-cta');
  if (mobileCta) {
    mobileCta.addEventListener('click', () => toggleMobileMenu(false));
  }
}

/* --------------------------------------------------------------------------
   10. Interactive Project Details Modal
   -------------------------------------------------------------------------- */
function initProjectModal() {
  const modal = document.getElementById('project-modal');
  const closeBtn = document.getElementById('modal-close-btn');

  if (!modal || !closeBtn) return;

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });
}

function openProjectModal(projectId) {
  const modal = document.getElementById('project-modal');
  const badgeElem = document.getElementById('modal-project-badge');
  const titleElem = document.getElementById('modal-project-title');
  const bodyElem = document.getElementById('modal-project-body');
  const footerElem = document.getElementById('modal-project-footer');

  const project = PORTFOLIO_DATA.projects.find(p => p.id === projectId);
  if (!project || !modal) return;

  badgeElem.textContent = project.badge;
  titleElem.textContent = project.title;

  const techBadges = project.technologies.map(t => `<span class="tech-tag">${t}</span>`).join(' ');
  const featuresList = project.features.map(f => `
    <li>
      <svg width="16" height="16"><use href="#icon-check"></use></svg>
      <span>${f}</span>
    </li>
  `).join('');

  bodyElem.innerHTML = `
    <p class="modal-lead" style="color: var(--text-primary); font-weight: 500; margin-bottom: 1.25rem;">
      ${project.description}
    </p>

    <h4>Key Architectural Highlights & Capabilities</h4>
    <ul class="modal-features-list">
      ${featuresList}
    </ul>

    <h4>Technology Stack</h4>
    <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 0.5rem;">
      ${techBadges}
    </div>
  `;

  footerElem.innerHTML = `
    <button class="btn btn-secondary btn-sm" onclick="document.getElementById('project-modal').classList.remove('open'); document.body.style.overflow='';">Close</button>
    <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
      <svg width="16" height="16"><use href="#icon-github"></use></svg>
      <span>View GitHub Code</span>
    </a>
  `;

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

/* --------------------------------------------------------------------------
   11. Contact Form & Client Validation
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('portfolio-contact-form');
  const submitBtn = document.getElementById('contact-submit-btn');
  if (!form || !submitBtn) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('sender-name');
    const emailInput = document.getElementById('sender-email');
    const messageInput = document.getElementById('sender-message');
    const interestSelect = document.getElementById('service-interest');

    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const messageError = document.getElementById('message-error');

    let isValid = true;

    // Reset error states
    [nameInput, emailInput, messageInput].forEach(inp => inp.classList.remove('invalid'));
    [nameError, emailError, messageError].forEach(err => err.classList.remove('visible'));

    // Validate Name
    if (!nameInput.value.trim()) {
      nameInput.classList.add('invalid');
      nameError.classList.add('visible');
      isValid = false;
    }

    // Validate Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
      emailInput.classList.add('invalid');
      emailError.classList.add('visible');
      isValid = false;
    }

    // Validate Message (at least 10 chars)
    if (!messageInput.value.trim() || messageInput.value.trim().length < 10) {
      messageInput.classList.add('invalid');
      messageError.classList.add('visible');
      isValid = false;
    }

    if (!isValid) return;

    // Simulate sending submission
    const btnText = submitBtn.querySelector('.btn-text');
    const btnIcon = submitBtn.querySelector('.btn-icon');
    const btnSpinner = submitBtn.querySelector('.btn-spinner');

    btnText.textContent = 'Sending Message...';
    submitBtn.disabled = true;

    setTimeout(() => {
      // Success feedback
      form.reset();
      btnText.textContent = 'Send Message';
      submitBtn.disabled = false;

      showToast(`Thank you, ${nameInput.value.trim() || 'friend'}! Your message has been prepared. Sadhana will connect with you shortly.`, 'success');
    }, 900);
  });
}

/* --------------------------------------------------------------------------
   12. 1-Click Copy Email
   -------------------------------------------------------------------------- */
function initCopyEmail() {
  const emailButtons = [
    document.getElementById('hero-copy-email-btn'),
    document.getElementById('contact-copy-btn')
  ];

  const emailToCopy = PORTFOLIO_DATA.personal.email;

  emailButtons.forEach(btn => {
    if (!btn) return;
    btn.addEventListener('click', () => {
      navigator.clipboard.writeText(emailToCopy).then(() => {
        showToast(`Email copied: ${emailToCopy}`, 'success');
      }).catch(() => {
        // Fallback for older browsers
        const temp = document.createElement('input');
        temp.value = emailToCopy;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
        showToast(`Email copied: ${emailToCopy}`, 'success');
      });
    });
  });
}

/* --------------------------------------------------------------------------
   13. Toast Notification Utility
   -------------------------------------------------------------------------- */
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;

  const iconName = type === 'success' ? '#icon-check' : '#icon-zap';
  toast.innerHTML = `
    <svg width="18" height="18" style="color: ${type === 'success' ? 'var(--accent-emerald)' : 'var(--accent-primary)'}; flex-shrink: 0;">
      <use href="${iconName}"></use>
    </svg>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.transition = 'opacity 0.3s, transform 0.3s';
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    setTimeout(() => {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 300);
  }, 3500);
}

/* --------------------------------------------------------------------------
   14. Scroll Reveal Animations
   -------------------------------------------------------------------------- */
function initScrollReveals() {
  const revealElements = document.querySelectorAll('.reveal');
  if (!revealElements.length) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        obs.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}

/* --------------------------------------------------------------------------
   15. Footer & Back-to-Top Button
   -------------------------------------------------------------------------- */
function initFooter() {
  const yearElem = document.getElementById('current-year');
  if (yearElem) {
    yearElem.textContent = new Date().getFullYear();
  }

  const backToTopBtn = document.getElementById('back-to-top-btn');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
}
