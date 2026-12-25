/* Click Studio Chishtian — Interactive Portfolio, Lightbox & Multi-Date Booking */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Mobile Navigation Toggle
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
     2. Portfolio Filtering & Lightbox Dialog
     ------------------------------------------------------------------------ */
  const galleryItems = [
    {
      src: 'images/hero-wedding-1440.webp',
      fallback: 'images/hero-wedding.jpg',
      alt: 'Pakistani wedding couple walking beneath a white jasmine floral arch during golden hour',
      category: 'Weddings',
      title: 'Golden Hour Lawn Portrait'
    },
    {
      src: 'images/bridal-portrait-960.webp',
      fallback: 'images/bridal-portrait.jpg',
      alt: 'Pakistani bride in deep red and antique gold lehenga beneath sunlit archway',
      category: 'Bridal',
      title: 'Classic Red Bridal Editorial'
    },
    {
      src: 'images/mehndi-celebration-1100.webp',
      fallback: 'images/mehndi-celebration.jpg',
      alt: 'Joyful Pakistani couple laughing together at a marigold floral mehndi stage',
      category: 'Mehndi',
      title: 'Courtyard Mehndi & Dholki'
    },
    {
      src: 'images/walima-couple-1100.webp',
      fallback: 'images/walima-couple.jpg',
      alt: 'Walima couple portrait in sage mint gown and charcoal suit in a white garden pavilion',
      category: 'Weddings',
      title: 'Garden Pavilion Walima'
    },
    {
      src: 'images/drone-aerial-1280.webp',
      fallback: 'images/drone-aerial.jpg',
      alt: 'Golden hour aerial drone view of a grand outdoor Pakistani wedding marquee in Punjab',
      category: 'Drone & Venue',
      title: 'Sunset Aerial Marquee View'
    },
    {
      src: 'images/nikkah-details-960.webp',
      fallback: 'images/nikkah-details.jpg',
      alt: 'Gold wedding rings resting on white jasmine buds next to a mother-of-pearl Nikkah pen',
      category: 'Bridal',
      title: 'Nikkah Rings & Details'
    },
    {
      src: 'images/birthday-event-1100.webp',
      fallback: 'images/birthday-event.jpg',
      alt: 'Happy Pakistani family celebrating a birthday with cream and sage balloon arch',
      category: 'Birthdays',
      title: 'Home Birthday Celebration'
    },
    {
      src: 'images/wedding-album-1100.webp',
      fallback: 'images/wedding-album.jpg',
      alt: 'Open luxury handmade wedding photo album resting on cream linen table',
      category: 'Albums',
      title: 'Lay-Flat Linen Wedding Album'
    }
  ];

  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryCards = document.querySelectorAll('.gallery-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      galleryCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.hidden = !match;
      });
    });
  });

  // Lightbox
  const lightbox = document.getElementById('lightbox');
  const lbImage = document.getElementById('lbImage');
  const lbCat = document.getElementById('lbCat');
  const lbTitle = document.getElementById('lbTitle');
  const lbCounter = document.getElementById('lbCounter');
  const lbClose = document.getElementById('lbClose');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');
  let activeIndex = 0;

  function showLightboxImage(idx) {
    activeIndex = (idx + galleryItems.length) % galleryItems.length;
    const item = galleryItems[activeIndex];
    lbImage.src = item.src;
    lbImage.alt = item.alt;
    lbCat.textContent = item.category;
    lbTitle.textContent = item.title;
    lbCounter.textContent = `${activeIndex + 1} / ${galleryItems.length}`;
  }

  document.querySelectorAll('.gallery-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      showLightboxImage(Number(trigger.dataset.index));
      lightbox.showModal();
    });
  });

  lbClose.addEventListener('click', () => lightbox.close());
  lbPrev.addEventListener('click', () => showLightboxImage(activeIndex - 1));
  lbNext.addEventListener('click', () => showLightboxImage(activeIndex + 1));

  lightbox.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') showLightboxImage(activeIndex - 1);
    if (e.key === 'ArrowRight') showLightboxImage(activeIndex + 1);
  });

  // Light-dismiss fallback for browsers without closedby support (Safari)
  function attachLightDismissFallback(dialog) {
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      dialog.addEventListener('click', (event) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const inside =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (!inside) dialog.close();
      });
    }
  }
  attachLightDismissFallback(lightbox);

  /* ------------------------------------------------------------------------
     3. Video Style Selector synced with Booking Select
     ------------------------------------------------------------------------ */
  const styleCards = document.querySelectorAll('.style-card');
  const videoStyleSelect = document.getElementById('videoStyle');

  function syncStyleCards(value) {
    styleCards.forEach((card) => {
      const selected = card.dataset.style === value;
      card.classList.toggle('is-selected', selected);
      card.setAttribute('aria-checked', String(selected));
      const action = card.querySelector('.style-action');
      if (action) action.textContent = selected ? 'Selected for booking' : 'Select style';
    });
  }

  styleCards.forEach((card) => {
    card.addEventListener('click', () => {
      const style = card.dataset.style;
      videoStyleSelect.value = style;
      syncStyleCards(style);
      updateSummary();
      document.getElementById('booking').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  videoStyleSelect.addEventListener('change', () => {
    syncStyleCards(videoStyleSelect.value);
    updateSummary();
  });

  /* ------------------------------------------------------------------------
     4. Multi-Date Booking Calendar (No dates disabled — multiple crews!)
     ------------------------------------------------------------------------ */
  const calMonthLabel = document.getElementById('calMonthLabel');
  const calGrid = document.getElementById('calGrid');
  const calPrev = document.getElementById('calPrev');
  const calNext = document.getElementById('calNext');
  const selectedDateChips = document.getElementById('selectedDateChips');
  const dateError = document.getElementById('dateError');

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  let viewYear = today.getFullYear();
  let viewMonth = today.getMonth();
  const selectedDates = new Set();

  function toISO(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function formatPrettyDate(iso) {
    const [y, m, d] = iso.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString('en-PK', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  }

  function renderSelectedChips() {
    const sorted = Array.from(selectedDates).sort();
    selectedDateChips.innerHTML = '';
    if (sorted.length === 0) {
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
    const firstOfMonth = new Date(viewYear, viewMonth, 1);
    const startWeekday = firstOfMonth.getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

    calMonthLabel.textContent = firstOfMonth.toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric'
    });

    calGrid.innerHTML = '';

    for (let i = 0; i < startWeekday; i++) {
      const blank = document.createElement('span');
      blank.className = 'cal-day is-blank';
      blank.setAttribute('aria-hidden', 'true');
      calGrid.appendChild(blank);
    }

    for (let day = 1; day <= daysInMonth; day++) {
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
          if (selectedDates.has(iso)) {
            selectedDates.delete(iso);
          } else {
            selectedDates.add(iso);
            dateError.hidden = true;
          }
          renderCalendar();
          renderSelectedChips();
          updateSummary();
        });
      }
      calGrid.appendChild(btn);
    }
  }

  calPrev.addEventListener('click', () => {
    viewMonth -= 1;
    if (viewMonth < 0) {
      viewMonth = 11;
      viewYear -= 1;
    }
    renderCalendar();
  });

  calNext.addEventListener('click', () => {
    viewMonth += 1;
    if (viewMonth > 11) {
      viewMonth = 0;
      viewYear += 1;
    }
    renderCalendar();
  });

  /* ------------------------------------------------------------------------
     5. Live Booking Summary, Validation & Confirmation Dialog
     ------------------------------------------------------------------------ */
  const bookingForm = document.getElementById('bookingForm');
  const eventType = document.getElementById('eventType');
  const venueType = document.getElementById('venueType');
  const venueLocation = document.getElementById('venueLocation');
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
  const confirmClose = document.getElementById('confirmClose');
  const savedInquiries = document.getElementById('savedInquiries');
  const savedInquiryText = document.getElementById('savedInquiryText');

  attachLightDismissFallback(confirmDialog);

  function getSelectedServices() {
    return Array.from(bookingForm.querySelectorAll('input[name="services"]:checked')).map((el) => el.value);
  }

  function updateSummary() {
    const sorted = Array.from(selectedDates).sort();
    sumDates.textContent = sorted.length
      ? sorted.map(formatPrettyDate).join(', ')
      : 'Not selected yet';
    sumEvent.textContent = eventType.value;
    const loc = venueLocation.value.trim();
    sumVenue.textContent = loc ? `${venueType.value} — ${loc}` : venueType.value;
    sumStyle.textContent = videoStyleSelect.value;
    const services = getSelectedServices();
    sumServices.textContent = services.length ? services.join(', ') : 'To be discussed';
  }

  [eventType, venueType, venueLocation].forEach((el) => el.addEventListener('input', updateSummary));
  bookingForm.querySelectorAll('input[name="services"]').forEach((el) => el.addEventListener('change', updateSummary));

  // Sync aria-invalid after user interaction for screen readers
  [clientName, clientPhone].forEach((input) => {
    const syncAria = () => {
      const errId = input.dataset.error;
      const hint = input.id === 'clientPhone' ? 'phone-hint' : '';
      if (!input.validity.valid) {
        input.setAttribute('aria-invalid', 'true');
        input.setAttribute('aria-describedby', [hint, errId].filter(Boolean).join(' '));
      } else {
        input.removeAttribute('aria-invalid');
        if (hint) input.setAttribute('aria-describedby', hint);
        else input.removeAttribute('aria-describedby');
      }
    };
    input.addEventListener('blur', syncAria);
    input.addEventListener('input', () => {
      if (input.hasAttribute('aria-invalid')) syncAria();
    });
  });

  function loadSavedInquiry() {
    try {
      const raw = localStorage.getItem('clickstudio_last_booking');
      if (!raw) return;
      const data = JSON.parse(raw);
      savedInquiries.hidden = false;
      savedInquiryText.textContent = `${data.ref} · ${data.event} on ${data.datesText}`;
    } catch {
      /* ignore storage errors */
    }
  }

  let latestBooking = null;

  function buildIcsContent(booking) {
    const firstIso = booking.dates[0];
    const [y, m, d] = firstIso.split('-');
    const start = `${y}${m}${d}`;
    const nextDate = new Date(Number(y), Number(m) - 1, Number(d) + 1);
    const end = `${nextDate.getFullYear()}${String(nextDate.getMonth() + 1).padStart(2, '0')}${String(nextDate.getDate()).padStart(2, '0')}`;
    const desc = `Click Studio Chishtian Inquiry (${booking.ref})\\nEvent: ${booking.event}\\nVenue: ${booking.venue}\\nVideo Style: ${booking.style}\\nServices: ${booking.services}`;
    return [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Click Studio Chishtian//Booking//EN',
      'BEGIN:VEVENT',
      `UID:${booking.ref}@clickstudio.web.app`,
      `DTSTART;VALUE=DATE:${start}`,
      `DTEND;VALUE=DATE:${end}`,
      `SUMMARY:Click Studio — ${booking.event}`,
      `LOCATION:${booking.venue}`,
      `DESCRIPTION:${desc}`,
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');
  }

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const sortedDates = Array.from(selectedDates).sort();
    if (sortedDates.length === 0) {
      dateError.hidden = false;
      dateError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    if (!bookingForm.checkValidity()) {
      [clientName, clientPhone].forEach((input) => {
        if (!input.validity.valid) {
          input.setAttribute('aria-invalid', 'true');
        }
      });
      bookingForm.reportValidity();
      return;
    }

    const ref = `CS-${String(Math.floor(100 + Math.random() * 900))}`;
    const servicesText = getSelectedServices().join(', ') || 'To be discussed';
    const datesText = sortedDates.map(formatPrettyDate).join(', ');
    const venueFull = venueLocation.value.trim()
      ? `${venueType.value} — ${venueLocation.value.trim()}`
      : venueType.value;

    const message = [
      `Assalam-o-Alaikum Click Studio Chishtian!`,
      `I would like to book and discuss an event:`,
      ``,
      `Ref: ${ref}`,
      `Name: ${clientName.value.trim()}`,
      `Phone: ${clientPhone.value.trim()}`,
      `Date(s): ${datesText}`,
      `Event: ${eventType.value}`,
      `Venue: ${venueFull}`,
      `Video Style: ${videoStyleSelect.value}`,
      `Services: ${servicesText}`,
      notes.value.trim() ? `Notes: ${notes.value.trim()}` : null
    ].filter((line) => line !== null).join('\n');

    latestBooking = {
      ref,
      dates: sortedDates,
      datesText,
      event: eventType.value,
      venue: venueFull,
      style: videoStyleSelect.value,
      services: servicesText,
      message
    };

    try {
      localStorage.setItem('clickstudio_last_booking', JSON.stringify(latestBooking));
      loadSavedInquiry();
    } catch {
      /* ignore storage errors */
    }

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

  confirmClose.addEventListener('click', () => confirmDialog.close());

  // Initialize
  renderCalendar();
  renderSelectedChips();
  updateSummary();
  loadSavedInquiry();
})();
