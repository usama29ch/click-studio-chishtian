/* Click Studio Chishtian — Luxury Interactive Experience */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Scroll Progress Bar, Reveal Animations & Floating Mobile CTA
     ------------------------------------------------------------------------ */
  const scrollProgress = document.getElementById('scrollProgress');
  const mobileFloatCta = document.getElementById('mobileFloatCta');

  window.addEventListener('scroll', () => {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? Math.min(100, (window.scrollY / docH) * 100) : 0;
    if (scrollProgress) scrollProgress.style.width = `${pct}%`;
    if (mobileFloatCta) mobileFloatCta.classList.toggle('is-visible', window.scrollY > 480);
  }, { passive: true });

  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const open = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!open));
      mobileNav.hidden = open;
    });
    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        mobileNav.hidden = true;
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Portfolio Gallery Filtering & HD Lightbox with Thumbnail Strip
     ------------------------------------------------------------------------ */
  const galleryItems = [
    { src: 'images/baraat-sparklers-1440.webp', thumb: 'images/baraat-sparklers-800.webp', alt: 'Bride and groom walking under golden sparklers inside a crystal chandelier marquee', category: 'Weddings', title: 'Sparkler Baraat Entrance' },
    { src: 'images/bridal-portrait-960.webp', thumb: 'images/bridal-portrait-600.webp', alt: 'Pakistani bride in deep red and antique gold lehenga beneath sunlit archway', category: 'Bridal', title: 'Classic Red Bridal Editorial' },
    { src: 'images/groom-portrait-960.webp', thumb: 'images/groom-portrait-600.webp', alt: 'Pakistani groom in tailored ivory embroidered sherwani under marble arches', category: 'Groom', title: 'Royal Ivory Sherwani Portrait' },
    { src: 'images/couple-sunset-1280.webp', thumb: 'images/couple-sunset-640.webp', alt: 'Romantic Pakistani couple portrait at golden sunset with flowing ivory veil', category: 'Weddings', title: 'Golden Sunset Estate Shoot' },
    { src: 'images/mehndi-celebration-1100.webp', thumb: 'images/mehndi-celebration-640.webp', alt: 'Joyful Pakistani couple laughing at a marigold floral mehndi stage', category: 'Mehndi', title: 'Courtyard Mehndi & Dholki' },
    { src: 'images/drone-aerial-1280.webp', thumb: 'images/drone-aerial-640.webp', alt: 'Golden hour aerial drone view of a grand outdoor Pakistani wedding marquee', category: 'Drone & Venue', title: 'Sunset Aerial Marquee View' },
    { src: 'images/hero-wedding-1440.webp', thumb: 'images/hero-wedding-800.webp', alt: 'Pakistani bride and groom walking beneath a white jasmine floral arch', category: 'Weddings', title: 'Jasmine Arch Lawn Walk' },
    { src: 'images/walima-couple-1100.webp', thumb: 'images/walima-couple-640.webp', alt: 'Walima couple portrait in sage mint gown and charcoal suit in a white garden pavilion', category: 'Walima', title: 'Garden Pavilion Walima' },
    { src: 'images/nikkah-details-960.webp', thumb: 'images/nikkah-details-600.webp', alt: 'Gold wedding rings resting on white jasmine buds beside a Nikkah pen', category: 'Nikkah', title: 'Rings & Floral Details' },
    { src: 'images/birthday-event-1100.webp', thumb: 'images/birthday-event-640.webp', alt: 'Happy Pakistani family celebrating a birthday with cream and sage balloon arch', category: 'Birthdays', title: 'Home Birthday Celebration' },
    { src: 'images/wedding-album-1100.webp', thumb: 'images/wedding-album-640.webp', alt: 'Open luxury handmade wedding photo album resting on cream linen table', category: 'Albums', title: 'Lay-Flat Linen Wedding Album' }
  ];

  const filterBtns = document.querySelectorAll('.filter-btn');
  const bentoCards = document.querySelectorAll('.bento-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      bentoCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.hidden = !match;
        if (match) card.classList.add('is-visible');
      });
    });
  });

  const lightbox = document.getElementById('lightbox');
  const lbImage = document.getElementById('lbImage');
  const lbCat = document.getElementById('lbCat');
  const lbTitle = document.getElementById('lbTitle');
  const lbCounter = document.getElementById('lbCounter');
  const lbThumbs = document.getElementById('lbThumbs');
  let activeIndex = 0;

  // Build thumbnail strip once
  galleryItems.forEach((item, idx) => {
    const tb = document.createElement('button');
    tb.type = 'button';
    tb.className = 'lb-thumb';
    tb.setAttribute('aria-label', `Show ${item.title}`);
    const im = document.createElement('img');
    im.src = item.thumb;
    im.alt = '';
    im.loading = 'lazy';
    tb.appendChild(im);
    tb.addEventListener('click', () => showLightboxImage(idx));
    lbThumbs.appendChild(tb);
  });

  function showLightboxImage(idx) {
    activeIndex = (idx + galleryItems.length) % galleryItems.length;
    const item = galleryItems[activeIndex];
    lbImage.src = item.src;
    lbImage.alt = item.alt;
    lbCat.textContent = item.category;
    lbTitle.textContent = item.title;
    lbCounter.textContent = `${activeIndex + 1} / ${galleryItems.length}`;
    lbThumbs.querySelectorAll('.lb-thumb').forEach((el, i) => {
      el.classList.toggle('is-active', i === activeIndex);
    });
  }

  document.querySelectorAll('.gallery-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      showLightboxImage(Number(trigger.dataset.index));
      lightbox.showModal();
    });
  });

  document.getElementById('lbClose').addEventListener('click', () => lightbox.close());
  document.getElementById('lbPrev').addEventListener('click', () => showLightboxImage(activeIndex - 1));
  document.getElementById('lbNext').addEventListener('click', () => showLightboxImage(activeIndex + 1));

  lightbox.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') showLightboxImage(activeIndex - 1);
    if (e.key === 'ArrowRight') showLightboxImage(activeIndex + 1);
  });

  function attachLightDismissFallback(dialog) {
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      dialog.addEventListener('click', (event) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const inside = rect.top <= event.clientY && event.clientY <= rect.top + rect.height &&
                       rect.left <= event.clientX && event.clientX <= rect.left + rect.width;
        if (!inside) dialog.close();
      });
    }
  }
  attachLightDismissFallback(lightbox);

  /* ------------------------------------------------------------------------
     4. Before / After Studio Color Grading Slider
     ------------------------------------------------------------------------ */
  const compareRange = document.getElementById('compareRange');
  const compareClip = document.getElementById('compareClip');
  const compareDivider = document.getElementById('compareDivider');

  if (compareRange && compareClip && compareDivider) {
    const updateCompare = (val) => {
      compareClip.style.clipPath = `inset(0 ${100 - val}% 0 0)`;
      compareDivider.style.left = `${val}%`;
    };
    compareRange.addEventListener('input', (e) => updateCompare(Number(e.target.value)));
    updateCompare(Number(compareRange.value));
  }

  /* ------------------------------------------------------------------------
     5. Visual Services Toggles & Package Selector Sync
     ------------------------------------------------------------------------ */
  const bookingForm = document.getElementById('bookingForm');
  const eventType = document.getElementById('eventType');
  const venueType = document.getElementById('venueType');
  const venueLocation = document.getElementById('venueLocation');
  const videoStyleSelect = document.getElementById('videoStyle');

  function syncServiceButtons() {
    const checked = new Set(Array.from(bookingForm.querySelectorAll('input[name="services"]:checked')).map((el) => el.value));
    document.querySelectorAll('.vs-toggle').forEach((btn) => {
      const svc = btn.dataset.service;
      const isAdded = checked.has(svc);
      btn.classList.toggle('is-added', isAdded);
      btn.textContent = isAdded ? '✓ Added to Booking' : `+ Add ${svc === 'Printed Photo Album' ? 'Photo Album' : svc}`;
    });
  }

  document.querySelectorAll('.vs-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const svc = btn.dataset.service;
      const box = bookingForm.querySelector(`input[name="services"][value="${svc}"]`);
      if (box) {
        box.checked = !box.checked;
        syncServiceButtons();
        updateSummary();
      }
    });
  });

  document.querySelectorAll('.pkg-select').forEach((btn) => {
    btn.addEventListener('click', () => {
      const list = new Set(btn.dataset.services.split(','));
      bookingForm.querySelectorAll('input[name="services"]').forEach((box) => {
        box.checked = list.has(box.value);
      });
      if (btn.dataset.event) eventType.value = btn.dataset.event;
      syncServiceButtons();
      updateSummary();
      document.getElementById('booking').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* ------------------------------------------------------------------------
     6. Video Style Selector & Venue Quick Chips
     ------------------------------------------------------------------------ */
  const styleCards = document.querySelectorAll('.style-card');

  function syncStyleCards(val) {
    styleCards.forEach((card) => {
      const selected = card.dataset.style === val;
      card.classList.toggle('is-selected', selected);
      card.setAttribute('aria-checked', String(selected));
      const action = card.querySelector('.style-action');
      if (action) action.textContent = selected ? '✓ Selected' : 'Select style';
    });
  }

  styleCards.forEach((card) => {
    card.addEventListener('click', () => {
      videoStyleSelect.value = card.dataset.style;
      syncStyleCards(card.dataset.style);
      updateSummary();
      document.getElementById('booking').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  videoStyleSelect.addEventListener('change', () => {
    syncStyleCards(videoStyleSelect.value);
    updateSummary();
  });

  const venueChips = document.querySelectorAll('.v-chip');
  function syncVenueChips() {
    venueChips.forEach((chip) => {
      chip.classList.toggle('is-active', chip.dataset.venue === venueType.value);
    });
  }
  venueChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      venueType.value = chip.dataset.venue;
      syncVenueChips();
      updateSummary();
    });
  });
  venueType.addEventListener('change', () => {
    syncVenueChips();
    updateSummary();
  });

  /* ------------------------------------------------------------------------
     7. Multi-Date Calendar (All future dates open — multiple crews!)
     ------------------------------------------------------------------------ */
  const calMonthLabel = document.getElementById('calMonthLabel');
  const calGrid = document.getElementById('calGrid');
  const selectedDateChips = document.getElementById('selectedDateChips');
  const dateError = document.getElementById('dateError');

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  let viewYear = today.getFullYear();
  let viewMonth = today.getMonth();
  const selectedDates = new Set();

  function toISO(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  }
  function formatPrettyDate(iso) {
    const [y, m, d] = iso.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString('en-PK', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  function renderSelectedChips() {
    const sorted = Array.from(selectedDates).sort();
    selectedDateChips.innerHTML = '';
    if (!sorted.length) {
      const empty = document.createElement('span');
      empty.className = 'chip-empty';
      empty.textContent = 'No date selected yet — tap any day above';
      selectedDateChips.appendChild(empty);
      return;
    }
    sorted.forEach((iso) => {
      const chip = document.createElement('span');
      chip.className = 'date-chip';
      chip.textContent = formatPrettyDate(iso);
      const rm = document.createElement('button');
      rm.type = 'button';
      rm.setAttribute('aria-label', `Remove ${formatPrettyDate(iso)}`);
      rm.textContent = '×';
      rm.addEventListener('click', () => {
        selectedDates.delete(iso);
        renderCalendar();
        renderSelectedChips();
        updateSummary();
      });
      chip.appendChild(rm);
      selectedDateChips.appendChild(chip);
    });
  }

  function renderCalendar() {
    const first = new Date(viewYear, viewMonth, 1);
    const startWeekday = first.getDay();
    const days = new Date(viewYear, viewMonth + 1, 0).getDate();
    calMonthLabel.textContent = first.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    calGrid.innerHTML = '';

    for (let i = 0; i < startWeekday; i++) {
      const blank = document.createElement('span');
      blank.className = 'cal-day is-blank';
      blank.setAttribute('aria-hidden', 'true');
      calGrid.appendChild(blank);
    }
    for (let day = 1; day <= days; day++) {
      const date = new Date(viewYear, viewMonth, day);
      const iso = toISO(date);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cal-day';
      btn.textContent = String(day);
      btn.setAttribute('aria-label', formatPrettyDate(iso));
      btn.setAttribute('aria-pressed', String(selectedDates.has(iso)));
      if (date.getTime() === today.getTime()) btn.classList.add('is-today');
      if (selectedDates.has(iso)) btn.classList.add('is-selected');
      if (date < today) {
        btn.disabled = true;
        btn.classList.add('is-past');
      } else {
        btn.addEventListener('click', () => {
          selectedDates.has(iso) ? selectedDates.delete(iso) : (selectedDates.add(iso), (dateError.hidden = true));
          renderCalendar();
          renderSelectedChips();
          updateSummary();
        });
      }
      calGrid.appendChild(btn);
    }
  }

  document.getElementById('calPrev').addEventListener('click', () => {
    viewMonth -= 1;
    if (viewMonth < 0) { viewMonth = 11; viewYear -= 1; }
    renderCalendar();
  });
  document.getElementById('calNext').addEventListener('click', () => {
    viewMonth += 1;
    if (viewMonth > 11) { viewMonth = 0; viewYear += 1; }
    renderCalendar();
  });

  /* ------------------------------------------------------------------------
     8. Live Summary, Validation & Confirmation Dialog
     ------------------------------------------------------------------------ */
  const clientName = document.getElementById('clientName');
  const clientPhone = document.getElementById('clientPhone');
  const notes = document.getElementById('notes');
  const sumDates = document.getElementById('sumDates');
  const sumEvent = document.getElementById('sumEvent');
  const sumVenue = document.getElementById('sumVenue');
  const sumStyle = document.getElementById('sumStyle');
  const sumServices = document.getElementById('sumServices');
  const confirmDialog = document.getElementById('confirmDialog');
  const confirmRef = document.getElementById('confirmRef');
  const confirmPreview = document.getElementById('confirmPreview');
  const copySummaryBtn = document.getElementById('copySummaryBtn');
  const whatsappLink = document.getElementById('whatsappLink');
  const downloadIcsBtn = document.getElementById('downloadIcsBtn');
  const savedInquiries = document.getElementById('savedInquiries');
  const savedInquiryText = document.getElementById('savedInquiryText');

  attachLightDismissFallback(confirmDialog);

  function getSelectedServices() {
    return Array.from(bookingForm.querySelectorAll('input[name="services"]:checked')).map((el) => el.value);
  }

  function updateSummary() {
    const sorted = Array.from(selectedDates).sort();
    sumDates.textContent = sorted.length ? sorted.map(formatPrettyDate).join(', ') : 'Not selected yet';
    sumEvent.textContent = eventType.value;
    const loc = venueLocation.value.trim();
    sumVenue.textContent = loc ? `${venueType.value} — ${loc}` : venueType.value;
    sumStyle.textContent = videoStyleSelect.value;
    const services = getSelectedServices();
    sumServices.textContent = services.length ? services.join(', ') : 'To be discussed';
  }

  [eventType, venueLocation].forEach((el) => el.addEventListener('input', updateSummary));
  bookingForm.querySelectorAll('input[name="services"]').forEach((el) => {
    el.addEventListener('change', () => {
      syncServiceButtons();
      updateSummary();
    });
  });

  [clientName, clientPhone].forEach((input) => {
    const syncAria = () => {
      const errId = input.dataset.error;
      const hint = input.id === 'clientPhone' ? 'phone-hint' : '';
      if (!input.validity.valid) {
        input.setAttribute('aria-invalid', 'true');
        input.setAttribute('aria-describedby', [hint, errId].filter(Boolean).join(' '));
      } else {
        input.removeAttribute('aria-invalid');
        hint ? input.setAttribute('aria-describedby', hint) : input.removeAttribute('aria-describedby');
      }
    };
    input.addEventListener('blur', syncAria);
    input.addEventListener('input', () => { if (input.hasAttribute('aria-invalid')) syncAria(); });
  });

  function loadSavedInquiry() {
    try {
      const raw = localStorage.getItem('clickstudio_last_booking');
      if (!raw) return;
      const data = JSON.parse(raw);
      savedInquiries.hidden = false;
      savedInquiryText.textContent = `${data.ref} · ${data.event} on ${data.datesText}`;
    } catch { /* ignore */ }
  }

  let latestBooking = null;

  function buildIcsContent(b) {
    const [y, m, d] = b.dates[0].split('-');
    const start = `${y}${m}${d}`;
    const next = new Date(Number(y), Number(m) - 1, Number(d) + 1);
    const end = `${next.getFullYear()}${String(next.getMonth() + 1).padStart(2, '0')}${String(next.getDate()).padStart(2, '0')}`;
    return [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Click Studio Chishtian//Booking//EN',
      'BEGIN:VEVENT', `UID:${b.ref}@click-studio-953c2.web.app`,
      `DTSTART;VALUE=DATE:${start}`, `DTEND;VALUE=DATE:${end}`,
      `SUMMARY:Click Studio — ${b.event}`, `LOCATION:${b.venue}`,
      `DESCRIPTION:Ref ${b.ref}\\nStyle: ${b.style}\\nServices: ${b.services}`,
      'END:VEVENT', 'END:VCALENDAR'
    ].join('\r\n');
  }

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const sortedDates = Array.from(selectedDates).sort();
    if (!sortedDates.length) {
      dateError.hidden = false;
      dateError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    if (!bookingForm.checkValidity()) {
      [clientName, clientPhone].forEach((input) => { if (!input.validity.valid) input.setAttribute('aria-invalid', 'true'); });
      bookingForm.reportValidity();
      return;
    }

    const ref = `CS-${String(Math.floor(100 + Math.random() * 900))}`;
    const servicesText = getSelectedServices().join(', ') || 'To be discussed';
    const datesText = sortedDates.map(formatPrettyDate).join(', ');
    const venueFull = venueLocation.value.trim() ? `${venueType.value} — ${venueLocation.value.trim()}` : venueType.value;

    const message = [
      'Assalam-o-Alaikum Click Studio Chishtian!',
      'I would like to book and discuss an event:',
      '',
      `Ref: ${ref}`,
      `Name: ${clientName.value.trim()}`,
      `Phone: ${clientPhone.value.trim()}`,
      `Date(s): ${datesText}`,
      `Event: ${eventType.value}`,
      `Venue: ${venueFull}`,
      `Video Style: ${videoStyleSelect.value}`,
      `Services: ${servicesText}`,
      notes.value.trim() ? `Notes: ${notes.value.trim()}` : null
    ].filter((l) => l !== null).join('\n');

    latestBooking = { ref, dates: sortedDates, datesText, event: eventType.value, venue: venueFull, style: videoStyleSelect.value, services: servicesText, message };

    try {
      localStorage.setItem('clickstudio_last_booking', JSON.stringify(latestBooking));
      loadSavedInquiry();
    } catch { /* ignore */ }

    confirmRef.textContent = ref;
    confirmPreview.textContent = message;
    whatsappLink.href = `https://wa.me/?text=${encodeURIComponent(message)}`;
    copySummaryBtn.textContent = 'Copy Booking Summary';
    confirmDialog.showModal();
  });

  copySummaryBtn.addEventListener('click', async () => {
    if (!latestBooking) return;
    try {
      await navigator.clipboard.writeText(latestBooking.message);
      copySummaryBtn.textContent = 'Copied to Clipboard';
    } catch {
      copySummaryBtn.textContent = 'Select text above to copy';
    }
  });

  downloadIcsBtn.addEventListener('click', () => {
    if (!latestBooking) return;
    const blob = new Blob([buildIcsContent(latestBooking)], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `click-studio-${latestBooking.ref}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });

  document.getElementById('confirmClose').addEventListener('click', () => confirmDialog.close());

  renderCalendar();
  renderSelectedChips();
  syncServiceButtons();
  syncVenueChips();
  updateSummary();
  loadSavedInquiry();
})();
