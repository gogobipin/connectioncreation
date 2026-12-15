/* =========================================================
   CONNECTION CREATION TECH — SITE SCRIPT

   Sections:
     1. Content (services, projects, industries)
     2. Build the cards on the page
     3. Project pop-up
     4. Contact form (demo only — nothing is sent yet)
     5. Page switching from the top menu
========================================================= */


/* ---------------------------------------------------------
   1. CONTENT
   Edit these lists to change the cards on the site.
--------------------------------------------------------- */

const services = [
  {
    icon: '⌘',
    title: 'Web Development',
    text: 'From landing pages to complex web applications, we build fast, responsive websites tailored to your business and technical requirements.'
  },
  {
    icon: '◇',
    title: 'UI/UX Design',
    text: 'Clean, intuitive interfaces, wireframes and mockups help you visualize the experience before development begins.'
  },
  {
    icon: '▦',
    title: 'Software Development',
    text: 'Custom tools and scalable applications designed to simplify operations and improve your workflow.'
  },
  {
    icon: '✦',
    title: 'AI Training & Integration',
    text: 'Explore AI training, intelligent features and automated workflows, alongside AI-assisted development where appropriate.'
  },
  {
    icon: '↗',
    title: 'SEO & Digital Marketing',
    text: 'Improve search visibility and grow your online presence through targeted SEO and digital marketing strategies.'
  },
  {
    icon: '◉',
    title: 'Support & Maintenance',
    text: 'Ongoing website and software care, security patches, plugin updates, hosting, troubleshooting and monthly support plans—even for existing systems.'
  },
  {
    icon: '▣',
    title: 'E-commerce',
    text: 'Build a seamless online shopping experience.'
  },
  {
    icon: '◎',
    title: 'Technology Consulting',
    text: 'Identify the right technology for your business goals.'
  }
];

const projects = [
  {
    style: 'hotel',
    name: 'Himalayan Retreat',
    type: 'Hotel booking website',
    text: 'Room listings, availability calendar, booking flow and admin dashboard.'
  },
  {
    style: 'kpi',
    name: 'Pulse Business',
    type: 'KPI dashboard',
    text: 'Revenue tracking, goals, analytics and sample reporting.'
  },
  {
    style: 'shop',
    name: 'Evergreen Store',
    type: 'E-commerce platform',
    text: 'Product catalogue, cart, checkout concept and inventory tools.'
  },
  {
    style: 'restaurant',
    name: 'Table & Taste',
    type: 'Restaurant solution',
    text: 'Digital menu, QR ordering concept and table reservations.'
  },
  {
    style: 'hr',
    name: 'PeopleFlow',
    type: 'Employee management',
    text: 'Attendance, leave requests and employee records.'
  },
  {
    style: 'ai',
    name: 'AssistIQ',
    type: 'AI support assistant',
    text: 'Knowledge-based customer support and automated responses.'
  }
];

const industries = [
  { title: 'Hospitality & tourism', text: 'Direct bookings, travel websites and guest experiences.' },
  { title: 'Restaurants & cafés',   text: 'Digital menus, ordering and reservations.' },
  { title: 'Retail & e-commerce',   text: 'Online stores and inventory tools.' },
  { title: 'NGOs & nonprofits',     text: 'Donation and reporting platforms.' },
  { title: 'Education',             text: 'Learning platforms and student management.' },
  { title: 'Professional services', text: 'Client portals, scheduling and business automation.' }
];


/* ---------------------------------------------------------
   2. BUILD THE CARDS
--------------------------------------------------------- */

document.getElementById('serviceGrid').innerHTML = services.map(service => `
  <article class="card">
    <span class="icon">${service.icon}</span>
    <h3>${service.title}</h3>
    <p>${service.text}</p>
    <a class="textlink" href="#contact">Discuss your needs ↗</a>
  </article>
`).join('');

document.getElementById('industryGrid').innerHTML = industries.map(industry => `
  <article class="card">
    <h3>${industry.title}</h3>
    <p>${industry.text}</p>
  </article>
`).join('');

document.getElementById('projectGrid').innerHTML = projects.map((project, index) => `
  <article class="card">
    <div class="preview ${project.style}">
      <div class="mini">
        <strong>${project.name}</strong>
        <div class="banner">${project.type}</div>
        <div class="row"><i></i><i></i><i></i></div>
      </div>
    </div>
    <div class="project-body">
      <div class="tag">Proposed in-house concept</div>
      <h3>${project.type}</h3>
      <p>${project.text}</p>
      <button class="textlink" onclick="showProject(${index})">View concept ↗</button>
    </div>
  </article>
`).join('');


/* ---------------------------------------------------------
   3. PROJECT POP-UP
--------------------------------------------------------- */

function showProject(index) {
  const project = projects[index];
  const modal = document.getElementById('modal');

  document.getElementById('modalBody').innerHTML = `
    <div class="tag">Proposed concept · Not yet built</div>
    <h2>${project.name}</h2>
    <h3>${project.type}</h3>
    <p>${project.text}</p>
    <h3>Business challenge</h3>
    <p>Reduce friction in everyday business operations and improve the experience for customers or staff.</p>
    <h3>Next steps</h3>
    <p>Develop a working prototype, test core workflows, capture real screenshots and publish a live demo.</p>
    <a class="btn" href="#contact" onclick="modal.close()">Discuss a similar project</a>
  `;

  modal.showModal();
}


/* ---------------------------------------------------------
   4. CONTACT FORM
   Demo only: shows a thank-you message but does not send
   the inquiry anywhere. Connect a form service or email
   backend here before going live.
--------------------------------------------------------- */

const projectForm = document.getElementById('projectForm');
const formSuccess = document.getElementById('formSuccess');

if (projectForm) {
  projectForm.addEventListener('submit', event => {
    event.preventDefault();

    const submitButton = projectForm.querySelector('.form-submit');
    submitButton.disabled = true;
    submitButton.innerHTML = 'Sending...';

    setTimeout(() => {
      projectForm.reset();
      submitButton.disabled = false;
      submitButton.innerHTML = 'Send project inquiry <span>&rarr;</span>';

      formSuccess.style.display = 'block';
      formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 700);
  });
}


/* ---------------------------------------------------------
   5. PAGE SWITCHING
   Each menu link (#services, #work, ...) shows only the
   sections marked with the matching data-page value.
--------------------------------------------------------- */

const pageNames = ['top', 'services', 'work', 'support', 'industries', 'about', 'packages', 'contact'];

function navigatePage() {
  let page = location.hash.slice(1) || 'top';
  if (!pageNames.includes(page)) page = 'top';

  // Show the current page's sections, hide the rest
  document.querySelectorAll('[data-page]').forEach(section => {
    section.hidden = section.dataset.page !== page;
  });

  // Underline the current menu link
  document.querySelectorAll('header .links a').forEach(link => {
    if (link.hash === '#' + page) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  window.scrollTo({ top: 0, behavior: 'instant' });
}

window.addEventListener('hashchange', navigatePage);
navigatePage();
