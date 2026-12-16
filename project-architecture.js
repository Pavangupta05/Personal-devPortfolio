/**
 * Interactive Project Architecture & System Flow Inspector ("X-Ray Mode")
 * High-end interactive system flow diagrams with live telemetry & data packet animations.
 */
(function () {
  'use strict';

  const ARCHITECTURE_DATA = {
    talknow: {
      title: "TalkNow Chat System Architecture",
      type: "Real-Time Event-Driven Distributed System",
      nodes: [
        {
          id: "client",
          label: "React Client",
          icon: "fa-brands fa-react",
          tier: "Frontend Tier",
          badge: "UI Layer",
          metrics: { protocol: "HTTP/2 + WSS", latency: "< 5ms (DOM State)", state: "Zustand Store" },
          desc: "Optimistic UI state updates with automatic WebSocket reconnection and offline message queuing."
        },
        {
          id: "gateway",
          label: "Socket.io Gateway",
          icon: "fa-solid fa-bolt",
          tier: "Transport Tier",
          badge: "Bidirectional",
          metrics: { protocol: "WebSocket / TLS", throughput: "10k concurrent/conn", heartbeat: "25s ping/pong" },
          desc: "Event router handling room-based broadcasting, typing telemetry, and user presence heartbeat."
        },
        {
          id: "server",
          label: "Express API Cluster",
          icon: "fa-brands fa-node",
          tier: "Compute Tier",
          badge: "Node.js",
          metrics: { auth: "JWT / Bearer Token", validation: "Zod Schema", clustering: "Node Cluster API" },
          desc: "Stateless REST endpoints for authentication, profile management, media metadata, and room governance."
        },
        {
          id: "database",
          label: "MongoDB Atlas",
          icon: "fa-solid fa-database",
          tier: "Persistence Tier",
          badge: "Database",
          metrics: { indexing: "Compound Index on (roomId, createdAt)", replica: "3-Node Replica Set", queryTime: "~12ms" },
          desc: "Time-partitioned chat histories with automated TTL expiration and capped query limits."
        }
      ],
      connections: [
        { from: "client", to: "gateway", label: "WSS Events (chat:send, typing)" },
        { from: "gateway", to: "server", label: "Auth Handshake & RPC" },
        { from: "server", to: "database", label: "Indexed Document Writes" }
      ]
    },

    starnote: {
      title: "StarNote AI Pipeline Architecture",
      type: "AI Retrieval & Knowledge Generation Workflow",
      nodes: [
        {
          id: "client",
          label: "Modern Web UI",
          icon: "fa-brands fa-react",
          tier: "Client Interface",
          badge: "Streaming UI",
          metrics: { render: "Markdown + KaTeX Math", streaming: "Server-Sent Events (SSE)", cache: "Local Cache" },
          desc: "Real-time token streaming with instant LaTeX rendering and auto-scrolling response renderer."
        },
        {
          id: "orchestrator",
          label: "Context Orchestrator",
          icon: "fa-solid fa-microchip",
          tier: "Middleware Engine",
          badge: "Prompt Pipeline",
          metrics: { rateLimit: "Token Bucket (Redis)", sanitize: "Input Sanitization", promptTokens: "~1.2k avg" },
          desc: "Assembles context windows, dynamically injects document citations, and formats system prompts."
        },
        {
          id: "llm",
          label: "Gemini 1.5 Pro Engine",
          icon: "fa-solid fa-brain",
          tier: "Inference Tier",
          badge: "AI Model",
          metrics: { model: "Gemini 1.5 Pro / Flash", latency: "~280ms TTFT", contextWindow: "1M Tokens" },
          desc: "Generates structured study guides, flashcards, conceptual summaries, and semantic Q&A."
        },
        {
          id: "vectorstore",
          label: "Document Store",
          icon: "fa-solid fa-database",
          tier: "Knowledge Base",
          badge: "Vector & Notes",
          metrics: { search: "Semantic Similarity", storage: "Encrypted at Rest", retention: "Configurable" },
          desc: "Stores parsed student notes, vector embeddings, and categorized reference materials."
        }
      ],
      connections: [
        { from: "client", to: "orchestrator", label: "Stream Request (SSE)" },
        { from: "orchestrator", to: "llm", label: "Prompt Payload" },
        { from: "llm", to: "vectorstore", label: "Context Retrieval / Sync" }
      ]
    },

    civiceye: {
      title: "Smart Civic Eye Telemetry Architecture",
      type: "Geospatial & Vision Classification Architecture",
      nodes: [
        {
          id: "mobile_client",
          label: "Citizen PWA",
          icon: "fa-solid fa-mobile-screen",
          tier: "Edge Mobile Client",
          badge: "Offline First",
          metrics: { location: "GPS (±3m accuracy)", offline: "IndexedDB sync", imageOpt: "Client-side WebP" },
          desc: "Captures geo-tagged civic grievances with compressed on-device photo capture and offline queueing."
        },
        {
          id: "gateway",
          label: "Express Ingestion Gateway",
          icon: "fa-brands fa-node-js",
          tier: "Ingestion Tier",
          badge: "API Gateway",
          metrics: { upload: "Multipart Stream", auth: "Role-based RBAC", compression: "GZIP / Brotli" },
          desc: "Validates GPS EXIF tags, prevents duplicate reporting within radius thresholds, and streams uploads."
        },
        {
          id: "ai_vision",
          label: "AI Classifier",
          icon: "fa-solid fa-eye",
          tier: "Computer Vision Tier",
          badge: "Classification",
          metrics: { accuracy: "94.2% Top-1", inference: "~120ms", categories: "Roads, Sanitation, Lighting" },
          desc: "Automatically classifies civic issue category and severity level to auto-route to designated municipal departments."
        },
        {
          id: "gis_db",
          label: "MongoDB Geospatial DB",
          icon: "fa-solid fa-map-location-dot",
          tier: "Spatial Database",
          badge: "2dsphere Index",
          metrics: { index: "2dsphere (GeoJSON)", spatialQuery: "$near & $geoWithin", aggregation: "Heatmap pipeline" },
          desc: "Enables municipal heatmap dashboard analytics and boundary-based incident clustering."
        }
      ],
      connections: [
        { from: "mobile_client", to: "gateway", label: "GeoJSON + Photo Payload" },
        { from: "gateway", to: "ai_vision", label: "Image Classification Stream" },
        { from: "ai_vision", to: "gis_db", label: "Spatial Record Ingestion" }
      ]
    }
  };

  function renderArchitectureDiagram(key, container) {
    const data = ARCHITECTURE_DATA[key];
    if (!data) return;

    let html = `
      <div class="arch-inspector-panel">
        <div class="arch-inspector-header">
          <div class="arch-header-left">
            <span class="arch-pulse-dot"></span>
            <span class="arch-title">${data.title}</span>
          </div>
          <span class="arch-tag">${data.type}</span>
        </div>

        <div class="arch-diagram-flow">
          <div class="arch-nodes-row">
    `;

    data.nodes.forEach((node, index) => {
      const isFirst = index === 0;
      html += `
        <div class="arch-node-card ${isFirst ? 'active' : ''}" data-project="${key}" data-node-id="${node.id}">
          <div class="arch-node-top">
            <div class="arch-node-icon"><i class="${node.icon}"></i></div>
            <span class="arch-node-badge">${node.badge}</span>
          </div>
          <div class="arch-node-name">${node.label}</div>
          <div class="arch-node-tier">${node.tier}</div>
        </div>
      `;

      if (index < data.nodes.length - 1) {
        html += `
          <div class="arch-flow-connector">
            <div class="arch-connector-line">
              <span class="arch-connector-pulse"></span>
            </div>
            <i class="fa-solid fa-chevron-right arch-arrow"></i>
          </div>
        `;
      }
    });

    // Initial default node
    const firstNode = data.nodes[0];
    let metricsHtml = Object.entries(firstNode.metrics).map(([k, v]) => `
      <div class="arch-metric-item">
        <span class="arch-metric-key">${k.toUpperCase()}:</span>
        <span class="arch-metric-val">${v}</span>
      </div>
    `).join('');

    html += `
          </div>
        </div>

        <!-- Dynamic Node Telemetry Inspector -->
        <div class="arch-node-details" id="arch-details-${key}">
          <div class="arch-details-header">
            <div class="arch-details-name"><i class="${firstNode.icon}"></i> <span id="arch-detail-title-${key}">${firstNode.label}</span></div>
            <div class="arch-details-tier" id="arch-detail-tier-${key}">${firstNode.tier}</div>
          </div>
          <p class="arch-details-desc" id="arch-detail-desc-${key}">${firstNode.desc}</p>
          <div class="arch-metrics-grid" id="arch-detail-metrics-${key}">
            ${metricsHtml}
          </div>
        </div>
      </div>
    `;

    container.innerHTML = html;

    // Attach interactive node clicks
    const nodeElements = container.querySelectorAll('.arch-node-card');
    nodeElements.forEach(el => {
      el.addEventListener('click', () => {
        const nodeId = el.getAttribute('data-node-id');
        const nodeData = data.nodes.find(n => n.id === nodeId);
        if (!nodeData) return;

        nodeElements.forEach(n => n.classList.remove('active'));
        el.classList.add('active');

        if (window.SoundFX) {
          window.SoundFX.playNodeTap(520 + Math.random() * 200);
        }

        // Update details panel with smooth fade
        const titleEl = document.getElementById(`arch-detail-title-${key}`);
        const tierEl = document.getElementById(`arch-detail-tier-${key}`);
        const descEl = document.getElementById(`arch-detail-desc-${key}`);
        const metricsEl = document.getElementById(`arch-detail-metrics-${key}`);

        if (titleEl) titleEl.innerText = nodeData.label;
        if (tierEl) tierEl.innerText = nodeData.tier;
        if (descEl) descEl.innerText = nodeData.desc;
        if (metricsEl) {
          metricsEl.innerHTML = Object.entries(nodeData.metrics).map(([k, v]) => `
            <div class="arch-metric-item">
              <span class="arch-metric-key">${k.toUpperCase()}:</span>
              <span class="arch-metric-val">${v}</span>
            </div>
          `).join('');
        }
      });
    });
  }

  function initArchitectureButtons() {
    const cards = document.querySelectorAll('.stack-project-card, .project-card');

    cards.forEach(card => {
      let projectKey = null;
      const text = card.innerText || '';
      if (text.includes('TalkNow') || text.includes('ChatApp')) {
        projectKey = 'talknow';
      } else if (text.includes('StarNote') || text.includes('Study')) {
        projectKey = 'starnote';
      } else if (text.includes('Civic') || text.includes('Smart Civic Eye')) {
        projectKey = 'civiceye';
      }

      if (!projectKey) return;

      const actionsContainer = card.querySelector('.project-actions');
      const cardRight = card.querySelector('.card-right');
      if (!actionsContainer || !cardRight) return;

      // Find or create toggle button
      let toggleBtn = card.querySelector('.arch-toggle-btn');
      if (!toggleBtn) {
        toggleBtn = document.createElement('button');
        toggleBtn.className = 'btn btn-outline arch-toggle-btn';
        toggleBtn.type = 'button';
        toggleBtn.setAttribute('data-target-project', projectKey);
        toggleBtn.innerHTML = `<i class="fa-solid fa-network-wired" style="color:#00e6ff;"></i> Architecture <span class="arch-badge-mini">X-Ray</span>`;
        actionsContainer.appendChild(toggleBtn);
      }

      // Check if wrapper already exists
      let archWrap = cardRight.querySelector('.arch-view-wrapper');
      if (!archWrap) {
        archWrap = document.createElement('div');
        archWrap.className = 'arch-view-wrapper';
        archWrap.style.display = 'none';
        renderArchitectureDiagram(projectKey, archWrap);
        cardRight.appendChild(archWrap);
      }

      const originalMockup = cardRight.querySelector('.browser-mockup') || cardRight.children[0];

      // Remove any existing click handlers to avoid duplicates
      toggleBtn.onclick = (e) => {
        e.preventDefault();
        const isArchActive = archWrap.style.display === 'block';

        if (isArchActive) {
          // Switch back to preview
          archWrap.style.display = 'none';
          if (originalMockup) originalMockup.style.display = 'block';
          toggleBtn.classList.remove('arch-active');
          toggleBtn.innerHTML = `<i class="fa-solid fa-network-wired" style="color:#00e6ff;"></i> Architecture <span class="arch-badge-mini">X-Ray</span>`;
        } else {
          // Switch to architecture view
          if (originalMockup) originalMockup.style.display = 'none';
          archWrap.style.display = 'block';
          toggleBtn.classList.add('arch-active');
          toggleBtn.innerHTML = `<i class="fa-solid fa-image" style="color:#00e6ff;"></i> Back to Preview`;
        }
      };
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initArchitectureButtons);
  } else {
    initArchitectureButtons();
  }
  // Run on window load as well
  window.addEventListener('load', initArchitectureButtons);
})();
