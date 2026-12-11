/* ==========================================================================
   APSACS MUN 2.0 - SCRIPT
   Mobile Drawer & Poster Lightbox
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initPosterLightbox();
  initAllotments();
});

function initNavbar() {
  const header = document.querySelector('.site-header');
  const mobileToggle = document.getElementById('mobileNavToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Sticky header shadow on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mobile menu toggle
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      const isOpen = navMenu.classList.contains('open');
      mobileToggle.textContent = isOpen ? '✕' : '☰';
      mobileToggle.setAttribute('aria-expanded', isOpen);
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        mobileToggle.textContent = '☰';
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !mobileToggle.contains(e.target) && navMenu.classList.contains('open')) {
        navMenu.classList.remove('open');
        mobileToggle.textContent = '☰';
      }
    });
  }
}

function initPosterLightbox() {
  const modal = document.getElementById('posterModal');
  const modalImg = document.getElementById('posterModalImg');
  const closeBtn = document.getElementById('posterModalClose');
  const triggers = document.querySelectorAll('[data-poster-src]');

  if (!modal || !modalImg) return;

  triggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const src = trigger.getAttribute('data-poster-src');
      if (src) {
        modalImg.src = src;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
}


/* ==========================================================================
   DELEGATE ALLOTMENTS DATA & SEARCH
   To update fee status for a delegate, change fees: 'non-paid' to 'paid'
   ========================================================================== */
const ALLOTMENTS_DATA = [
  { delegate: 'Duresha', className: '9hb', party: 'PPP', character: 'Hina Rabbani Khar', fees: 'non-paid' },
  { delegate: 'Mujeeb', className: '10hb', party: 'PPP', character: 'Raja Pervez Ashraf', fees: 'non-paid' },
  { delegate: 'Wadiha', className: '9hb', party: 'PPP', character: 'Dr. Nafisa Shah', fees: 'non-paid' },
  { delegate: 'Rida', className: '8', party: 'PPP', character: 'Aseefa Bhutto Zardari', fees: 'non-paid' },
  { delegate: 'Shahzain', className: '9hb', party: 'PPP', character: 'Syed Ghulam Mustafa Shah', fees: 'non-paid' },
  { delegate: 'Ahmed Nadeem', className: '9hb', party: 'PPP', character: 'Syed Khursheed Ahmed Shah', fees: 'non-paid' },
  { delegate: 'Aayan Ali shah', className: '10fb', party: 'PPP', character: 'Asif Ali Zardari', fees: 'non-paid' },
  { delegate: 'Ali Ayaan', className: '10fb', party: 'PPP', character: 'Bilawal Bhutto Zardari', fees: 'non-paid' },
  { delegate: 'Minhaj', className: '9hb', party: 'PPP', character: 'Syed Naveed Qamar', fees: 'non-paid' },
  { delegate: 'Maheen', className: '12fb', party: 'PPP', character: 'Shazia Marri', fees: 'non-paid' },

  { delegate: 'Hannan', className: '9fb', party: 'PMLN', character: 'Mian Muhammad Shehbaz Sharif', fees: 'non-paid' },
  { delegate: 'Hassan', className: '9hb', party: 'PMLN', character: 'Rana Tanveer Hussain', fees: 'non-paid' },
  { delegate: 'Samiya', className: '10fb', party: 'PMLN', character: 'Maryam Nawaz', fees: 'non-paid' },
  { delegate: 'Zain', className: '10hb', party: 'PMLN', character: 'Sardar Ayaz Sadiq', fees: 'non-paid' },
  { delegate: 'Mahveen', className: '9fb', party: 'PMLN', character: 'Syeda Nosheen Iftikhar', fees: 'non-paid' },
  { delegate: 'Soneti', className: '9hb', party: 'PMLN', character: 'Dr. Shezra Mansab Ali Khan Kharal', fees: 'non-paid' },
  { delegate: 'Kahaf', className: '9hb', party: 'PMLN', character: 'Mian Muhammad Nawaz Sharif', fees: 'non-paid' },
  { delegate: 'Hooriya', className: '8', party: 'PMLN', character: 'Begum Tehmina Daultana.', fees: 'non-paid' },
  { delegate: 'Hina', className: '8', party: 'PMLN', character: 'Maryam Orangzeb', fees: 'non-paid' },
  { delegate: 'Olin', className: '7', party: 'PMLN', character: 'Ahsan Iqbal Chaudhary', fees: 'non-paid' },
  { delegate: 'Faizan', className: '12fb', party: 'PMLN', character: 'Khawaja Muhammad Asif', fees: 'non-paid' },

  { delegate: 'Hamza', className: '9fb', party: 'PTI', character: 'Sohail Afridi', fees: 'non-paid' },
  { delegate: 'Kathelene', className: '9fb', party: 'PTI', character: 'Zartaj Gul Wazir', fees: 'non-paid' },
  { delegate: 'Nahal', className: '9hb', party: 'PTI', character: 'Shandana Gulzar Khan', fees: 'non-paid' },
  { delegate: 'Ayaana', className: '9hb', party: 'PTI', character: 'Ayesha Nazir Jutt', fees: 'non-paid' },
  { delegate: 'Dua', className: '9hb', party: 'PTI', character: 'Aniqa Mehdi Bhatti', fees: 'non-paid' },
  { delegate: 'Ali Hyder', className: '9hb', party: 'PTI', character: 'Asad Qaisar', fees: 'non-paid' },
  { delegate: 'Naseer', className: '9hb', party: 'PTI', character: 'Ali Muhammad Khan', fees: 'non-paid' },
  { delegate: 'Hafsah', className: '8', party: 'PTI', character: 'Amber Majeed Niazi', fees: 'non-paid' },
  { delegate: 'Memoona', className: '9fb', party: 'PTI', character: 'Kanwal Shauzab', fees: 'non-paid' },
  { delegate: 'Abiha Fatima', className: '', party: 'PTI', character: 'Aliya Hamza Malik', fees: 'non-paid' },

  { delegate: 'Sallahuddin', className: '9hb', party: 'MQM', character: 'Syed Amin-ul-Haque', fees: 'non-paid' },
  { delegate: 'Preh', className: '8', party: 'MQM', character: 'Aasia Ishaque Siddiqui', fees: 'non-paid' },
  { delegate: 'Hanzalah', className: '9fb', party: 'MQM', character: 'Dr. Khalid Maqbool Siddiqui', fees: 'non-paid' },
  { delegate: 'Mansoor', className: '10hb', party: 'MQM', character: 'Syed Mustafa Kamal', fees: 'non-paid' },
  { delegate: 'Emaan', className: '9hb', party: 'MQM', character: 'Rana Ansar', fees: 'non-paid' },
  { delegate: 'Abiha', className: '9hb', party: 'MQM', character: 'Nikhat Shakeel Khan', fees: 'non-paid' },
  { delegate: 'Leena', className: '9fb', party: 'MQM', character: 'Sabheen Ghoury', fees: 'non-paid' },
  { delegate: 'Bisma', className: '9hb', party: 'MQM', character: 'Nasreen Jalil', fees: 'non-paid' },
  { delegate: 'Arham', className: '7', party: 'MQM', character: 'Dr. Muhammad Farooq Sattar', fees: 'non-paid' },
  { delegate: 'Mahnoor', className: '12fb', party: 'MQM', character: 'Sofia Saeed Shah', fees: 'non-paid' },

  { delegate: 'Abdul hai', className: '9hb', party: 'JUI-F', character: 'Maulana Fazl-ur-Rehman', fees: 'non-paid' },
  { delegate: 'Najma', className: '9hb', party: 'JUI-F', character: 'Aliya Kamran', fees: 'non-paid' },
  { delegate: 'Elef', className: '9hb', party: 'JUI-F', character: 'Sadaf Ihsan', fees: 'non-paid' },
  { delegate: 'Shahzain', className: '8', party: 'JUI-F', character: 'Maulana Abdul Ghafoor Haideri', fees: 'non-paid' },
  { delegate: 'Ahmed raza', className: '9hb', party: 'JUI-F', character: 'Noor Alam Khan', fees: 'non-paid' },
  { delegate: 'Naveen', className: '12', party: 'JUI-F', character: 'Shahida Rauf', fees: 'non-paid' },
  { delegate: 'Shahzain buledi', className: '9hb', party: 'JUI-F', character: 'Muhammad Usman Badini', fees: 'non-paid' },
  { delegate: 'Rozzie', className: '10fb', party: 'JUI-F', character: 'Shahida Akhtar Ali', fees: 'non-paid' },
  { delegate: 'Ayat', className: '9hb', party: 'JUI-F', character: 'Safia Fazlur Rehman', fees: 'non-paid' },
  { delegate: 'Raniya parvez', className: '8', party: 'JUI-F', character: 'Naeema Kishwar Khan', fees: 'non-paid' },
  { delegate: 'Ashir', className: '12fb', party: 'JUI-F', character: 'James Iqbal', fees: 'non-paid' }
];

function formatDelegateName(name) {
  return name
    .trim()
    .split(/\s+/)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function getPartyClass(party) {
  return 'party-' + party.toLowerCase().replace(/[^a-z0-9]/g, '');
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function isDelegateFeesPaid(item) {
  return item.fees === true || String(item.fees || '').trim().toLowerCase() === 'paid';
}

function initAllotments() {
  const searchForm = document.getElementById('allotmentSearchForm');
  const searchInput = document.getElementById('allotmentSearchInput');
  const clearBtn = document.getElementById('allotmentClearBtn');
  const resetEmptyBtn = document.getElementById('allotmentResetEmptyBtn');
  const partyPills = document.querySelectorAll('.party-pill');
  const feePills = document.querySelectorAll('.fee-pill');
  const tableBody = document.getElementById('allotmentTableBody');
  const tableEl = document.getElementById('allotmentTable');
  const emptyState = document.getElementById('allotmentEmptyState');
  const resultsMeta = document.getElementById('allotmentResultsMeta');
  const totalCountEl = document.getElementById('totalDelegatesCount');

  if (!tableBody || !searchInput || !searchForm) return;

  let activeParty = 'ALL';
  let activeFee = 'ALL';
  let searchQuery = '';

  if (totalCountEl) {
    totalCountEl.textContent = ALLOTMENTS_DATA.length;
  }

  // Sync party pill counts dynamically
  partyPills.forEach(pill => {
    const party = pill.getAttribute('data-party');
    const countSpan = pill.querySelector('.pill-count');
    if (countSpan) {
      countSpan.textContent =
        party === 'ALL'
          ? ALLOTMENTS_DATA.length
          : ALLOTMENTS_DATA.filter(item => item.party === party).length;
    }
  });

  // Sync fee pill counts dynamically
  feePills.forEach(pill => {
    const fee = pill.getAttribute('data-fee');
    const countSpan = pill.querySelector('.pill-count');
    if (countSpan) {
      if (fee === 'ALL') {
        countSpan.textContent = ALLOTMENTS_DATA.length;
      } else if (fee === 'PAID') {
        countSpan.textContent = ALLOTMENTS_DATA.filter(isDelegateFeesPaid).length;
      } else {
        countSpan.textContent = ALLOTMENTS_DATA.filter(item => !isDelegateFeesPaid(item)).length;
      }
    }
  });

  function renderAllotments() {
    const query = searchQuery.trim().toLowerCase();

    const filtered = ALLOTMENTS_DATA.filter(item => {
      const paid = isDelegateFeesPaid(item);
      const matchesParty = activeParty === 'ALL' || item.party === activeParty;
      const matchesFee =
        activeFee === 'ALL' ||
        (activeFee === 'PAID' && paid) ||
        (activeFee === 'UNPAID' && !paid);

      if (!matchesParty || !matchesFee) return false;
      if (!query) return true;

      const feeLabel = paid ? 'paid' : 'non-paid unpaid';
      return (
        item.delegate.toLowerCase().includes(query) ||
        item.className.toLowerCase().includes(query) ||
        item.party.toLowerCase().includes(query) ||
        item.character.toLowerCase().includes(query) ||
        feeLabel.includes(query)
      );
    });

    if (clearBtn) {
      clearBtn.hidden = !(query.length > 0 || activeParty !== 'ALL' || activeFee !== 'ALL');
    }

    if (resultsMeta) {
      resultsMeta.innerHTML = `Showing <strong>${filtered.length}</strong> of <strong>${ALLOTMENTS_DATA.length}</strong> delegates`;
    }

    if (filtered.length === 0) {
      tableBody.innerHTML = '';
      if (tableEl) tableEl.hidden = true;
      if (emptyState) emptyState.hidden = false;
      return;
    }

    if (tableEl) tableEl.hidden = false;
    if (emptyState) emptyState.hidden = true;

    tableBody.innerHTML = filtered
      .map((item, idx) => {
        const displayName = escapeHtml(formatDelegateName(item.delegate));
        const displayClass = item.className
          ? `<span class="class-badge">${escapeHtml(item.className.toUpperCase())}</span>`
          : `<span class="muted-placeholder">—</span>`;
        const displayParty = `<span class="party-badge ${getPartyClass(item.party)}">${escapeHtml(item.party)}</span>`;
        const displayCharacter = item.character
          ? `<span class="character-name">${escapeHtml(item.character)}</span>`
          : `<span class="pending-badge">To Be Assigned</span>`;
        const paid = isDelegateFeesPaid(item);
        const displayFee = paid
          ? `<span class="fee-badge fee-paid">Paid</span>`
          : `<span class="fee-badge fee-unpaid">Non-Paid</span>`;

        return `
          <tr>
            <td data-label="#">${idx + 1}</td>
            <td data-label="Delegate">${displayName}</td>
            <td data-label="Class">${displayClass}</td>
            <td data-label="Party">${displayParty}</td>
            <td data-label="Character">${displayCharacter}</td>
            <td data-label="Fees">${displayFee}</td>
          </tr>
        `;
      })
      .join('');
  }

  function resetAll() {
    searchQuery = '';
    activeParty = 'ALL';
    activeFee = 'ALL';
    searchInput.value = '';
    partyPills.forEach(p => p.classList.toggle('active', p.getAttribute('data-party') === 'ALL'));
    feePills.forEach(p => p.classList.toggle('active', p.getAttribute('data-fee') === 'ALL'));
    renderAllotments();
  }

  // Explicit Search button / form submit
  searchForm.addEventListener('submit', e => {
    e.preventDefault();
    searchQuery = searchInput.value;
    renderAllotments();
  });

  // Live search as user types
  searchInput.addEventListener('input', () => {
    searchQuery = searchInput.value;
    renderAllotments();
  });

  // Party filter pills
  partyPills.forEach(pill => {
    pill.addEventListener('click', () => {
      activeParty = pill.getAttribute('data-party') || 'ALL';
      partyPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      renderAllotments();
    });
  });

  // Fee status filter pills
  feePills.forEach(pill => {
    pill.addEventListener('click', () => {
      activeFee = pill.getAttribute('data-fee') || 'ALL';
      feePills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      renderAllotments();
    });
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      resetAll();
      searchInput.focus();
    });
  }

  if (resetEmptyBtn) {
    resetEmptyBtn.addEventListener('click', () => {
      resetAll();
      searchInput.focus();
    });
  }

  renderAllotments();
}
