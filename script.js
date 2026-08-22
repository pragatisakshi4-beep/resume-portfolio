// ==========================================================================
//  Pragati Sakshi Portfolio JavaScript Application
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initTypewriter();
  initSkillsFilter();
  initModalDemos();
  initContactForm();
  initScrollAnimations();
  initPrintResume();
});

/* -------------------------------------------------------------------------- */
/*  1. Theme Switcher (Dark / Light Mode)                                    */
/* -------------------------------------------------------------------------- */
function initTheme() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('theme') || 'dark';

  if (savedTheme === 'light') {
    document.body.setAttribute('data-theme', 'light');
    updateThemeIcon('light');
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = document.body.getAttribute('data-theme');
      const newTheme = currentTheme === 'light' ? 'dark' : 'light';
      
      if (newTheme === 'light') {
        document.body.setAttribute('data-theme', 'light');
      } else {
        document.body.removeAttribute('data-theme');
      }

      localStorage.setItem('theme', newTheme);
      updateThemeIcon(newTheme);
      showToast(`Switched to ${newTheme} theme`);
    });
  }
}

function updateThemeIcon(theme) {
  const themeIcon = document.querySelector('#theme-toggle i');
  if (themeIcon) {
    themeIcon.className = theme === 'light' ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
  }
}

/* -------------------------------------------------------------------------- */
/*  2. Typewriter Subtitle Animation                                         */
/* -------------------------------------------------------------------------- */
function initTypewriter() {
  const typewriterElement = document.getElementById('typewriter');
  if (!typewriterElement) return;

  const roles = [
    'B.Tech CSE Graduate',
    'Full Stack Developer',
    'Java, DSA & SQL Engineer',
    'Web Developer & Problem Solver'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function type() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      typewriterElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 40;
    } else {
      typewriterElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 90;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      isDeleting = true;
      typingSpeed = 1800; // Pause at end
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 350; // Pause before next word
    }

    setTimeout(type, typingSpeed);
  }

  type();
}

/* -------------------------------------------------------------------------- */
/*  3. Skills Category Filtering                                             */
/* -------------------------------------------------------------------------- */
function initSkillsFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.getAttribute('data-filter');

      skillCards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.4s ease';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* -------------------------------------------------------------------------- */
/*  4. Interactive Project Demo Modals & Sandbox                              */
/* -------------------------------------------------------------------------- */
let inventoryData = [
  { id: 101, name: 'Smart Fitness Tracker', category: 'Wearables', stock: 45, price: '$79.99' },
  { id: 102, name: 'Java DSA Reference Manual', category: 'Books', stock: 120, price: '$29.99' },
  { id: 103, name: 'Gigabit Network Router', category: 'Hardware', stock: 18, price: '$59.00' }
];

let attendanceData = [
  { id: 'CSE001', name: 'Pragati Sakshi', dept: 'CSE', status: 'Present' },
  { id: 'CSE002', name: 'Aarav Sharma', dept: 'CSE', status: 'Present' },
  { id: 'CSE003', name: 'Riya Verma', dept: 'CSE', status: 'Absent' },
  { id: 'CSE004', name: 'Rohan Gupta', dept: 'CSE', status: 'Present' }
];

function initModalDemos() {
  const modalOverlay = document.getElementById('demo-modal');
  const closeModalBtn = document.getElementById('close-modal');

  // Trigger buttons for projects
  document.querySelectorAll('.open-project-demo').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const projectKey = e.currentTarget.getAttribute('data-project');
      openProjectSandbox(projectKey);
      modalOverlay.classList.add('active');
    });
  });

  if (closeModalBtn && modalOverlay) {
    closeModalBtn.addEventListener('click', () => {
      modalOverlay.classList.remove('active');
    });

    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        modalOverlay.classList.remove('active');
      }
    });
  }
}

function openProjectSandbox(projectKey) {
  const modalBody = document.getElementById('modal-sandbox-content');
  if (!modalBody) return;

  if (projectKey === 'inventory') {
    modalBody.innerHTML = `
      <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem;">
        <i class="fa-solid fa-boxes-stacked" style="color: var(--accent-cyan); font-size: 1.5rem;"></i>
        <div>
          <h3 style="font-size: 1.3rem;">Inventory Management System Sandbox</h3>
          <p style="font-size: 0.85rem; color: var(--text-muted);">Simulated CRUD Operations & Stock Tracking (HTML, CSS, JS, MySQL schema)</p>
        </div>
      </div>

      <div class="sandbox-box">
        <h4 style="font-size: 0.95rem; margin-bottom: 0.75rem; color: var(--accent-cyan);">Add New Inventory Item</h4>
        <form class="sandbox-form" id="sandbox-inv-form">
          <input type="text" id="inv-name" class="form-control" placeholder="Product Name" required>
          <input type="text" id="inv-cat" class="form-control" placeholder="Category" required>
          <input type="number" id="inv-stock" class="form-control" placeholder="Qty" min="1" required>
          <input type="number" id="inv-price" class="form-control" placeholder="Price ($)" step="0.01" required>
          <button type="submit" class="btn btn-primary btn-sm" style="grid-column: span 2;">
            <i class="fa-solid fa-plus"></i> Add Item
          </button>
        </form>

        <div class="table-responsive" style="margin-top: 1rem;">
          <table class="demo-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Item Name</th>
                <th>Category</th>
                <th>Stock Qty</th>
                <th>Price</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody id="inv-table-body"></tbody>
          </table>
        </div>
      </div>
    `;

    renderInventoryTable();

    document.getElementById('sandbox-inv-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('inv-name').value;
      const cat = document.getElementById('inv-cat').value;
      const stock = document.getElementById('inv-stock').value;
      const price = document.getElementById('inv-price').value;

      inventoryData.unshift({
        id: Math.floor(100 + Math.random() * 900),
        name, category: cat, stock: parseInt(stock, 10), price: `$${parseFloat(price).toFixed(2)}`
      });

      renderInventoryTable();
      e.target.reset();
      showToast('Inventory record added successfully!');
    });
  } else if (projectKey === 'attendance') {
    modalBody.innerHTML = `
      <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem;">
        <i class="fa-solid fa-user-check" style="color: var(--accent-indigo); font-size: 1.5rem;"></i>
        <div>
          <h3 style="font-size: 1.3rem;">Student Attendance Management System</h3>
          <p style="font-size: 0.85rem; color: var(--text-muted);">Real-time Attendance Marking & Status Tracker</p>
        </div>
      </div>

      <div class="sandbox-box">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
          <h4 style="font-size: 0.95rem; color: var(--accent-indigo);">Student Register</h4>
          <button class="btn btn-sm btn-primary" onclick="markAllPresent()">
            <i class="fa-solid fa-check-double"></i> Mark All Present
          </button>
        </div>

        <div class="table-responsive">
          <table class="demo-table">
            <thead>
              <tr>
                <th>Roll No</th>
                <th>Student Name</th>
                <th>Department</th>
                <th>Attendance Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody id="attendance-table-body"></tbody>
          </table>
        </div>
      </div>
    `;

    renderAttendanceTable();
  } else if (projectKey === 'ecommerce') {
    modalBody.innerHTML = `
      <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem;">
        <i class="fa-solid fa-cart-shopping" style="color: var(--accent-blue); font-size: 1.5rem;"></i>
        <div>
          <h3 style="font-size: 1.3rem;">E-Commerce Shopping Platform Demo</h3>
          <p style="font-size: 0.85rem; color: var(--text-muted);">Product Catalog & Shopping Cart Simulation</p>
        </div>
      </div>

      <div class="sandbox-box">
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 1rem;">
          <div style="background: var(--bg-card); padding: 1rem; border-radius: var(--radius-sm); border: 1px solid var(--glass-border); text-align: center;">
            <i class="fa-solid fa-laptop" style="font-size: 2rem; color: var(--accent-cyan); margin-bottom: 0.5rem;"></i>
            <h5>Pro Developer Laptop</h5>
            <p style="color: var(--accent-cyan); font-weight: 700; margin: 0.25rem 0;">$1,299</p>
            <button class="btn btn-sm btn-primary" onclick="addToCart('Pro Developer Laptop', 1299)">Add to Cart</button>
          </div>
          <div style="background: var(--bg-card); padding: 1rem; border-radius: var(--radius-sm); border: 1px solid var(--glass-border); text-align: center;">
            <i class="fa-solid fa-keyboard" style="font-size: 2rem; color: var(--accent-indigo); margin-bottom: 0.5rem;"></i>
            <h5>Mechanical Keyboard</h5>
            <p style="color: var(--accent-cyan); font-weight: 700; margin: 0.25rem 0;">$89</p>
            <button class="btn btn-sm btn-primary" onclick="addToCart('Mechanical Keyboard', 89)">Add to Cart</button>
          </div>
          <div style="background: var(--bg-card); padding: 1rem; border-radius: var(--radius-sm); border: 1px solid var(--glass-border); text-align: center;">
            <i class="fa-solid fa-headphones" style="font-size: 2rem; color: var(--accent-purple); margin-bottom: 0.5rem;"></i>
            <h5>Wireless Headphones</h5>
            <p style="color: var(--accent-cyan); font-weight: 700; margin: 0.25rem 0;">$149</p>
            <button class="btn btn-sm btn-primary" onclick="addToCart('Wireless Headphones', 149)">Add to Cart</button>
          </div>
        </div>

        <div style="margin-top: 1.5rem; padding-top: 1rem; border-top: 1px solid var(--glass-border);">
          <h4>Cart Summary (<span id="cart-count">0</span> items)</h4>
          <p style="font-size: 1.1rem; margin-top: 0.25rem;">Total Amount: <strong id="cart-total" style="color: var(--accent-emerald);">$0.00</strong></p>
        </div>
      </div>
    `;
  } else if (projectKey === 'fitness') {
    modalBody.innerHTML = `
      <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem;">
        <i class="fa-solid fa-heart-pulse" style="color: var(--accent-emerald); font-size: 1.5rem;"></i>
        <div>
          <h3 style="font-size: 1.3rem;">Health & Fitness Status Calculator</h3>
          <p style="font-size: 0.85rem; color: var(--text-muted);">BMI & Daily Calorie Recommendation Engine</p>
        </div>
      </div>

      <div class="sandbox-box">
        <form id="bmi-form" style="display: flex; flex-direction: column; gap: 1rem;">
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
            <div class="form-group">
              <label>Weight (kg)</label>
              <input type="number" id="bmi-weight" class="form-control" placeholder="e.g. 60" required>
            </div>
            <div class="form-group">
              <label>Height (cm)</label>
              <input type="number" id="bmi-height" class="form-control" placeholder="e.g. 165" required>
            </div>
          </div>
          <button type="submit" class="btn btn-primary">
            <i class="fa-solid fa-calculator"></i> Calculate Health Index
          </button>
        </form>

        <div id="bmi-result-box" style="margin-top: 1.25rem; display: none; padding: 1rem; border-radius: var(--radius-sm); background: rgba(16, 185, 129, 0.1); border: 1px solid var(--accent-emerald);">
          <h4>Health Report Result:</h4>
          <p style="font-size: 1.2rem; font-weight: 700; margin: 0.25rem 0;" id="bmi-val-text"></p>
          <p id="bmi-advice-text" style="font-size: 0.9rem; color: var(--text-muted);"></p>
        </div>
      </div>
    `;

    document.getElementById('bmi-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const weight = parseFloat(document.getElementById('bmi-weight').value);
      const heightCm = parseFloat(document.getElementById('bmi-height').value);

      if (weight > 0 && heightCm > 0) {
        const heightM = heightCm / 100;
        const bmi = (weight / (heightM * heightM)).toFixed(1);
        let category = '';

        if (bmi < 18.5) category = 'Underweight (Optimal Diet Recommended)';
        else if (bmi < 24.9) category = 'Normal / Healthy Weight (Great Job!)';
        else if (bmi < 29.9) category = 'Overweight (Regular Exercise Suggested)';
        else category = 'Obese (Health Consultation Advised)';

        document.getElementById('bmi-result-box').style.display = 'block';
        document.getElementById('bmi-val-text').textContent = `BMI Score: ${bmi} — ${category}`;
        document.getElementById('bmi-advice-text').textContent = `Estimated Daily Maintenance Energy requirement: ~${Math.round(weight * 30)} kcal.`;
      }
    });
  }
}

function renderInventoryTable() {
  const tbody = document.getElementById('inv-table-body');
  if (!tbody) return;

  tbody.innerHTML = '';
  inventoryData.forEach(item => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>#${item.id}</td>
      <td><strong>${item.name}</strong></td>
      <td><span class="tag">${item.category}</span></td>
      <td>${item.stock} pcs</td>
      <td>${item.price}</td>
      <td>
        <button class="btn btn-sm btn-secondary" onclick="deleteInventoryItem(${item.id})" style="padding: 0.2rem 0.5rem; color: #ef4444;" title="Delete">
          <i class="fa-solid fa-trash"></i>
        </button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function deleteInventoryItem(id) {
  inventoryData = inventoryData.filter(i => i.id !== id);
  renderInventoryTable();
  showToast(`Inventory record #${id} removed.`);
}

function renderAttendanceTable() {
  const tbody = document.getElementById('attendance-table-body');
  if (!tbody) return;

  tbody.innerHTML = '';
  attendanceData.forEach(item => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${item.id}</strong></td>
      <td>${item.name}</td>
      <td>${item.dept}</td>
      <td>
        <span class="tag" style="background: ${item.status === 'Present' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)'}; color: ${item.status === 'Present' ? 'var(--accent-emerald)' : '#ef4444'};">
          ${item.status}
        </span>
      </td>
      <td>
        <button class="btn btn-sm btn-secondary" onclick="toggleAttendance('${item.id}')" style="padding: 0.2rem 0.6rem;">
          Toggle Status
        </button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function toggleAttendance(id) {
  const student = attendanceData.find(s => s.id === id);
  if (student) {
    student.status = student.status === 'Present' ? 'Absent' : 'Present';
    renderAttendanceTable();
    showToast(`Attendance updated for ${student.name}`);
  }
}

function markAllPresent() {
  attendanceData.forEach(s => s.status = 'Present');
  renderAttendanceTable();
  showToast('All students marked Present!');
}

let cartCount = 0;
let cartTotal = 0;

function addToCart(itemName, price) {
  cartCount++;
  cartTotal += price;
  const countEl = document.getElementById('cart-count');
  const totalEl = document.getElementById('cart-total');
  if (countEl) countEl.textContent = cartCount;
  if (totalEl) totalEl.textContent = `$${cartTotal.toFixed(2)}`;
  showToast(`Added ${itemName} to cart!`);
}

/* -------------------------------------------------------------------------- */
/*  5. Contact Form Validation & Toast Notification                           */
/* -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('contact-name').value;
    const email = document.getElementById('contact-email').value;
    const message = document.getElementById('contact-message').value;

    if (!name || !email || !message) {
      showToast('Please fill out all fields.', 'error');
      return;
    }

    showToast(`Thank you, ${name}! Your message has been sent successfully.`);
    form.reset();
  });
}

/* -------------------------------------------------------------------------- */
/*  6. Print Resume Action                                                   */
/* -------------------------------------------------------------------------- */
function initPrintResume() {
  const printBtn = document.getElementById('print-resume-btn');
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }
}

/* -------------------------------------------------------------------------- */
/*  7. Toast Notification System                                              */
/* -------------------------------------------------------------------------- */
function showToast(message, type = 'success') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <i class="${type === 'success' ? 'fa-solid fa-circle-check' : 'fa-solid fa-triangle-exclamation'}" style="color: ${type === 'success' ? 'var(--accent-emerald)' : '#ef4444'}; font-size: 1.1rem;"></i>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

/* -------------------------------------------------------------------------- */
/*  8. Intersection Observer for Animations                                   */
/* -------------------------------------------------------------------------- */
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.timeline-card, .project-card, .skill-card, .edu-card, .declaration-card').forEach(el => {
    observer.observe(el);
  });
}
