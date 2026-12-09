(() => {
  if (globalThis.__aryanInlineBookingBooted) return;
  globalThis.__aryanInlineBookingBooted = true;

  const DEFAULT_BOOKING_URL = 'https://calendly.com/aryanbasantani1729/let-s-chat';
  const DEFAULT_IST_HOURS = [
    { h: 19, m: 30 },
    { h: 20, m: 0 },
    { h: 21, m: 0 },
    { h: 23, m: 0 },
  ];

  const COUNTRIES = [
    { code: 'IN', name: 'India', dial: '91', aliases: 'bharat' },
    { code: 'US', name: 'United States', dial: '1', aliases: 'usa america' },
    { code: 'GB', name: 'United Kingdom', dial: '44', aliases: 'uk england britain' },
    { code: 'AE', name: 'United Arab Emirates', dial: '971', aliases: 'uae dubai abu dhabi' },
    { code: 'SG', name: 'Singapore', dial: '65' },
    { code: 'CA', name: 'Canada', dial: '1' },
    { code: 'AU', name: 'Australia', dial: '61' },
    { code: 'DE', name: 'Germany', dial: '49', aliases: 'deutschland' },
    { code: 'FR', name: 'France', dial: '33' },
    { code: 'NL', name: 'Netherlands', dial: '31', aliases: 'holland' },
    { code: 'CH', name: 'Switzerland', dial: '41' },
    { code: 'IE', name: 'Ireland', dial: '353' },
    { code: 'JP', name: 'Japan', dial: '81' },
    { code: 'KR', name: 'South Korea', dial: '82', aliases: 'korea' },
    { code: 'HK', name: 'Hong Kong', dial: '852' },
    { code: 'CN', name: 'China', dial: '86' },
    { code: 'TW', name: 'Taiwan', dial: '886' },
    { code: 'MY', name: 'Malaysia', dial: '60' },
    { code: 'ID', name: 'Indonesia', dial: '62' },
    { code: 'TH', name: 'Thailand', dial: '66' },
    { code: 'VN', name: 'Vietnam', dial: '84' },
    { code: 'PH', name: 'Philippines', dial: '63' },
    { code: 'NZ', name: 'New Zealand', dial: '64' },
    { code: 'SA', name: 'Saudi Arabia', dial: '966', aliases: 'ksa' },
    { code: 'QA', name: 'Qatar', dial: '974' },
    { code: 'KW', name: 'Kuwait', dial: '965' },
    { code: 'OM', name: 'Oman', dial: '968' },
    { code: 'BH', name: 'Bahrain', dial: '973' },
    { code: 'IL', name: 'Israel', dial: '972' },
    { code: 'TR', name: 'Turkey', dial: '90', aliases: 'turkiye' },
    { code: 'ES', name: 'Spain', dial: '34' },
    { code: 'IT', name: 'Italy', dial: '39' },
    { code: 'PT', name: 'Portugal', dial: '351' },
    { code: 'BE', name: 'Belgium', dial: '32' },
    { code: 'AT', name: 'Austria', dial: '43' },
    { code: 'SE', name: 'Sweden', dial: '46' },
    { code: 'NO', name: 'Norway', dial: '47' },
    { code: 'DK', name: 'Denmark', dial: '45' },
    { code: 'FI', name: 'Finland', dial: '358' },
    { code: 'PL', name: 'Poland', dial: '48' },
    { code: 'CZ', name: 'Czechia', dial: '420', aliases: 'czech republic' },
    { code: 'GR', name: 'Greece', dial: '30' },
    { code: 'RO', name: 'Romania', dial: '40' },
    { code: 'HU', name: 'Hungary', dial: '36' },
    { code: 'UA', name: 'Ukraine', dial: '380' },
    { code: 'RU', name: 'Russia', dial: '7' },
    { code: 'BR', name: 'Brazil', dial: '55' },
    { code: 'MX', name: 'Mexico', dial: '52' },
    { code: 'AR', name: 'Argentina', dial: '54' },
    { code: 'CL', name: 'Chile', dial: '56' },
    { code: 'CO', name: 'Colombia', dial: '57' },
    { code: 'PE', name: 'Peru', dial: '51' },
    { code: 'ZA', name: 'South Africa', dial: '27' },
    { code: 'NG', name: 'Nigeria', dial: '234' },
    { code: 'KE', name: 'Kenya', dial: '254' },
    { code: 'EG', name: 'Egypt', dial: '20' },
    { code: 'MA', name: 'Morocco', dial: '212' },
    { code: 'PK', name: 'Pakistan', dial: '92' },
    { code: 'BD', name: 'Bangladesh', dial: '880' },
    { code: 'LK', name: 'Sri Lanka', dial: '94' },
    { code: 'NP', name: 'Nepal', dial: '977' },
    { code: 'LU', name: 'Luxembourg', dial: '352' },
    { code: 'IS', name: 'Iceland', dial: '354' },
    { code: 'EE', name: 'Estonia', dial: '372' },
    { code: 'LV', name: 'Latvia', dial: '371' },
    { code: 'LT', name: 'Lithuania', dial: '370' },
    { code: 'HR', name: 'Croatia', dial: '385' },
    { code: 'RS', name: 'Serbia', dial: '381' },
    { code: 'BG', name: 'Bulgaria', dial: '359' },
    { code: 'SK', name: 'Slovakia', dial: '421' },
    { code: 'SI', name: 'Slovenia', dial: '386' },
  ];

  const COUNTRIES_BY_DIAL_DESC = [...COUNTRIES].sort((a, b) => b.dial.length - a.dial.length);

  function matchCountryByDial(digits, preferred) {
    if (preferred && digits.startsWith(preferred.dial)) {
      const longer = COUNTRIES_BY_DIAL_DESC.find(c => c.dial.length > preferred.dial.length && digits.startsWith(c.dial));
      if (!longer) return preferred;
    }
    return COUNTRIES_BY_DIAL_DESC.find(c => digits.startsWith(c.dial)) || null;
  }

  function parseSmartPhone(raw, selectedCountry) {
    const fallbackCountry = selectedCountry || COUNTRIES[0];
    const trimmed = String(raw || '').trim();
    if (!trimmed) return { ok: true, e164: '', local: '', country: fallbackCountry };

    let compact = trimmed.replace(/[\s().\-/\u00A0]+/g, '');
    if (compact.startsWith('00')) compact = `+${compact.slice(2)}`;

    if (compact.startsWith('+')) {
      const allDigits = compact.slice(1).replace(/\D/g, '');
      if (allDigits.length < 7 || allDigits.length > 15) {
        return { ok: false, error: 'Please enter a valid mobile number (or leave it blank).', country: fallbackCountry };
      }
      const matched = matchCountryByDial(allDigits, fallbackCountry);
      if (matched) {
        let local = allDigits.slice(matched.dial.length).replace(/^0+/, '');
        const total = matched.dial.length + local.length;
        if (local.length < 4 || total < 7 || total > 15) {
          return { ok: false, error: 'Please enter a valid mobile number (or leave it blank).', country: matched };
        }
        return { ok: true, e164: `+${matched.dial}${local}`, local, country: matched };
      }
      return { ok: true, e164: `+${allDigits}`, local: allDigits, country: fallbackCountry };
    }

    let digits = compact.replace(/\D/g, '').replace(/^0+/, '');
    if (!digits) return { ok: true, e164: '', local: '', country: fallbackCountry };

    if (
      digits.startsWith(fallbackCountry.dial) &&
      digits.length - fallbackCountry.dial.length >= 7 &&
      digits.length >= 11
    ) {
      digits = digits.slice(fallbackCountry.dial.length).replace(/^0+/, '');
    }

    const total = fallbackCountry.dial.length + digits.length;
    if (digits.length < 4 || total < 7 || total > 15) {
      return { ok: false, error: 'Please enter a valid mobile number (or leave it blank).', country: fallbackCountry };
    }
    return { ok: true, e164: `+${fallbackCountry.dial}${digits}`, local: digits, country: fallbackCountry };
  }

  function filterCountries(query) {
    const q = String(query || '').trim().toLowerCase();
    if (!q) return COUNTRIES;
    const digitsOnly = q.replace(/^\+/, '');
    return COUNTRIES.filter(c =>
      c.name.toLowerCase().includes(q) ||
      c.code.toLowerCase().includes(q) ||
      (c.aliases && c.aliases.includes(q)) ||
      c.dial.includes(digitsOnly) ||
      `+${c.dial}`.includes(q),
    );
  }

  function detectTimeZone() {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
    } catch {
      return 'UTC';
    }
  }

  function formatTzWithOffset(tz) {
    try {
      const parts = new Intl.DateTimeFormat('en-US', { timeZone: tz, timeZoneName: 'shortOffset' }).formatToParts(new Date());
      const off = parts.find(p => p.type === 'timeZoneName')?.value || '';
      return off ? `${tz} (${off})` : tz;
    } catch {
      return tz;
    }
  }

  function dayKey(y, m, d) {
    return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  }

  function localDayKey(date, tz) {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: tz,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(date);
    const map = Object.fromEntries(parts.map(p => [p.type, p.value]));
    return `${map.year}-${map.month}-${map.day}`;
  }

  const MAX_COMPACT_SLOTS = 8;
  const DAY_PERIODS = [
    { id: 'morning', label: 'Morning', match: h => h < 12 },
    { id: 'afternoon', label: 'Afternoon', match: h => h >= 12 && h < 17 },
    { id: 'evening', label: 'Evening', match: h => h >= 17 },
  ];

  function getSlotHourMinute(date, tz) {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: tz,
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).formatToParts(date);
    const map = Object.fromEntries(parts.map(p => [p.type, p.value]));
    return { hour: Number(map.hour) % 24, minute: Number(map.minute) };
  }

  function formatSlot24(iso, tz) {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: tz,
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).format(new Date(iso));
  }

  function formatDateHeading(key) {
    const [y, m, d] = key.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
    const wd = new Intl.DateTimeFormat('en-GB', { weekday: 'long', timeZone: 'UTC' }).format(dt);
    const mo = new Intl.DateTimeFormat('en-GB', { month: 'long', timeZone: 'UTC' }).format(dt);
    return `${wd} ${d} ${mo}`;
  }

  const ISO_SLOT_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/;

  function normalizeSchedulingUrl(rawUrl, startIso, base) {
    if (rawUrl) {
      try {
        const parsed = new URL(rawUrl);
        parsed.pathname = parsed.pathname.replace(/%3A/gi, ':').replace(/%2B/gi, '+');
        return parsed.href;
      } catch {}
    }
    return ISO_SLOT_RE.test(startIso) ? `${base}/${startIso}` : base;
  }

  function groupSlotsByDay(rawSlots, tz, bookingUrl) {
    const map = new Map();
    const now = Date.now() + 60_000;
    const base = bookingUrl.replace(/\/+$/, '');
    for (const s of rawSlots) {
      const startIso = s.startTime || s.start || s.start_time;
      if (!startIso) continue;
      const ts = Date.parse(startIso);
      if (!Number.isFinite(ts) || ts < now) continue;
      const dt = new Date(ts);
      const lk = localDayKey(dt, tz);
      const { hour, minute } = getSlotHourMinute(dt, tz);
      const list = map.get(lk) || [];
      list.push({
        start: dt.toISOString(),
        rawIso: startIso,
        label: formatSlot24(ts, tz),
        hour,
        minute,
        schedulingUrl: normalizeSchedulingUrl(s.schedulingUrl, startIso, base),
      });
      map.set(lk, list);
    }
    for (const list of map.values()) {
      list.sort((a, b) => Date.parse(a.start) - Date.parse(b.start));
    }
    return map;
  }

  function partitionSlotsByPeriod(slots) {
    return DAY_PERIODS
      .map(p => ({ id: p.id, label: p.label, slots: slots.filter(s => p.match(s.hour)) }))
      .filter(p => p.slots.length > 0);
  }

  function pickCompactSlots(list, selectedSlot, limit = MAX_COMPACT_SLOTS) {
    if (list.length <= limit) return list;
    const major = list.filter(s => s.minute === 0 || s.minute === 30);
    const base = major.length >= 4 ? major.slice(0, limit) : list.slice(0, limit);
    if (selectedSlot && !base.some(s => s.start === selectedSlot.start)) {
      const chosen = list.find(s => s.start === selectedSlot.start);
      if (chosen) {
        return [...base.slice(0, limit - 1), chosen].sort((a, b) => Date.parse(a.start) - Date.parse(b.start));
      }
    }
    return base;
  }

  function buildFallbackSlotsForMonth(year, month, tz, bookingUrl) {
    const raw = [];
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = dayKey(year, month, day);
      for (const { h, m } of DEFAULT_IST_HOURS) {
        const rawIso = `${dateStr}T${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:00+05:30`;
        raw.push({ startTime: rawIso });
      }
    }
    return groupSlotsByDay(raw, tz, bookingUrl);
  }

  function mountInlineBooking() {
    const root = document.querySelector('[data-inline-booking]');
    if (!root || root.dataset.ibBound === 'true') return;
    root.dataset.ibBound = 'true';

    const rawApiBase = (root.dataset.apiBase || '').trim();
    const hasApi = Boolean(rawApiBase);
    const apiBase = rawApiBase === '/' ? '' : rawApiBase.replace(/\/+$/, '');
    const bookingUrl = (root.dataset.bookingUrl || DEFAULT_BOOKING_URL).replace(/\/+$/, '');
    const tz = detectTimeZone();

    let snapshot = null;
    try { snapshot = JSON.parse(root.dataset.snapshot || 'null'); } catch {}

    const prevBtn = root.querySelector('[data-ib-prev]');
    const nextBtn = root.querySelector('[data-ib-next]');
    const monthLabel = root.querySelector('[data-ib-month-label]');
    const daysGrid = root.querySelector('[data-ib-days]');
    const dateHeading = root.querySelector('[data-ib-date-heading]');
    const periodsBox = root.querySelector('[data-ib-periods]');
    const slotsBox = root.querySelector('[data-ib-slots]');
    const slotsToggle = root.querySelector('[data-ib-slots-toggle]');
    const tzEl = root.querySelector('[data-ib-tz]');
    const sourceEl = root.querySelector('[data-ib-source]');
    const form = root.querySelector('[data-ib-form]');
    const cancelBtn = root.querySelector('[data-ib-cancel]');
    const submitBtn = root.querySelector('[data-ib-submit]');
    const errorEl = root.querySelector('[data-ib-error]');
    const confirmedEl = root.querySelector('[data-ib-confirmed]');
    const confirmedText = root.querySelector('[data-ib-confirmed-text]');
    const ccWrap = root.querySelector('[data-ib-cc-wrap]');
    const ccBtn = root.querySelector('[data-ib-cc-btn]');
    const ccLabel = root.querySelector('[data-ib-cc-label]');
    const ccMenu = root.querySelector('[data-ib-cc-menu]');
    const ccSearch = root.querySelector('[data-ib-cc-search]');
    const ccList = root.querySelector('[data-ib-cc-list]');
    const phoneInput = root.querySelector('[data-ib-phone]');

    let selectedCountry = COUNTRIES[0];
    let filteredCountries = COUNTRIES;
    let activeCcIndex = 0;

    function applyCountry(country) {
      selectedCountry = country || COUNTRIES[0];
      if (ccLabel) ccLabel.textContent = `${selectedCountry.code} +${selectedCountry.dial}`;
      if (ccBtn) ccBtn.setAttribute('aria-label', `Country code: ${selectedCountry.name} +${selectedCountry.dial}`);
    }

    function closeCcMenu(returnFocus = false) {
      if (!ccMenu || ccMenu.hidden) return;
      ccMenu.hidden = true;
      ccBtn?.setAttribute('aria-expanded', 'false');
      if (returnFocus) ccBtn?.focus();
    }

    function renderCcOptions() {
      if (!ccList) return;
      ccList.replaceChildren();
      if (!filteredCountries.length) {
        const empty = document.createElement('p');
        empty.className = 'ib-cc-empty';
        empty.textContent = 'No matching country or code.';
        ccList.append(empty);
        return;
      }
      if (activeCcIndex >= filteredCountries.length) activeCcIndex = 0;
      filteredCountries.forEach((c, idx) => {
        const opt = document.createElement('button');
        opt.type = 'button';
        opt.className = 'ib-cc-opt';
        if (idx === activeCcIndex) opt.classList.add('is-active');
        opt.setAttribute('role', 'option');
        opt.setAttribute('aria-selected', String(c.code === selectedCountry.code));
        const nameSpan = document.createElement('span');
        nameSpan.textContent = `${c.name} (${c.code})`;
        const dialSpan = document.createElement('span');
        dialSpan.className = 'ib-cc-opt-dial';
        dialSpan.textContent = `+${c.dial}`;
        opt.append(nameSpan, dialSpan);
        opt.addEventListener('click', () => {
          applyCountry(c);
          closeCcMenu(false);
          phoneInput?.focus();
        });
        ccList.append(opt);
      });
    }

    function openCcMenu() {
      if (!ccMenu) return;
      filteredCountries = COUNTRIES;
      activeCcIndex = Math.max(0, filteredCountries.findIndex(c => c.code === selectedCountry.code));
      if (ccSearch) ccSearch.value = '';
      renderCcOptions();
      ccMenu.hidden = false;
      ccBtn?.setAttribute('aria-expanded', 'true');
      ccSearch?.focus();
    }

    ccBtn?.addEventListener('click', () => {
      if (ccMenu?.hidden) openCcMenu();
      else closeCcMenu(false);
    });

    ccSearch?.addEventListener('input', () => {
      filteredCountries = filterCountries(ccSearch.value);
      activeCcIndex = 0;
      renderCcOptions();
    });

    ccSearch?.addEventListener('keydown', e => {
      if (e.isComposing) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeCcMenu(true);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (filteredCountries.length) {
          activeCcIndex = (activeCcIndex + 1) % filteredCountries.length;
          renderCcOptions();
          ccList?.children[activeCcIndex]?.scrollIntoView({ block: 'nearest' });
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (filteredCountries.length) {
          activeCcIndex = (activeCcIndex - 1 + filteredCountries.length) % filteredCountries.length;
          renderCcOptions();
          ccList?.children[activeCcIndex]?.scrollIntoView({ block: 'nearest' });
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const chosen = filteredCountries[activeCcIndex];
        if (chosen) {
          applyCountry(chosen);
          closeCcMenu(false);
          phoneInput?.focus();
        }
      }
    });

    document.addEventListener('click', e => {
      if (ccMenu && !ccMenu.hidden && ccWrap && e.target instanceof Node && !ccWrap.contains(e.target)) {
        closeCcMenu(false);
      }
    });

    function normalizePhoneField(showError) {
      if (!phoneInput) return { ok: true, e164: '', local: '', country: selectedCountry };
      const parsed = parseSmartPhone(phoneInput.value, selectedCountry);
      if (parsed.ok) {
        applyCountry(parsed.country);
        phoneInput.value = parsed.local;
        phoneInput.removeAttribute('aria-invalid');
        if (errorEl && errorEl.dataset.errorKind === 'phone') {
          errorEl.hidden = true;
          delete errorEl.dataset.errorKind;
        }
      } else if (showError) {
        phoneInput.setAttribute('aria-invalid', 'true');
        if (errorEl) {
          errorEl.textContent = parsed.error;
          errorEl.dataset.errorKind = 'phone';
          errorEl.hidden = false;
        }
      }
      return parsed;
    }

    phoneInput?.addEventListener('input', () => {
      phoneInput.removeAttribute('aria-invalid');
      if (errorEl && errorEl.dataset.errorKind === 'phone') {
        errorEl.hidden = true;
        delete errorEl.dataset.errorKind;
      }
    });

    phoneInput?.addEventListener('paste', () => {
      setTimeout(() => normalizePhoneField(false), 0);
    });

    phoneInput?.addEventListener('blur', () => {
      if (phoneInput.value.trim()) normalizePhoneField(true);
    });

    applyCountry(COUNTRIES[0]);

    if (tzEl) tzEl.textContent = formatTzWithOffset(tz);

    const today = new Date();
    const todayKey = localDayKey(today, tz);
    let viewYear = today.getFullYear();
    let viewMonth = today.getMonth();
    let selectedDay = '';
    let selectedSlot = null;
    let selectedPeriod = '';
    let slotsExpanded = false;
    let bookingMode = 'fallback'; // 'native' | 'public-slots' | 'snapshot' | 'fallback'
    let slotsByDay = new Map();

    function pickDefaultDay() {
      const prefix = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}`;
      const sorted = [...slotsByDay.keys()].filter(k => k.startsWith(prefix)).sort();
      if (selectedDay && slotsByDay.has(selectedDay) && selectedDay.startsWith(prefix)) return;
      selectedDay = sorted[0] || '';
      selectedSlot = null;
      selectedPeriod = '';
      slotsExpanded = false;
      if (form) form.hidden = true;
    }

    function updateSourceBadge() {
      if (!sourceEl) return;
      if (bookingMode === 'native' || bookingMode === 'public-slots') {
        sourceEl.textContent = 'LIVE AVAILABILITY · CALENDLY';
        sourceEl.hidden = false;
      } else if (bookingMode === 'snapshot') {
        sourceEl.textContent = 'SYNCED WITH CALENDLY';
        sourceEl.hidden = false;
      } else {
        sourceEl.hidden = true;
      }
    }

    function renderSlots() {
      if (!slotsBox) return;
      slotsBox.replaceChildren();
      if (!selectedDay) {
        if (periodsBox) {
          periodsBox.replaceChildren();
          periodsBox.hidden = true;
        }
        if (slotsToggle) slotsToggle.hidden = true;
        if (dateHeading) dateHeading.textContent = 'No open times this month';
        const empty = document.createElement('p');
        empty.className = 'ib-empty';
        empty.textContent = 'Try the next month with → above.';
        slotsBox.append(empty);
        return;
      }

      if (dateHeading) dateHeading.textContent = formatDateHeading(selectedDay);
      const slots = slotsByDay.get(selectedDay) || [];
      if (!slots.length) {
        if (periodsBox) {
          periodsBox.replaceChildren();
          periodsBox.hidden = true;
        }
        if (slotsToggle) slotsToggle.hidden = true;
        const empty = document.createElement('p');
        empty.className = 'ib-empty';
        empty.textContent = 'No open slots on this date.';
        slotsBox.append(empty);
        return;
      }

      const periods = partitionSlotsByPeriod(slots);
      const showTabs = slots.length > MAX_COMPACT_SLOTS && periods.length > 1;
      let activeSlots = slots;
      let activeLabel = '';

      if (showTabs) {
        if (!selectedPeriod || !periods.some(p => p.id === selectedPeriod)) {
          selectedPeriod = periods.some(p => p.id === 'afternoon') ? 'afternoon' : periods[0].id;
        }
        if (periodsBox) {
          periodsBox.replaceChildren();
          periods.forEach(p => {
            const tab = document.createElement('button');
            tab.type = 'button';
            tab.className = 'ib-period-btn';
            tab.dataset.ibPeriod = p.id;
            tab.setAttribute('aria-pressed', String(p.id === selectedPeriod));
            tab.textContent = p.label;
            tab.addEventListener('click', () => {
              if (selectedPeriod === p.id) return;
              selectedPeriod = p.id;
              slotsExpanded = false;
              selectedSlot = null;
              if (form) form.hidden = true;
              if (confirmedEl) confirmedEl.hidden = true;
              if (errorEl) errorEl.hidden = true;
              window.AryanStation?.pulse?.('switch');
              renderSlots();
              periodsBox?.querySelector(`[data-ib-period="${p.id}"]`)?.focus();
            });
            periodsBox.append(tab);
          });
          periodsBox.hidden = false;
        }
        const activeGroup = periods.find(p => p.id === selectedPeriod) || periods[0];
        activeSlots = activeGroup.slots;
        activeLabel = activeGroup.label.toLowerCase();
      } else {
        selectedPeriod = '';
        if (periodsBox) {
          periodsBox.replaceChildren();
          periodsBox.hidden = true;
        }
      }

      const visibleSlots = slotsExpanded
        ? activeSlots
        : pickCompactSlots(activeSlots, selectedSlot, MAX_COMPACT_SLOTS);

      visibleSlots.forEach(slot => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ib-slot-btn';
        btn.setAttribute('role', 'option');
        btn.setAttribute('aria-selected', String(selectedSlot?.start === slot.start));
        btn.textContent = slot.label;
        btn.addEventListener('click', () => {
          selectedSlot = slot;
          window.AryanStation?.pulse?.('detent');
          renderSlots();
          if (confirmedEl) confirmedEl.hidden = true;
          if (errorEl) errorEl.hidden = true;
          if (form) {
            form.hidden = false;
            form.querySelector('input[name="name"]')?.focus();
          }
          if (submitBtn) {
            submitBtn.textContent = bookingMode === 'native'
              ? `Confirm ${slot.label}`
              : `Continue to confirm ${slot.label}`;
          }
        });
        slotsBox.append(btn);
      });

      if (slotsToggle) {
        if (activeSlots.length > MAX_COMPACT_SLOTS) {
          slotsToggle.hidden = false;
          slotsToggle.setAttribute('aria-expanded', String(slotsExpanded));
          if (slotsExpanded) {
            slotsToggle.textContent = 'Show fewer times';
          } else {
            const more = activeSlots.length - visibleSlots.length;
            slotsToggle.textContent = activeLabel
              ? `Show all ${activeSlots.length} ${activeLabel} times (+${more})`
              : `Show all ${activeSlots.length} times (+${more})`;
          }
        } else {
          slotsToggle.hidden = true;
        }
      }
    }

    slotsToggle?.addEventListener('click', () => {
      slotsExpanded = !slotsExpanded;
      window.AryanStation?.pulse?.('detent');
      renderSlots();
    });

    function renderMonth() {
      if (!daysGrid) return;
      const monthDt = new Date(Date.UTC(viewYear, viewMonth, 1, 12, 0, 0));
      if (monthLabel) {
        monthLabel.textContent = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(monthDt);
      }

      const firstDow = (new Date(viewYear, viewMonth, 1).getDay() + 6) % 7;
      const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
      daysGrid.replaceChildren();

      for (let i = 0; i < firstDow; i++) {
        const pad = document.createElement('span');
        pad.className = 'ib-day-pad';
        pad.setAttribute('aria-hidden', 'true');
        daysGrid.append(pad);
      }

      for (let d = 1; d <= daysInMonth; d++) {
        const key = dayKey(viewYear, viewMonth, d);
        const hasSlots = (slotsByDay.get(key) || []).length > 0;
        const isPast = key < todayKey;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ib-day-btn';
        if (key === selectedDay) btn.classList.add('is-selected');
        if (key === todayKey) btn.classList.add('is-today');
        btn.textContent = String(d);
        btn.disabled = isPast || !hasSlots;
        btn.setAttribute('aria-pressed', String(key === selectedDay));
        btn.setAttribute('aria-label', `${formatDateHeading(key)}${hasSlots ? ', available' : ', unavailable'}`);
        btn.addEventListener('click', () => {
          selectedDay = key;
          selectedSlot = null;
          selectedPeriod = '';
          slotsExpanded = false;
          if (form) form.hidden = true;
          if (confirmedEl) confirmedEl.hidden = true;
          window.AryanStation?.pulse?.('switch');
          renderMonth();
          renderSlots();
        });
        daysGrid.append(btn);
      }

      const isCurrentMonth = viewYear === today.getFullYear() && viewMonth === today.getMonth();
      if (prevBtn) prevBtn.disabled = isCurrentMonth;
    }

    async function loadMonth() {
      const monthPrefix = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}`;
      bookingMode = 'fallback';
      slotsByDay = new Map();

      // 1. Live Worker availability (supports both paid native API AND free public Calendly slot proxy!)
      if (hasApi) {
        try {
          const startDate = new Date(viewYear, viewMonth, 1);
          const endDate = new Date(viewYear, viewMonth + 1, 0);
          const url = new URL(`${apiBase}/booking/availability`, window.location.origin);
          url.searchParams.set('start', dayKey(startDate.getFullYear(), startDate.getMonth(), startDate.getDate()));
          url.searchParams.set('end', dayKey(endDate.getFullYear(), endDate.getMonth(), endDate.getDate()));
          url.searchParams.set('timezone', tz);
          url.searchParams.set('public', '1');
          const res = await fetch(url.href, { signal: AbortSignal.timeout(7000) });
          if (res.ok) {
            const payload = await res.json();
            if ((payload.mode === 'native' || payload.mode === 'public-slots') && Array.isArray(payload.slots)) {
              bookingMode = payload.mode;
              slotsByDay = groupSlotsByDay(payload.slots, tz, payload.fallbackUrl || bookingUrl);
              updateSourceBadge();
              pickDefaultDay();
              renderMonth();
              renderSlots();
              return;
            }
          }
        } catch {}
      }

      // 2. Real Calendly snapshot synced via GitHub Pro Actions (scripts/sync-calendly.mjs)
      if (snapshot && Array.isArray(snapshot.slots) && snapshot.slots.length) {
        const snapMap = groupSlotsByDay(snapshot.slots, tz, snapshot.bookingUrl || bookingUrl);
        const hasMonthSlots = [...snapMap.keys()].some(k => k.startsWith(monthPrefix));
        if (hasMonthSlots) {
          bookingMode = 'snapshot';
          slotsByDay = snapMap;
          updateSourceBadge();
          pickDefaultDay();
          renderMonth();
          renderSlots();
          return;
        }
      }

      // 3. Graceful fallback schedule (pre-fills exact date & visitor info straight into Calendly)
      slotsByDay = buildFallbackSlotsForMonth(viewYear, viewMonth, tz, bookingUrl);
      updateSourceBadge();
      pickDefaultDay();
      renderMonth();
      renderSlots();
    }

    prevBtn?.addEventListener('click', () => {
      if (viewYear === today.getFullYear() && viewMonth === today.getMonth()) return;
      viewMonth -= 1;
      if (viewMonth < 0) { viewMonth = 11; viewYear -= 1; }
      selectedDay = '';
      selectedSlot = null;
      selectedPeriod = '';
      slotsExpanded = false;
      if (form) form.hidden = true;
      if (confirmedEl) confirmedEl.hidden = true;
      if (errorEl) errorEl.hidden = true;
      window.AryanStation?.pulse?.('switch');
      loadMonth();
    });

    nextBtn?.addEventListener('click', () => {
      viewMonth += 1;
      if (viewMonth > 11) { viewMonth = 0; viewYear += 1; }
      selectedDay = '';
      selectedSlot = null;
      selectedPeriod = '';
      slotsExpanded = false;
      if (form) form.hidden = true;
      if (confirmedEl) confirmedEl.hidden = true;
      if (errorEl) errorEl.hidden = true;
      window.AryanStation?.pulse?.('switch');
      loadMonth();
    });

    cancelBtn?.addEventListener('click', () => {
      selectedSlot = null;
      if (form) form.hidden = true;
      renderSlots();
    });

    form?.addEventListener('submit', async e => {
      e.preventDefault();
      if (!selectedSlot) return;
      const fd = new FormData(form);
      const name = String(fd.get('name') || '').trim();
      const email = String(fd.get('email') || '').trim();
      const note = String(fd.get('note') || '').trim();

      if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (errorEl) {
          errorEl.textContent = 'Please enter your name and a valid email address.';
          errorEl.dataset.errorKind = 'identity';
          errorEl.hidden = false;
        }
        return;
      }

      const parsedPhone = normalizePhoneField(true);
      if (!parsedPhone.ok) {
        phoneInput?.focus();
        return;
      }
      const phone = parsedPhone.e164;
      if (errorEl) {
        errorEl.hidden = true;
        delete errorEl.dataset.errorKind;
      }

      if (bookingMode === 'native' && hasApi) {
        if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = 'Booking…'; }
        try {
          const res = await fetch(`${apiBase}/booking/create`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ startTime: selectedSlot.start, name, email, note, timezone: tz }),
          });
          const data = await res.json();
          if (!res.ok) throw new Error(data.error || 'Could not confirm slot');
          form.hidden = true;
          if (confirmedEl && confirmedText) {
            confirmedText.textContent = `Booked for ${formatDateHeading(selectedDay)} at ${selectedSlot.label}. Calendar invite sent to ${email}.`;
            confirmedEl.hidden = false;
          }
          window.AryanStation?.pulse?.('mode');
        } catch (err) {
          if (errorEl) {
            errorEl.textContent = err instanceof Error ? err.message : 'Unable to book this slot right now.';
            errorEl.hidden = false;
          }
        } finally {
          if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = `Confirm ${selectedSlot.label}`; }
        }
        return;
      }

      // Calendly Free handoff: jump directly to exact slot (when live/synced) or exact date,
      // passing BOTH URL params AND Calendly.initInlineWidget prefill object so zero fields are re-typed!
      try {
        const directBase = (bookingMode === 'public-slots' || bookingMode === 'snapshot') && selectedSlot.schedulingUrl
          ? selectedSlot.schedulingUrl
          : bookingUrl;
        const target = new URL(directBase);
        target.searchParams.set('month', selectedDay.slice(0, 7));
        target.searchParams.set('date', selectedDay);
        target.searchParams.set('name', name);
        target.searchParams.set('email', email);
        if (note) target.searchParams.set('a1', note);
        if (phone) target.searchParams.set('a2', phone);
        window.AryanStation?.pulse?.('mode');
        if (window.AryanBooking?.open) {
          window.AryanBooking.open(target.href, { name, email, phone, note });
        } else {
          window.open(target.href, '_blank', 'noopener,noreferrer');
        }
      } catch {
        window.open(bookingUrl, '_blank', 'noopener,noreferrer');
      }
    });

    loadMonth();
  }

  document.addEventListener('astro:page-load', mountInlineBooking);
  mountInlineBooking();
})();
