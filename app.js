(function () {
  const D = window.ERPL_DATA;

  const state = {
    view: "dashboard",
    selectedLeadId: "L-201",
    leadViewMode: "Pipeline",
    leadSourceFilter: "All",
    leadExecFilter: "Everyone",
    leadProjectFilter: "Grand City",
    timelineTab: "Note",
    timelineFilter: "All",
    selectedProject: "The Grand City",
    selectedPlot: { block: "B", code: "B114", status: "available" },
    propViewMode: "Map",
    visitExecFilter: "All",
    dealFilter: "All",
    selectedDealId: "D-1042",
    revRange: "Month",
    customerFilter: "All"
  };

  const viewMeta = {
    dashboard: { title: "Good morning, Nikhil", sub: "Saturday, 5 December · Here’s what’s happening across ERPL today" },
    leads: { title: "Leads", sub: "386 active leads · ₹42.6 Cr pipeline value" },
    "lead-detail": { title: "Lead detail", sub: "Rohit Malhotra · Referral · Plot B-114" },
    properties: { title: "Properties", sub: D.projects[0].subtitle },
    visits: { title: "Site visits", sub: "Week of 30 Nov – 6 Dec 2026 · 17 visits scheduled" },
    deals: { title: "Deals & payments", sub: "27 deals this month · ₹1.9 Cr pending collection" },
    customers: { title: "Customers & comms", sub: "Buyers, sellers, tenants & omnichannel communication templates" },
    reports: { title: "Reports & analytics", sub: "Sales conversion, lead sources & executive performance · Dec 2026" },
    documents: { title: "Document vault", sub: "Plot documents, customer KYC, booking receipts & sale agreements" },
    settings: { title: "Team, web enquiries & settings", sub: "Roles, auto-capture rules, custom statuses & audit log" }
  };

  const $ = (sel) => document.querySelector(sel);

  function showToast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  function navigate(view) {
    state.view = view;
    document.querySelectorAll(".nav-item, .mbn-item").forEach((btn) => {
      const target = btn.dataset.view;
      btn.classList.toggle("active", target === view || (view === "lead-detail" && target === "leads"));
    });
    closeSidebar();
    render();
  }

  function openSidebar() {
    $("#sidebar")?.classList.add("open");
    $("#sidebar-backdrop")?.classList.add("open");
  }

  function closeSidebar() {
    $("#sidebar")?.classList.remove("open");
    $("#sidebar-backdrop")?.classList.remove("open");
  }

  function renderTopbar() {
    let meta = viewMeta[state.view] || viewMeta.dashboard;
    if (state.view === "properties") {
      const proj = D.projects.find((p) => p.name === state.selectedProject) || D.projects[0];
      meta = { title: "Properties", sub: proj.subtitle };
    }
    if (state.view === "lead-detail") {
      const lead = D.leads.find((l) => l.id === state.selectedLeadId) || D.leads[4];
      meta = { title: lead.name, sub: `${lead.source} · ${lead.plot} · Assigned to ${lead.execName}` };
    }
    $("#topbar-title").textContent = meta.title;
    $("#topbar-sub").textContent = meta.sub;
  }

  function renderDashboard() {
    const revData = state.revRange === "Week"
      ? { headline: "₹1.4 Cr", delta: "↑ 9.1% vs last wk", labels: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"], sales: [35,52,44,68,74,82,60], coll: [22,38,31,49,54,61,45] }
      : state.revRange === "Year"
      ? { headline: "₹38.6 Cr", delta: "↑ 24.8% YoY", labels: ["2021","2022","2023","2024","2025","2026"], sales: [28,39,51,64,78,94], coll: [21,30,41,52,65,80] }
      : { headline: "₹5.1 Cr", delta: "↑ 16.4% vs Nov", labels: ["Jun","Jul","Aug","Sep","Oct","Nov","Dec"], sales: [34,42,38,56,64,74,90], coll: [24,31,29,44,49,58,72] };

    const stages = [
      { name: "New enquiry", count: 142, pct: 100, color: "#2563EB" },
      { name: "Contacted", count: 96, pct: 68, color: "#7C3AED" },
      { name: "Site visit", count: 64, pct: 45, color: "#D97706" },
      { name: "Negotiation", count: 38, pct: 27, color: "#E0B04A" },
      { name: "Booked", count: 27, pct: 19, color: "#16A34A" }
    ];

    const followUps = [
      { id: "L-201", initials: "RM", bg: "#FBF3DD", col: "#A8761B", name: "Rohit Malhotra", desc: "Call · Payment plan, B-114", badge: "Overdue", badgeCls: "badge-red" },
      { id: "L-101", initials: "SK", bg: "#FEF3E0", col: "#D97706", name: "Sneha Kapoor", desc: "WhatsApp · Send brochure", badge: "2:00 PM", badgeCls: "badge-gray" },
      { id: "L-202", initials: "VC", bg: "#E8F0FE", col: "#2563EB", name: "Vikram Chauhan", desc: "Confirm site visit", badge: "4:30 PM", badgeCls: "badge-gray" },
      { id: "L-203", initials: "NB", bg: "#F1EAFF", col: "#7C3AED", name: "Neha Bansal", desc: "Token follow-up", badge: "5:15 PM", badgeCls: "badge-gray" }
    ];

    const upcoming = [
      { day: "SUN", num: "06", today: true, name: "Pooja Mehra", meta: "Grand City · Plot A-27", time: "11:00 AM" },
      { day: "MON", num: "07", today: false, name: "Deepak Yadav", meta: "Grand City · Plot C-08", time: "3:30 PM" },
      { day: "TUE", num: "08", today: false, name: "Kavita Rawat", meta: "ERPL Residency · R-14", time: "10:00 AM" }
    ];

    const activities = [
      { dot: "#16A34A", title: "Priya closed deal D-1042", sub: "₹51 L · Grand City B-102", time: "12m" },
      { dot: "#2563EB", title: "Arun logged a call with Neha", sub: "Interested in corner plot", time: "28m" },
      { dot: "#E0B04A", title: "12 leads imported from 99acres", sub: "Auto-deduped · 3 skipped", time: "1h" },
      { dot: "#7C3AED", title: "₹4.5 L received · D-1038", sub: "Receipt generated", time: "2h" },
      { dot: "#D97706", title: "Site visit booked by Meera", sub: "Sun 11:00 · Plot A-27", time: "3h" }
    ];

    return `
      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-top">
            <div class="kpi-icon" style="background:#E8F0FE;color:#2563EB">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4"/></svg>
            </div>
            <span class="badge badge-green">↑ 18 this week</span>
          </div>
          <div>
            <div class="kpi-value">1,248</div>
            <div class="kpi-label">Total properties</div>
          </div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top">
            <div class="kpi-icon" style="background:#F1EAFF;color:#7C3AED">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            </div>
            <span class="badge badge-green">↑ 42 new today</span>
          </div>
          <div>
            <div class="kpi-value">${386 + (D.leads.length - 17)}</div>
            <div class="kpi-label">Active leads</div>
          </div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top">
            <div class="kpi-icon" style="background:#FBF3DD;color:#A8761B">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
            </div>
            <span class="badge badge-gold">67% of target</span>
          </div>
          <div>
            <div class="kpi-value">27 / 40</div>
            <div class="kpi-label">Deals closed · Dec</div>
          </div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top">
            <div class="kpi-icon" style="background:#E8F7EE;color:#16A34A">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 3h12M6 8h12M6 13l8.5 8M6 13h3a4 4 0 0 0 0-8"/></svg>
            </div>
            <span class="badge badge-amber">₹1.9 Cr pending</span>
          </div>
          <div>
            <div class="kpi-value">₹8.4 Cr</div>
            <div class="kpi-label">Revenue collected</div>
          </div>
        </div>
      </div>

      <div class="dash-mid-grid">
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Revenue & collections</div>
              <div class="card-sub">Sales value vs. cash collected · Jun – Dec 2026</div>
            </div>
            <div class="segmented">
              ${["Week","Month","Year"].map((r) => `<button class="seg-btn ${state.revRange === r ? "active" : ""}" data-rev-range="${r}">${r}</button>`).join("")}
            </div>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;flex-wrap:wrap;gap:10px;">
            <div style="display:flex;align-items:center;gap:10px;">
              <span style="font-size:26px;font-weight:700;color:var(--text-primary)">${revData.headline}</span>
              <span class="badge badge-green">${revData.delta}</span>
            </div>
            <div style="display:flex;align-items:center;gap:16px;font-size:12px;color:var(--text-secondary);">
              <span style="display:inline-flex;align-items:center;gap:6px;"><span class="dot" style="background:#0F1B3D"></span>Sales</span>
              <span style="display:inline-flex;align-items:center;gap:6px;"><span class="dot" style="background:#E0B04A"></span>Collected</span>
            </div>
          </div>
          <div style="display:flex;align-items:flex-end;gap:14px;height:185px;padding:12px 6px 4px;border-bottom:1px solid var(--border);">
            <div style="display:flex;flex-direction:column;justify-content:space-between;height:100%;font-size:11px;color:var(--text-muted);padding-bottom:22px;">
              <span>₹6Cr</span><span>₹4Cr</span><span>₹2Cr</span><span>0</span>
            </div>
            <div style="flex:1;display:grid;grid-template-columns:repeat(${revData.labels.length},1fr);gap:12px;align-items:end;height:100%;">
              ${revData.labels.map((lbl, i) => `
                <div style="display:flex;flex-direction:column;align-items:center;gap:8px;height:100%;justify-content:flex-end;">
                  <div style="display:flex;align-items:flex-end;gap:4px;height:138px;width:100%;justify-content:center;">
                    <div title="Sales" style="width:14px;height:${revData.sales[i]}%;background:#0F1B3D;border-radius:5px 5px 0 0;transition:height .25s"></div>
                    <div title="Collected" style="width:14px;height:${revData.coll[i]}%;background:#E0B04A;border-radius:5px 5px 0 0;transition:height .25s"></div>
                  </div>
                  <span style="font-size:11px;color:var(--text-secondary);font-weight:500;">${lbl}</span>
                </div>
              `).join("")}
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Lead pipeline</div>
              <div class="card-sub">386 active · ₹42.6 Cr value</div>
            </div>
            <button class="btn-outline" onclick="window.ERPL_NAV('leads')">Open board →</button>
          </div>
          <div>
            ${stages.map((s) => `
              <div class="funnel-row">
                <div class="funnel-meta">
                  <span>${s.name}</span>
                  <span style="font-weight:700;">${s.count}</span>
                </div>
                <div class="funnel-track">
                  <div class="funnel-fill" style="width:${s.pct}%;background:${s.color};"></div>
                </div>
              </div>
            `).join("")}
          </div>
          <div style="margin-top:14px;padding:10px 12px;border-radius:10px;background:var(--success-bg);color:var(--success);font-size:12px;font-weight:500;">
            Lead → booking conversion is <strong>7.0%</strong>, up 1.2 pts
          </div>
        </div>
      </div>

      <div class="dash-bot-grid">
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Follow-ups due today</div>
              <div class="card-sub">6 tasks · 1 overdue</div>
            </div>
            <span class="badge badge-amber">6</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            ${followUps.map((f) => `
              <div class="task-item" style="cursor:pointer" data-open-lead="${f.id}">
                <div class="avatar avatar-34" style="background:${f.bg};color:${f.col}">${f.initials}</div>
                <div style="flex:1;min-width:0;">
                  <div style="font-weight:600;color:var(--text-primary);">${f.name}</div>
                  <div style="font-size:11.5px;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${f.desc}</div>
                </div>
                <span class="badge ${f.badgeCls}">${f.badge}</span>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Upcoming site visits</div>
              <div class="card-sub">Next 3 days</div>
            </div>
            <button class="btn-outline" onclick="window.ERPL_NAV('visits')">Calendar</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${upcoming.map((u) => `
              <div class="visit-item" onclick="window.ERPL_NAV('visits')" style="cursor:pointer">
                <div class="date-pill ${u.today ? "today" : ""}">
                  <span class="date-pill-day">${u.day}</span>
                  <span class="date-pill-num">${u.num}</span>
                </div>
                <div style="flex:1;min-width:0;">
                  <div style="font-weight:600;">${u.name}</div>
                  <div style="font-size:11.5px;color:var(--text-secondary);">${u.meta}</div>
                </div>
                <span style="font-size:11.5px;font-weight:600;color:var(--text-secondary);">${u.time}</span>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Team activity</div>
              <div class="card-sub">Real-time updates</div>
            </div>
            <span class="badge badge-green">● Live</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            ${activities.map((a) => `
              <div class="activity-item">
                <span class="dot" style="background:${a.dot};width:9px;height:9px;"></span>
                <div style="flex:1;min-width:0;">
                  <div style="font-weight:500;font-size:12.5px;">${a.title}</div>
                  <div style="font-size:11.5px;color:var(--text-secondary);">${a.sub}</div>
                </div>
                <span style="font-size:11px;color:var(--text-muted);">${a.time}</span>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;
  }

  function renderLeads() {
    const filtered = D.leads.filter((l) => {
      if (state.leadSourceFilter !== "All" && l.source !== state.leadSourceFilter) return false;
      if (state.leadExecFilter !== "Everyone" && l.execName !== state.leadExecFilter) return false;
      if (state.leadProjectFilter !== "All" && l.project !== state.leadProjectFilter) return false;
      return true;
    });

    const stages = ["New enquiry", "Contacted", "Site visit", "Negotiation", "Booked"];

    const tempBadge = (temp) => {
      if (temp === "Hot") return "badge-red";
      if (temp === "Warm") return "badge-amber";
      return "badge-blue";
    };

    const body = state.leadViewMode === "List"
      ? `
        <div class="card">
          <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr><th>LEAD</th><th>SOURCE</th><th>PREFERRED PLOT</th><th>BUDGET</th><th>TEMP</th><th>STAGE</th><th>FOLLOW-UP</th></tr>
            </thead>
            <tbody>
              ${filtered.map((l) => `
                <tr class="deal-row" data-open-lead="${l.id}">
                  <td>
                    <div style="display:flex;align-items:center;gap:10px;">
                      <div class="avatar avatar-32" style="background:${l.avatarBg};color:${l.avatarColor}">${l.initials}</div>
                      <div><div style="font-weight:600;">${l.name}</div><div style="font-size:11px;color:var(--text-secondary)">${l.phone}</div></div>
                    </div>
                  </td>
                  <td>${l.source}</td>
                  <td>${l.plot}</td>
                  <td><span class="badge badge-gold">${l.budget}</span></td>
                  <td><span class="badge ${tempBadge(l.temp)}">${l.temp}</span></td>
                  <td><span class="badge badge-navy">${l.stage}</span></td>
                  <td style="color:${l.overdue ? "var(--danger)" : "var(--text-secondary)"};font-weight:500;">${l.time}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
          </div>
        </div>
      `
      : `
        <div class="kanban-board">
          ${stages.map((st) => {
            const colLeads = filtered.filter((l) => l.stage === st);
            const meta = D.stageCounts[st];
            const displayCount = state.leadSourceFilter === "All" && state.leadExecFilter === "Everyone" ? meta.total : colLeads.length;
            return `
              <div class="kanban-col">
                <div class="kanban-col-head">
                  <span class="dot" style="background:${meta.color}"></span>
                  <span style="font-weight:600;font-size:13px;">${st}</span>
                  <span class="col-count">${displayCount}</span>
                  <button style="margin-left:auto;color:var(--text-secondary);font-size:16px;font-weight:600;" data-open-modal="new-lead" title="Add lead to ${st}">+</button>
                </div>
                ${colLeads.map((l) => `
                  <div class="lead-card ${l.featured ? "featured" : ""}" data-open-lead="${l.id}">
                    <div style="display:flex;align-items:center;gap:8px;">
                      <div class="avatar avatar-32" style="background:${l.avatarBg};color:${l.avatarColor}">${l.initials}</div>
                      <div style="min-width:0;">
                        <div style="font-weight:600;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${l.name}</div>
                        <div style="font-size:11px;color:var(--text-secondary);">${l.source}</div>
                      </div>
                    </div>
                    <div style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--text-secondary);">
                      <span>📍</span><span>${l.plot}</span>
                    </div>
                    <div style="display:flex;align-items:center;gap:6px;">
                      <span class="badge badge-gold">${l.budget}</span>
                      <span class="badge ${tempBadge(l.temp)}">${l.temp}</span>
                    </div>
                    <div class="lead-card-divider"></div>
                    <div class="lead-card-foot">
                      <div class="avatar avatar-22" style="background:#E8F7EE;color:#16A34A">${l.exec}</div>
                      <span style="color:${l.overdue ? "var(--danger)" : "var(--text-secondary)"};font-weight:500;">🕒 ${l.time}</span>
                    </div>
                  </div>
                `).join("")}
              </div>
            `;
          }).join("")}
        </div>
      `;

    return `
      <div class="toolbar">
        <div class="filter-group">
          <div class="segmented">
            ${["Pipeline","List"].map((m) => `<button class="seg-btn ${state.leadViewMode === m ? "active" : ""}" data-lead-view="${m}">${m}</button>`).join("")}
          </div>
          <div class="filter-pill">Source:
            <select id="lead-source-filter">
              ${["All","Referral","99acres","Website","Facebook"].map((o) => `<option ${state.leadSourceFilter === o ? "selected" : ""}>${o}</option>`).join("")}
            </select>
          </div>
          <div class="filter-pill">Assigned:
            <select id="lead-exec-filter">
              ${["Everyone","Priya N.","Meera S.","Arun K."].map((o) => `<option ${state.leadExecFilter === o ? "selected" : ""}>${o}</option>`).join("")}
            </select>
          </div>
          <div class="filter-pill">Project:
            <select id="lead-project-filter">
              ${["Grand City","ERPL Residency","All"].map((o) => `<option ${state.leadProjectFilter === o ? "selected" : ""}>${o}</option>`).join("")}
            </select>
          </div>
        </div>
        <div style="display:flex;gap:8px;">
          <button class="btn-outline" id="btn-import-leads">Import</button>
          <button class="btn-outline" onclick="window.ERPL_NAV('lead-detail')">Open Rohit Malhotra</button>
        </div>
      </div>
      ${body}
    `;
  }

  function renderLeadDetail() {
    const lead = D.leads.find((l) => l.id === state.selectedLeadId) || D.leads[4];
    const events = D.leadTimeline.filter((e) => {
      if (state.timelineFilter === "All") return true;
      if (state.timelineFilter === "Calls") return e.type === "call";
      if (state.timelineFilter === "Visits") return e.type === "visit";
      if (state.timelineFilter === "Notes") return e.type === "note";
      return true;
    });

    const dashOffset = Math.round(238.76 * (1 - (lead.score || 86) / 100));

    return `
      <div>
        <button class="btn-outline" onclick="window.ERPL_NAV('leads')">← Back to Leads Pipeline</button>
      </div>
      <div class="lead-detail-grid">
        <div class="card" style="display:flex;flex-direction:column;gap:16px;">
          <div style="display:flex;align-items:center;gap:12px;">
            <div class="avatar avatar-48" style="background:${lead.avatarBg};color:${lead.avatarColor}">${lead.initials}</div>
            <div>
              <div style="font-size:17px;font-weight:700;">${lead.name}</div>
              <div style="font-size:12px;color:var(--text-secondary);">${lead.source} · ${lead.stage}</div>
            </div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <span class="badge badge-red">${lead.temp}</span>
            <span class="badge badge-gold">${lead.budget}</span>
            <span class="badge badge-navy">East-facing</span>
          </div>
          <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;">
            <button class="btn-outline" data-toast="Calling ${lead.phone}…">📞 Call</button>
            <button class="btn-outline" data-toast="Opening WhatsApp chat with ${lead.name}…">💬 WhatsApp</button>
            <button class="btn-outline" data-toast="Drafting email to ${lead.email}…">✉️ Email</button>
            <button class="btn-gold" style="height:36px;" onclick="window.ERPL_NAV('visits')">📅 Visit</button>
          </div>
          <div class="lead-card-divider"></div>
          <div style="display:flex;flex-direction:column;gap:10px;font-size:12.5px;">
            <div><span style="color:var(--text-muted);display:block;font-size:11px;">PHONE</span><strong>${lead.phone}</strong></div>
            <div><span style="color:var(--text-muted);display:block;font-size:11px;">EMAIL</span><strong>${lead.email}</strong></div>
            <div><span style="color:var(--text-muted);display:block;font-size:11px;">PREFERRED PLOT</span><strong>${lead.plot} (${lead.project})</strong></div>
            <div><span style="color:var(--text-muted);display:block;font-size:11px;">ASSIGNED TO</span><strong>${lead.execName}</strong></div>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:16px;">
          <div class="card" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              ${["Note","Call log","WhatsApp","Email"].map((t) => `
                <button class="seg-btn ${state.timelineTab === t ? "active" : ""}" style="${state.timelineTab === t ? "background:var(--navy-900);color:var(--white);" : "background:var(--ivory-bg);"}" data-tl-tab="${t}">${t}</button>
              `).join("")}
            </div>
            <textarea id="composer-input" class="field-textarea" rows="3" placeholder="Write a ${state.timelineTab.toLowerCase()}, log a call or @mention a teammate…"></textarea>
            <div style="display:flex;align-items:center;justify-content:space-between;">
              <button class="btn-outline" data-toast="Attachment picker opened">📎 Attach</button>
              <button class="btn-gold" style="height:34px;" id="btn-save-note">Save ${state.timelineTab.toLowerCase()}</button>
            </div>
          </div>

          <div class="card" style="display:flex;flex-direction:column;gap:16px;">
            <div class="card-header" style="margin-bottom:0;">
              <div>
                <div class="card-title">Activity</div>
                <div class="card-sub">All activity</div>
              </div>
              <div class="segmented">
                ${["All","Calls","Visits","Notes"].map((f) => `<button class="seg-btn ${state.timelineFilter === f ? "active" : ""}" data-tl-filter="${f}">${f}</button>`).join("")}
              </div>
            </div>
            ${events.map((ev) => `
              <div style="display:flex;gap:14px;">
                <div style="width:36px;height:36px;border-radius:11px;background:${ev.iconBg};color:${ev.iconColor};display:flex;align-items:center;justify-content:center;font-weight:700;flex-shrink:0;">•</div>
                <div style="flex:1;">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                    <div><strong style="font-size:13.5px;">${ev.title}</strong> <span style="font-size:11.5px;color:var(--text-muted);">${ev.by}</span></div>
                    <span style="font-size:11.5px;color:var(--text-muted);">${ev.when}</span>
                  </div>
                  <div style="font-size:12.5px;color:var(--text-secondary);margin-top:4px;line-height:1.5;">${ev.body}</div>
                  ${ev.badge ? `<span class="badge badge-purple" style="margin-top:6px;">${ev.badge}</span>` : ""}
                </div>
              </div>
            `).join("")}
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:16px;">
          <div class="navy-action-card">
            <div style="font-size:10.5px;font-weight:600;letter-spacing:0.06em;color:var(--gold-500);">✦ NEXT BEST ACTION</div>
            <div style="font-size:17px;font-weight:700;">Send the payment plan today</div>
            <div style="font-size:12.5px;color:var(--text-sidebar);line-height:1.5;">${lead.name.split(" ")[0]} opened the B-114 price sheet 3 times since yesterday and asked about instalments. A quick follow-up now keeps the momentum.</div>
            <div style="display:flex;gap:8px;margin-top:4px;">
              <button class="btn-gold" style="height:36px;flex:1;" data-toast="WhatsApp payment plan draft sent to ${lead.name}!">💬 Draft WhatsApp</button>
              <button class="btn-outline" style="background:transparent;color:var(--white);border-color:var(--navy-700);" data-toast="Reminder snoozed for 24 hours">Snooze</button>
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <div><div class="card-title">Lead score</div><div class="card-sub">Updated 5 min ago</div></div>
            </div>
            <div style="display:flex;align-items:center;gap:18px;">
              <div style="position:relative;width:96px;height:96px;display:flex;align-items:center;justify-content:center;">
                <svg width="96" height="96" viewBox="0 0 96 96" style="transform:rotate(-90deg)">
                  <circle cx="48" cy="48" r="38" fill="none" stroke="#E7EAF3" stroke-width="10"/>
                  <circle cx="48" cy="48" r="38" fill="none" stroke="#E0B04A" stroke-width="10" stroke-linecap="round" stroke-dasharray="238.76" stroke-dashoffset="${dashOffset}"/>
                </svg>
                <span style="position:absolute;font-size:24px;font-weight:700;">${lead.score || 86}</span>
              </div>
              <div style="display:flex;flex-direction:column;gap:8px;font-size:12px;">
                <div><span class="dot" style="background:var(--success);display:inline-block;margin-right:6px;"></span>Engagement <strong>High</strong></div>
                <div><span class="dot" style="background:var(--success);display:inline-block;margin-right:6px;"></span>Budget match <strong>92%</strong></div>
                <div><span class="dot" style="background:var(--warning);display:inline-block;margin-right:6px;"></span>Response time <strong>2 h</strong></div>
              </div>
            </div>
          </div>

          <div class="card" style="display:flex;flex-direction:column;gap:12px;">
            <div><div class="card-title">Deal progress</div><div class="card-sub">Stage 4 of 5</div></div>
            ${[
              { label: "Enquiry", date: "28 Nov", state: "done" },
              { label: "Contacted", date: "29 Nov", state: "done" },
              { label: "Site visit", date: "2 Dec", state: "done" },
              { label: "Negotiation", date: "In progress", state: "current" },
              { label: "Booking", date: "Pending", state: "pending" }
            ].map((st) => `
              <div style="display:flex;align-items:center;gap:10px;">
                <div style="width:22px;height:22px;border-radius:99px;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;${
                  st.state === "done" ? "background:var(--success);color:#fff;" :
                  st.state === "current" ? "background:var(--gold-500);color:var(--navy-900);" :
                  "border:1px solid var(--border);color:var(--text-muted);"
                }">${st.state === "done" ? "✓" : st.state === "current" ? "●" : ""}</div>
                <span style="font-weight:${st.state === "pending" ? 500 : 600};color:${st.state === "pending" ? "var(--text-muted)" : "var(--text-primary)"};">${st.label}</span>
                <span style="margin-left:auto;font-size:12px;color:${st.state === "current" ? "var(--gold-700)" : "var(--text-muted)"};">${st.date}</span>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;
  }

  function renderProperties() {
    const proj = D.projects.find((p) => p.name === state.selectedProject) || D.projects[0];
    const sel = state.selectedPlot;
    const statusLabel = { available: "Available", booked: "Booked", sold: "Sold", hold: "On hold" }[sel.status] || "Available";
    const statusBadge = { available: "badge-green", booked: "badge-amber", sold: "badge-navy", hold: "badge-gray" }[sel.status] || "badge-green";
    const size = sel.block === "A" ? "150 sq yd" : "200 sq yd";
    const price = sel.block === "A" ? "₹39 L" : "₹52 L";

    const renderBlock = (title, sub, prefix, startNum, statuses) => `
      <div class="block-box">
        <div style="display:flex;align-items:center;gap:8px;">
          <strong style="font-size:11px;letter-spacing:0.04em;">${title}</strong>
          <span style="font-size:11px;color:var(--text-secondary);">${sub}</span>
        </div>
        <div class="plot-grid">
          ${statuses.map((st, idx) => {
            const num = startNum + idx;
            const code = prefix + (num < 10 ? "0" + num : num);
            const isSel = sel.code === code;
            return `<button class="plot-tile plot-${st} ${isSel ? "plot-selected" : ""}" data-plot-code="${code}" data-plot-block="${prefix}" data-plot-status="${st}">${code}</button>`;
          }).join("")}
        </div>
      </div>
    `;

    return `
      <div class="project-tabs">
        ${D.projects.map((p) => `<button class="project-tab ${state.selectedProject === p.name ? "active" : ""}" data-proj="${p.name}">${p.name}</button>`).join("")}
      </div>

      <div class="props-grid">
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Site plan · ${proj.name}</div>
              <div class="card-sub">${proj.totalPlots} plots across Block A, B and Commercial C</div>
            </div>
            <div class="segmented">
              ${["Map","Grid","List"].map((m) => `<button class="seg-btn ${state.propViewMode === m ? "active" : ""}" data-prop-view="${m}">${m}</button>`).join("")}
            </div>
          </div>

          <div class="legend-row">
            <span class="legend-pill" style="background:var(--success-bg);"><span class="dot" style="background:var(--success)"></span>Available <strong style="color:var(--success)">${proj.available}</strong></span>
            <span class="legend-pill" style="background:var(--warning-bg);"><span class="dot" style="background:var(--warning)"></span>Booked <strong style="color:var(--warning)">${proj.booked}</strong></span>
            <span class="legend-pill" style="background:var(--ivory-200);"><span class="dot" style="background:var(--navy-700)"></span>Sold <strong style="color:var(--navy-700)">${proj.sold}</strong></span>
            <span class="legend-pill" style="background:var(--ivory-bg);"><span class="dot" style="background:var(--text-secondary)"></span>On hold <strong style="color:var(--text-secondary)">${proj.hold}</strong></span>
          </div>

          <div class="blocks-wrap">
            ${renderBlock("BLOCK A", "Residential · 100–200 sq yd", "A", 1, D.blockAStatuses)}
            ${renderBlock("BLOCK B", "Residential · 200–300 sq yd", "B", 101, D.blockBStatuses)}
          </div>
        </div>

        <div class="card" style="padding:0;overflow:hidden;">
          <div class="plot-preview">
            <svg width="100%" height="150" viewBox="0 0 340 150" preserveAspectRatio="none">
              <defs>
                <pattern id="grid" width="42.5" height="37.5" patternUnits="userSpaceOnUse">
                  <path d="M 42.5 0 L 0 0 0 37.5" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
                </pattern>
              </defs>
              <rect width="340" height="150" fill="url(#grid)"/>
              <polygon points="105,38 245,30 258,112 96,120" fill="rgba(224,176,74,0.18)" stroke="#E0B04A" stroke-width="2"/>
              <circle cx="105" cy="38" r="4" fill="#E0B04A"/><circle cx="245" cy="30" r="4" fill="#E0B04A"/>
              <circle cx="258" cy="112" r="4" fill="#E0B04A"/><circle cx="96" cy="120" r="4" fill="#E0B04A"/>
              <text x="175" y="80" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="700">${sel.code}</text>
            </svg>
          </div>
          <div style="padding:22px;display:flex;flex-direction:column;gap:16px;">
            <div style="display:flex;align-items:center;justify-content:space-between;">
              <div>
                <div style="font-size:20px;font-weight:700;">Plot ${sel.code}</div>
                <div style="font-size:12px;color:var(--text-secondary);">${proj.name} · Block ${sel.block}</div>
              </div>
              <span class="badge ${statusBadge}">${statusLabel}</span>
            </div>

            <div class="spec-grid">
              <div class="spec-cell"><div style="font-size:11px;color:var(--text-secondary);">Size</div><div style="font-weight:600;font-size:14px;">${size}</div></div>
              <div class="spec-cell"><div style="font-size:11px;color:var(--text-secondary);">Facing</div><div style="font-weight:600;font-size:14px;">East</div></div>
              <div class="spec-cell"><div style="font-size:11px;color:var(--text-secondary);">Road width</div><div style="font-weight:600;font-size:14px;">30 ft</div></div>
              <div class="spec-cell"><div style="font-size:11px;color:var(--text-secondary);">Type</div><div style="font-weight:600;font-size:14px;">Residential</div></div>
              <div class="spec-cell"><div style="font-size:11px;color:var(--text-secondary);">Rate</div><div style="font-weight:600;font-size:14px;">₹26,000 / sq yd</div></div>
              <div class="spec-cell"><div style="font-size:11px;color:var(--text-secondary);">Total price</div><div style="font-weight:600;font-size:14px;">${price}</div></div>
            </div>

            <div style="display:flex;align-items:center;gap:8px;padding:12px;border:1px solid var(--border);border-radius:12px;">
              <div class="avatar avatar-28" style="background:#FBF3DD;color:#A8761B">RM</div>
              <div class="avatar avatar-28" style="background:#FEF3E0;color:#D97706">SK</div>
              <div class="avatar avatar-28" style="background:#F1EAFF;color:#7C3AED">NB</div>
              <span style="font-size:12px;font-weight:500;color:var(--text-secondary);margin-left:4px;">3 interested</span>
            </div>

            <button class="btn-gold" style="width:100%;" data-toast="Deal draft started for Plot ${sel.code}!" onclick="window.ERPL_NAV('deals')">Create deal for this plot</button>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
              <button class="btn-outline" id="btn-hold-plot">🕒 Hold plot</button>
              <button class="btn-outline" data-toast="Brochure & map link copied for Plot ${sel.code}">↗ Share</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderVisits() {
    const days = [
      { day: "MON", date: "30" }, { day: "TUE", date: "1" }, { day: "WED", date: "2" },
      { day: "THU", date: "3" }, { day: "FRI", date: "4" }, { day: "SAT", date: "5", today: true }, { day: "SUN", date: "6" }
    ];
    const hours = ["9 AM","10 AM","11 AM","12 PM","1 PM","2 PM","3 PM","4 PM","5 PM","6 PM"];
    const visibleVisits = D.visits.filter((v) => state.visitExecFilter === "All" || v.exec === state.visitExecFilter);

    return `
      <div class="visits-grid">
        <div class="card">
          <div class="card-header">
            <div style="display:flex;align-items:center;gap:10px;">
              <span style="font-size:16px;font-weight:600;">30 Nov – 6 Dec 2026</span>
              <span class="badge badge-gold">This week</span>
            </div>
            <div style="display:flex;align-items:center;gap:10px;">
              <div class="filter-pill">Executive:
                <select id="visit-exec-filter">
                  ${["All","Priya N.","Meera S.","Arun K."].map((e) => `<option ${state.visitExecFilter === e ? "selected" : ""}>${e}</option>`).join("")}
                </select>
              </div>
              <div class="segmented">
                <button class="seg-btn">Day</button>
                <button class="seg-btn active">Week</button>
                <button class="seg-btn">Month</button>
              </div>
            </div>
          </div>

          <div class="cal-scroll">
          <div class="week-cal-header">
            <div></div>
            ${days.map((d) => `
              <div style="display:flex;flex-direction:column;align-items:center;gap:4px;">
                <span style="font-size:10px;font-weight:600;color:${d.today ? "var(--gold-700)" : "var(--text-muted)"};">${d.day}</span>
                <span style="width:30px;height:30px;border-radius:99px;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:600;${d.today ? "background:var(--gold-500);color:var(--navy-900);" : ""}">${d.date}</span>
              </div>
            `).join("")}
          </div>

          <div class="week-cal-body">
            <div style="display:flex;flex-direction:column;justify-content:space-between;padding:8px 8px 8px 0;font-size:10.5px;color:var(--text-muted);text-align:right;">
              ${hours.map((h) => `<span>${h}</span>`).join("")}
            </div>
            ${days.map((d, dayIdx) => {
              const dayVisits = visibleVisits.filter((v) => v.day === dayIdx);
              return `
                <div class="cal-day-col ${d.today ? "today-col" : ""}">
                  ${hours.map((_, i) => `<div class="cal-hour-line" style="top:${i * 54}px;"></div>`).join("")}
                  ${d.today ? `<div style="position:absolute;left:0;right:0;top:128px;height:2px;background:var(--danger);z-index:3;"><span style="position:absolute;left:-5px;top:-4px;width:10px;height:10px;border-radius:99px;background:var(--danger);"></span></div>` : ""}
                  ${dayVisits.map((v) => {
                    const top = (v.startHour - 9) * 54 + 2;
                    const height = Math.max(46, v.duration * 54 - 4);
                    return `
                      <div class="visit-block ${v.status}" style="top:${top}px;height:${height}px;" data-toast="${v.name} · ${v.plot} (${v.exec})">
                        <div style="font-weight:600;">${v.name}</div>
                        <div style="font-size:9.5px;opacity:0.85;">${v.plot}</div>
                      </div>
                    `;
                  }).join("")}
                </div>
              `;
            }).join("")}
          </div>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:16px;">
          <div class="card">
            <div class="card-header">
              <div><div class="card-title">Today · Sat 5 Dec</div><div class="card-sub">3 visits</div></div>
              <span class="badge badge-amber">1 pending</span>
            </div>
            <div style="display:flex;flex-direction:column;gap:6px;">
              <div class="task-item"><div class="avatar avatar-34" style="background:#FEF3E0;color:#D97706">SK</div><div style="flex:1"><div style="font-weight:600">Sneha Kapoor</div><div style="font-size:11.5px;color:var(--text-secondary)">A-27 · 10:00</div></div><span class="badge badge-navy">Done</span></div>
              <div class="task-item"><div class="avatar avatar-34" style="background:#F1EAFF;color:#7C3AED">MG</div><div style="flex:1"><div style="font-weight:600">Manish Goel</div><div style="font-size:11.5px;color:var(--text-secondary)">C-05 · 12:00</div></div><span class="badge badge-green">Confirmed</span></div>
              <div class="task-item"><div class="avatar avatar-34" style="background:#FBF3DD;color:#A8761B">VC</div><div style="flex:1"><div style="font-weight:600">Vikram Chauhan</div><div style="font-size:11.5px;color:var(--text-secondary)">C-08 · 4:30 PM</div></div><span class="badge badge-amber">Pending</span></div>
            </div>
          </div>

          <div class="card" style="display:flex;flex-direction:column;gap:12px;">
            <div><div class="card-title">Schedule a visit</div><div class="card-sub">Customer gets a WhatsApp reminder</div></div>
            <div><label class="field-label">Lead</label>
              <select id="sv-lead" class="field-select">${D.leads.map((l) => `<option>${l.name}</option>`).join("")}</select>
            </div>
            <div><label class="field-label">Plot</label>
              <input id="sv-plot" class="field-input" value="B-114 · The Grand City"/>
            </div>
            <div><label class="field-label">Date & time</label>
              <select id="sv-day" class="field-select">
                <option value="6|15">Sun 6 Dec · 3:00 PM</option>
                <option value="5|17">Sat 5 Dec · 5:00 PM</option>
                <option value="0|11">Mon 30 Nov · 11:00 AM</option>
              </select>
            </div>
            <div><label class="field-label">Executive</label>
              <select id="sv-exec" class="field-select"><option>Meera S.</option><option>Priya N.</option><option>Arun K.</option></select>
            </div>
            <button class="btn-gold" style="width:100%;" id="btn-schedule-visit">📅 Schedule & send reminder</button>
          </div>
        </div>
      </div>
    `;
  }

  function renderDeals() {
    const filtered = D.deals.filter((d) => {
      if (state.dealFilter === "All") return true;
      if (state.dealFilter === "Token") return d.stage.toLowerCase().includes("token");
      if (state.dealFilter === "Booked") return d.stage === "Booked" || d.stage.includes("Instalment");
      if (state.dealFilter === "Registry") return d.stage === "Registry";
      return true;
    });
    const sel = D.deals.find((d) => d.id === state.selectedDealId) || D.deals[0];

    return `
      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-top"><div class="kpi-icon" style="background:#E8F0FE;color:#2563EB">📊</div><span class="badge badge-green">↑ 8.2%</span></div>
          <div><div class="kpi-value">₹42.6 Cr</div><div class="kpi-label">Pipeline value</div></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top"><div class="kpi-icon" style="background:#F1EAFF;color:#7C3AED">💼</div><span class="badge badge-green">27 deals</span></div>
          <div><div class="kpi-value">₹6.2 Cr</div><div class="kpi-label">Booked this month</div></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top"><div class="kpi-icon" style="background:#FEF3E0;color:#D97706">💳</div><span class="badge badge-red">9 overdue</span></div>
          <div><div class="kpi-value">₹1.9 Cr</div><div class="kpi-label">Pending payments</div></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top"><div class="kpi-icon" style="background:#E8F7EE;color:#16A34A">🧾</div><span class="badge badge-green">Dec payout</span></div>
          <div><div class="kpi-value">₹38.4 L</div><div class="kpi-label">Commission payable</div></div>
        </div>
      </div>

      <div class="deals-grid">
        <div class="card">
          <div class="card-header">
            <div><div class="card-title">Deals</div><div class="card-sub">Showing ${filtered.length} of 27</div></div>
            <div class="segmented">
              ${["All","Token","Booked","Registry"].map((f) => `<button class="seg-btn ${state.dealFilter === f ? "active" : ""}" data-deal-filter="${f}">${f}</button>`).join("")}
            </div>
          </div>

          <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr><th>CUSTOMER</th><th>PLOT</th><th>STAGE</th><th>VALUE</th><th>COLLECTED</th></tr>
            </thead>
            <tbody>
              ${filtered.map((d) => `
                <tr class="deal-row ${d.id === sel.id ? "selected" : ""}" data-deal-id="${d.id}">
                  <td>
                    <div style="display:flex;align-items:center;gap:10px;">
                      <div class="avatar avatar-34" style="background:${d.avatarBg};color:${d.avatarColor}">${d.initials}</div>
                      <div><div style="font-weight:600;">${d.customer}</div><div style="font-size:11.5px;color:var(--text-secondary)">${d.id} · ${d.exec}</div></div>
                    </div>
                  </td>
                  <td><div style="font-weight:500;">${d.plot}</div><div style="font-size:11.5px;color:var(--text-secondary)">${d.project}</div></td>
                  <td><span class="badge ${d.stageBadge}">${d.stage}</span></td>
                  <td style="font-weight:600;">${d.value}</td>
                  <td>
                    <div style="font-weight:600;font-size:12px;margin-bottom:5px;">${d.collectedPct}%</div>
                    <div class="progress-track"><div class="progress-fill" style="width:${d.collectedPct}%;background:${d.progressColor};"></div></div>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
          </div>
        </div>

        <div class="card" style="display:flex;flex-direction:column;gap:16px;">
          <div>
            <div class="card-title">Payment schedule</div>
            <div class="card-sub">${sel.id} · ${sel.customer} · ${sel.plot}</div>
          </div>
          <div style="background:var(--ivory-bg);border-radius:14px;padding:16px;">
            <div style="display:flex;align-items:baseline;gap:6px;margin-bottom:8px;">
              <span style="font-size:24px;font-weight:700;">${sel.collectedAmt}</span>
              <span style="font-size:12px;color:var(--text-secondary);">of ${sel.value} collected</span>
            </div>
            <div class="progress-track" style="width:100%;height:8px;"><div class="progress-fill" style="width:${sel.collectedPct}%;background:var(--gold-500);"></div></div>
          </div>

          <div style="display:flex;flex-direction:column;gap:4px;">
            ${sel.schedule.map((s) => `
              <div style="display:flex;align-items:center;gap:12px;padding:8px 6px;border-radius:10px;${s.state === "current" ? "background:var(--gold-100);" : ""}">
                <div style="width:22px;height:22px;border-radius:99px;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;${
                  s.state === "done" ? "background:var(--success);color:#fff;" :
                  s.state === "current" ? "background:var(--gold-500);color:var(--navy-900);" :
                  "border:1px solid var(--border);background:#fff;"
                }">${s.state === "done" ? "✓" : s.state === "current" ? "🕒" : ""}</div>
                <div style="flex:1;">
                  <div style="font-weight:600;color:${s.state === "pending" ? "var(--text-secondary)" : "var(--text-primary)"};">${s.label}</div>
                  <div style="font-size:11.5px;color:${s.state === "current" ? "var(--gold-700)" : "var(--text-muted)"};">${s.sub}</div>
                </div>
                <strong style="color:${s.state === "pending" ? "var(--text-secondary)" : "var(--text-primary)"};">${s.amt}</strong>
              </div>
            `).join("")}
          </div>

          <div style="display:flex;gap:8px;">
            <button class="btn-gold" style="flex:1;" id="btn-record-payment">+ Record payment</button>
            <button class="btn-outline" style="height:42px;" data-toast="Receipt PDF generated for ${sel.id}">🧾 Receipt</button>
          </div>

          <div class="navy-action-card" style="padding:14px;flex-direction:row;align-items:center;justify-content:space-between;border-radius:14px;">
            <div>
              <div style="font-size:12px;color:var(--text-sidebar);">✦ Commission · ${sel.exec}</div>
              <div style="font-size:16px;font-weight:700;margin-top:2px;">${sel.commission} · 2%</div>
            </div>
            <span class="badge" style="background:var(--navy-800);color:var(--gold-500);">After registry</span>
          </div>
        </div>
      </div>
    `;
  }

  function renderCustomers() {
    const rows = D.customers.filter((c) => state.customerFilter === "All" || c.type === state.customerFilter);
    return `
      <div class="card">
        <div class="card-header">
          <div><div class="card-title">Customer directory & communications</div><div class="card-sub">Maintain profiles, KYC status, buyer/seller type & WhatsApp templates</div></div>
          <div class="segmented">
            ${["All","Buyer","Seller"].map((t) => `<button class="seg-btn ${state.customerFilter === t ? "active" : ""}" data-cust-filter="${t}">${t}</button>`).join("")}
          </div>
        </div>
        <div class="table-scroll">
        <table class="data-table">
          <thead><tr><th>CUSTOMER</th><th>TYPE</th><th>PLOTS</th><th>KYC</th><th>TOTAL VALUE</th><th>LAST COMM</th><th>ACTION</th></tr></thead>
          <tbody>
            ${rows.map((c) => `
              <tr class="deal-row">
                <td><div style="font-weight:600">${c.name}</div><div style="font-size:11.5px;color:var(--text-secondary)">${c.phone}</div></td>
                <td><span class="badge badge-navy">${c.type}</span></td>
                <td>${c.plots}</td>
                <td><span class="badge ${c.kyc === "Verified" ? "badge-green" : "badge-amber"}">${c.kyc}</span></td>
                <td style="font-weight:600">${c.totalValue}</td>
                <td style="color:var(--text-secondary)">${c.lastComm}</td>
                <td><button class="btn-outline" data-toast="WhatsApp template sent to ${c.name}">💬 Message</button></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
        </div>
      </div>
    `;
  }

  function renderReports() {
    const sources = [
      { name: "Referral", leads: 128, conv: "11.2%", pct: 85, color: "#16A34A" },
      { name: "99acres", leads: 112, conv: "6.4%", pct: 72, color: "#2563EB" },
      { name: "Website", leads: 84, conv: "7.8%", pct: 58, color: "#E0B04A" },
      { name: "Facebook Ads", leads: 62, conv: "4.1%", pct: 42, color: "#7C3AED" }
    ];
    return `
      <div class="dash-mid-grid">
        <div class="card">
          <div class="card-header">
            <div><div class="card-title">Top lead sources</div><div class="card-sub">Conversion & volume · Dec 2026</div></div>
            <button class="btn-outline" data-toast="Exported Sales & Lead Report to CSV">Export CSV / PDF</button>
          </div>
          ${sources.map((s) => `
            <div class="funnel-row">
              <div class="funnel-meta"><span>${s.name} (${s.leads} leads)</span><strong>${s.conv} conv.</strong></div>
              <div class="funnel-track"><div class="funnel-fill" style="width:${s.pct}%;background:${s.color};"></div></div>
            </div>
          `).join("")}
        </div>
        <div class="card">
          <div class="card-header"><div><div class="card-title">Executive leaderboard</div><div class="card-sub">Monthly sales targets</div></div></div>
          <div style="display:flex;flex-direction:column;gap:12px;">
            ${D.team.map((m) => `
              <div style="display:flex;align-items:center;gap:12px;">
                <div style="flex:1;"><div style="font-weight:600;">${m.name}</div><div style="font-size:11.5px;color:var(--text-secondary);">${m.deals} deals · ${m.revenue}</div></div>
                <div class="progress-track"><div class="progress-fill" style="width:${m.target}%;background:var(--gold-500);"></div></div>
                <strong style="width:36px;text-align:right;">${m.target}%</strong>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;
  }

  function renderDocuments() {
    return `
      <div class="card">
        <div class="card-header">
          <div><div class="card-title">Document vault</div><div class="card-sub">Authorised downloads, KYC, property RERA files & agreements</div></div>
          <button class="btn-gold" style="height:36px;" data-toast="Upload modal opened">+ Upload document</button>
        </div>
        <div class="table-scroll">
        <table class="data-table">
          <thead><tr><th>FILE NAME</th><th>CATEGORY</th><th>LINKED TO</th><th>SIZE</th><th>UPLOADED</th><th>ACCESS</th><th></th></tr></thead>
          <tbody>
            ${D.documents.map((doc) => `
              <tr class="deal-row">
                <td style="font-weight:600;">📄 ${doc.name}</td>
                <td><span class="badge badge-navy">${doc.category}</span></td>
                <td>${doc.deal}</td>
                <td>${doc.size}</td>
                <td>${doc.date}</td>
                <td><span class="badge badge-green">${doc.access}</span></td>
                <td><button class="btn-outline" data-toast="Downloading ${doc.name}…">Download</button></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
        </div>
      </div>
    `;
  }

  function renderSettings() {
    return `
      <div class="dash-mid-grid">
        <div class="card">
          <div class="card-header"><div><div class="card-title">Team & role permissions</div><div class="card-sub">Admin, Manager & Sales Executive access control</div></div></div>
          <table class="data-table">
            <thead><tr><th>MEMBER</th><th>ROLE</th><th>LEADS</th><th>STATUS</th></tr></thead>
            <tbody>
              ${D.team.map((m) => `
                <tr class="deal-row">
                  <td style="font-weight:600;">${m.name}</td>
                  <td>${m.role}</td>
                  <td>${m.leads}</td>
                  <td><span class="badge badge-green">${m.status}</span></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
        <div class="card" style="display:flex;flex-direction:column;gap:14px;">
          <div><div class="card-title">System & web enquiry settings</div><div class="card-sub">earthempire.in auto-capture & duplicate protection</div></div>
          <label style="display:flex;align-items:center;justify-content:space-between;padding:10px;background:var(--ivory-bg);border-radius:10px;">
            <span>Auto-create leads from earthempire.in enquiries</span><input type="checkbox" checked/>
          </label>
          <label style="display:flex;align-items:center;justify-content:space-between;padding:10px;background:var(--ivory-bg);border-radius:10px;">
            <span>Prevent duplicate phone & email leads</span><input type="checkbox" checked/>
          </label>
          <label style="display:flex;align-items:center;justify-content:space-between;padding:10px;background:var(--ivory-bg);border-radius:10px;">
            <span>Automated daily database backups</span><input type="checkbox" checked/>
          </label>
          <button class="btn-gold" style="width:100%;" data-toast="Settings saved!">Save configuration</button>
        </div>
      </div>
    `;
  }

  function render() {
    renderTopbar();
    const container = $("#view-container");
    const renderers = {
      dashboard: renderDashboard,
      leads: renderLeads,
      "lead-detail": renderLeadDetail,
      properties: renderProperties,
      visits: renderVisits,
      deals: renderDeals,
      customers: renderCustomers,
      reports: renderReports,
      documents: renderDocuments,
      settings: renderSettings
    };
    container.innerHTML = (renderers[state.view] || renderDashboard)();
    bindViewEvents();
  }

  function bindViewEvents() {
    document.querySelectorAll("[data-rev-range]").forEach((b) => {
      b.onclick = () => { state.revRange = b.dataset.revRange; render(); };
    });
    document.querySelectorAll("[data-lead-view]").forEach((b) => {
      b.onclick = () => { state.leadViewMode = b.dataset.leadView; render(); };
    });
    document.querySelectorAll("[data-open-lead]").forEach((el) => {
      el.onclick = () => { state.selectedLeadId = el.dataset.openLead; navigate("lead-detail"); };
    });
    document.querySelectorAll("[data-tl-tab]").forEach((b) => {
      b.onclick = () => { state.timelineTab = b.dataset.tlTab; render(); };
    });
    document.querySelectorAll("[data-tl-filter]").forEach((b) => {
      b.onclick = () => { state.timelineFilter = b.dataset.tlFilter; render(); };
    });
    document.querySelectorAll("[data-proj]").forEach((b) => {
      b.onclick = () => { state.selectedProject = b.dataset.proj; render(); };
    });
    document.querySelectorAll("[data-prop-view]").forEach((b) => {
      b.onclick = () => { state.propViewMode = b.dataset.propView; render(); };
    });
    document.querySelectorAll("[data-plot-code]").forEach((b) => {
      b.onclick = () => {
        state.selectedPlot = { block: b.dataset.plotBlock, code: b.dataset.plotCode, status: b.dataset.plotStatus };
        render();
      };
    });
    document.querySelectorAll("[data-deal-filter]").forEach((b) => {
      b.onclick = () => { state.dealFilter = b.dataset.dealFilter; render(); };
    });
    document.querySelectorAll("[data-deal-id]").forEach((r) => {
      r.onclick = () => { state.selectedDealId = r.dataset.dealId; render(); };
    });
    document.querySelectorAll("[data-cust-filter]").forEach((b) => {
      b.onclick = () => { state.customerFilter = b.dataset.custFilter; render(); };
    });
    document.querySelectorAll("[data-toast]").forEach((el) => {
      el.addEventListener("click", () => showToast(el.dataset.toast));
    });
    document.querySelectorAll("[data-open-modal]").forEach((el) => {
      el.onclick = (e) => { e.stopPropagation(); openModal(el.dataset.openModal); };
    });

    const srcSel = $("#lead-source-filter");
    if (srcSel) srcSel.onchange = () => { state.leadSourceFilter = srcSel.value; render(); };
    const execSel = $("#lead-exec-filter");
    if (execSel) execSel.onchange = () => { state.leadExecFilter = execSel.value; render(); };
    const projSel = $("#lead-project-filter");
    if (projSel) projSel.onchange = () => { state.leadProjectFilter = projSel.value; render(); };
    const vExec = $("#visit-exec-filter");
    if (vExec) vExec.onchange = () => { state.visitExecFilter = vExec.value; render(); };

    const saveNote = $("#btn-save-note");
    if (saveNote) {
      saveNote.onclick = () => {
        const val = $("#composer-input").value.trim();
        if (!val) return showToast("Please enter text first");
        D.leadTimeline.unshift({
          type: state.timelineTab === "Call log" ? "call" : state.timelineTab === "WhatsApp" ? "wa" : "note",
          iconBg: "#FBF3DD", iconColor: "#A8761B",
          title: `${state.timelineTab} added`, by: "by Nikhil A.", when: "Just now", body: val
        });
        showToast(`${state.timelineTab} saved to timeline`);
        render();
      };
    }

    const holdPlot = $("#btn-hold-plot");
    if (holdPlot) {
      holdPlot.onclick = () => {
        state.selectedPlot.status = "hold";
        showToast(`Plot ${state.selectedPlot.code} placed on hold`);
        render();
      };
    }

    const schedBtn = $("#btn-schedule-visit");
    if (schedBtn) {
      schedBtn.onclick = () => {
        const leadName = $("#sv-lead").value;
        const plot = $("#sv-plot").value;
        const [day, hour] = $("#sv-day").value.split("|").map(Number);
        const exec = $("#sv-exec").value;
        D.visits.push({ day, startHour: hour, duration: 1, name: leadName.split(" ")[0] + ".", plot, status: "confirmed", exec });
        showToast(`Visit scheduled for ${leadName} & WhatsApp reminder sent!`);
        render();
      };
    }

    const recPay = $("#btn-record-payment");
    if (recPay) {
      recPay.onclick = () => {
        const deal = D.deals.find((d) => d.id === state.selectedDealId);
        if (deal) {
          deal.collectedPct = Math.min(100, deal.collectedPct + 20);
          showToast(`Payment recorded for ${deal.id} (${deal.customer})!`);
          render();
        }
      };
    }
  }

  function openModal(id) {
    $("#modal-" + id)?.classList.add("open");
    if (id === "search") setTimeout(() => $("#quick-search-input")?.focus(), 40);
  }
  function closeModals() {
    document.querySelectorAll(".modal-backdrop").forEach((m) => m.classList.remove("open"));
  }

  window.ERPL_NAV = navigate;

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".nav-item, .mbn-item").forEach((btn) => {
      btn.onclick = () => navigate(btn.dataset.view);
    });
    $("#btn-mobile-menu").onclick = openSidebar;
    $("#btn-sidebar-close").onclick = closeSidebar;
    $("#sidebar-backdrop").onclick = closeSidebar;
    $("#btn-new-lead").onclick = () => openModal("new-lead");
    $("#btn-search-trigger").onclick = () => openModal("search");
    $("#btn-bell").onclick = () => showToast("1 overdue follow-up: Rohit Malhotra (Plot B-114)");
    document.querySelectorAll("[data-close-modal]").forEach((b) => { b.onclick = closeModals; });
    document.querySelectorAll(".modal-backdrop").forEach((m) => {
      m.onclick = (e) => { if (e.target === m) closeModals(); };
    });

    // Duplicate check in New Lead modal
    const phoneInput = $("#nl-phone");
    const dupMsg = $("#nl-dup-msg");
    phoneInput.oninput = () => {
      const val = phoneInput.value.replace(/\s+/g, "");
      const dup = D.leads.find((l) => l.phone.replace(/\s+/g, "") === val);
      if (dup) {
        dupMsg.style.background = "var(--danger-bg)";
        dupMsg.style.color = "var(--danger)";
        dupMsg.textContent = `⚠ Duplicate found: ${dup.name} (${dup.stage}) already uses this phone.`;
      } else {
        dupMsg.style.background = "var(--success-bg)";
        dupMsg.style.color = "var(--success)";
        dupMsg.textContent = "✓ No duplicate found — phone and email are unique.";
      }
    };

    $("#btn-create-lead").onclick = () => {
      const name = $("#nl-name").value.trim() || "Sanjay Kohli";
      const initials = name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
      const newLead = {
        id: "L-" + (600 + D.leads.length),
        name,
        initials,
        avatarBg: "#FBF3DD",
        avatarColor: "#A8761B",
        source: $("#nl-source").value,
        stage: "New enquiry",
        plot: $("#nl-project").value + " · Plot A-12",
        project: $("#nl-project").value.replace("The ", ""),
        budget: $("#nl-budget").value || "₹45 L",
        temp: "Warm",
        exec: "PN",
        execName: "Priya N.",
        time: $("#nl-followup").value,
        phone: $("#nl-phone").value,
        email: $("#nl-email").value,
        score: 72
      };
      D.leads.unshift(newLead);
      D.stageCounts["New enquiry"].total += 1;
      $("#leads-nav-badge").textContent = 386 + (D.leads.length - 17);
      closeModals();
      showToast(`Lead "${name}" created & assigned!`);
      navigate("leads");
    };

    // Quick Search ⌘K
    const qInput = $("#quick-search-input");
    const qResults = $("#quick-search-results");
    qInput.oninput = () => {
      const q = qInput.value.trim().toLowerCase();
      if (!q) { qResults.innerHTML = `<div style="padding:14px;color:var(--text-muted);font-size:12px;">Type to search leads, plots (e.g. B-114), or deals (D-1042)…</div>`; return; }
      const leadHits = D.leads.filter((l) => l.name.toLowerCase().includes(q) || l.plot.toLowerCase().includes(q)).slice(0, 4);
      const dealHits = D.deals.filter((d) => d.customer.toLowerCase().includes(q) || d.id.toLowerCase().includes(q)).slice(0, 3);
      qResults.innerHTML = [
        ...leadHits.map((l) => `<div class="task-item" style="cursor:pointer" data-qs-lead="${l.id}"><strong>${l.name}</strong><span style="color:var(--text-secondary)">${l.plot} · ${l.stage}</span></div>`),
        ...dealHits.map((d) => `<div class="task-item" style="cursor:pointer" data-qs-deal="${d.id}"><strong>${d.id} · ${d.customer}</strong><span style="color:var(--text-secondary)">${d.plot} · ${d.value}</span></div>`)
      ].join("") || `<div style="padding:14px;color:var(--text-muted);">No matches found</div>`;
      qResults.querySelectorAll("[data-qs-lead]").forEach((el) => {
        el.onclick = () => { state.selectedLeadId = el.dataset.qsLead; closeModals(); navigate("lead-detail"); };
      });
      qResults.querySelectorAll("[data-qs-deal]").forEach((el) => {
        el.onclick = () => { state.selectedDealId = el.dataset.qsDeal; closeModals(); navigate("deals"); };
      });
    };

    document.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openModal("search");
      }
      if (e.key === "Escape") closeModals();
    });

    render();
  });
})();
