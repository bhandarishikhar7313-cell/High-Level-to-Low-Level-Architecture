
const API = 'http://localhost:5003/api';
let state = { result: null, requirement: '' };

const EXAMPLES = [
  "Build an e-commerce store where sellers can list products with images, prices and inventory. Customers can search, filter, add to cart, checkout with payment, and track orders. Admin can manage categories, view analytics and handle refunds.",
  "Build a hospital management system where doctors can manage patient records, schedule appointments, write prescriptions, and view test results. Patients can book appointments online, view their history, and receive reminders. Admin can manage staff, billing, and generate reports.",
  "Build an online learning platform where instructors can create video courses with quizzes and assignments. Students can enroll, track progress, submit assignments and get certificates. Admin can manage instructors, moderate content, and view enrollment analytics.",
  "Build a ride-booking app like Uber where riders can request rides and see nearby drivers. Drivers can accept rides, navigate, and receive payments. Admin can manage pricing, track all rides in real-time, and handle disputes.",
  "Build a real-time group chat application where users can create workspaces, join channels, send messages with file attachments, react with emojis, and search message history. Should support direct messages and video calls."
];

function setExample(i) {
  document.getElementById('requirementInput').value = EXAMPLES[i];
}

function toast(msg, type='ok') {
  const t = document.getElementById('toast');
  t.textContent = msg; t.className = `show ${type}`;
  setTimeout(() => t.className = '', 3200);
}

function showTab(name) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.tab-panel').forEach(p => p.style.display = 'none');
  document.querySelector(`[data-tab="${name}"]`).classList.add('active');
  document.getElementById(`panel-${name}`).style.display = 'block';
}

async function analyzeRequirement() {
  const req = document.getElementById('requirementInput').value.trim();
  if (!req) { toast('Please enter a business requirement', 'err'); return; }
  const detail = document.getElementById('detailLevel').value;
  const btn  = document.getElementById('analyzeBtn');
  const icon = document.getElementById('analyzeBtnIcon');
  btn.disabled = true; icon.innerHTML = '<span class="loader"></span>';

  document.getElementById('outputArea').innerHTML = `
    <div class="analyzing-overlay">
      <div class="spin-big"></div>
      <p>Analyzing requirement with AI...</p>
      <small>Breaking down modules, schemas & pseudocode</small>
    </div>`;

  try {
    const resp = await fetch(`${API}/analyze`, {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ requirement: req, detail_level: detail })
    });
    const data = await resp.json();
    state.result = data.result;
    state.requirement = req;
    renderOutput(data.result);
    document.getElementById('exportBtn').disabled = false;
    document.getElementById('copyBtn').disabled = false;
    toast('Architecture generated!');
  } catch(e) {
    // Demo fallback
    state.requirement = req;
    state.result = getDemoResult(req);
    renderOutput(state.result);
    document.getElementById('exportBtn').disabled = false;
    document.getElementById('copyBtn').disabled = false;
    toast('Demo mode — backend not running', 'err');
  } finally {
    btn.disabled = false; icon.innerHTML = '⚡';
  }
}

function getDemoResult(req) {
  return {
    summary: "A full-stack web application with RESTful APIs, relational database, and modern frontend for " + req.slice(0,60) + "...",
    modules: [
      { name:"AuthModule", description:"User authentication and authorization", responsibilities:["JWT login/signup","Role-based access control","Session management"], depends_on:[] },
      { name:"CoreModule", description:"Primary business logic engine", responsibilities:["Process business rules","Orchestrate module communication","Input validation"], depends_on:["AuthModule","DataModule"] },
      { name:"DataModule", description:"Database access layer (Repository pattern)", responsibilities:["CRUD operations","Query optimization","Data sanitization"], depends_on:[] },
      { name:"NotificationModule", description:"Multi-channel notification delivery", responsibilities:["Email via SendGrid","Push notifications","In-app alerts"], depends_on:["CoreModule"] },
      { name:"APIGatewayModule", description:"Routing, rate limiting, and versioning", responsibilities:["REST endpoint routing","Rate limiting","API docs via Swagger"], depends_on:["AuthModule","CoreModule"] },
    ],
    database_schemas: [
      { table_name:"Users", description:"User accounts and profiles", fields:[{name:"id",type:"UUID",constraints:"PRIMARY KEY"},{name:"email",type:"VARCHAR(255)",constraints:"UNIQUE, NOT NULL"},{name:"password_hash",type:"TEXT",constraints:"NOT NULL"},{name:"role",type:"ENUM",constraints:"DEFAULT 'user'"},{name:"created_at",type:"TIMESTAMP",constraints:"DEFAULT NOW()"}], relationships:["One User → Many Sessions"] },
      { table_name:"Resources", description:"Core business entities", fields:[{name:"id",type:"UUID",constraints:"PRIMARY KEY"},{name:"user_id",type:"UUID",constraints:"FK → Users.id"},{name:"title",type:"VARCHAR(500)",constraints:"NOT NULL"},{name:"status",type:"ENUM",constraints:"DEFAULT 'active'"},{name:"metadata",type:"JSONB",constraints:"NULLABLE"}], relationships:["FOREIGN KEY user_id → Users ON DELETE CASCADE"] },
    ],
    pseudocode: [
      { function_name:"authenticateUser(email, password)", description:"Validate credentials and issue JWT", steps:["Validate email format", "Query Users WHERE email = :email", "IF not found → throw AuthError", "bcrypt.compare(password, hash)", "IF mismatch → throw AuthError", "Generate JWT token (7d expiry)", "Log to AuditLog", "Return { token, user }"] },
      { function_name:"createResource(userId, data)", description:"Create a new resource with validation", steps:["Verify userId exists", "Validate data against schema", "IF invalid → return { errors }", "BEGIN transaction", "INSERT INTO Resources (…)", "Emit 'resource.created' event", "COMMIT", "Return resource"] },
    ],
    api_endpoints: [
      { method:"POST", path:"/api/auth/login", description:"User login", request_body:{email:"string",password:"string"}, response:{token:"string",user:"object"} },
      { method:"GET",  path:"/api/resources", description:"List resources", request_body:{}, response:{data:"array",total:"number"} },
      { method:"POST", path:"/api/resources", description:"Create resource", request_body:{title:"string"}, response:{id:"uuid"} },
      { method:"PUT",  path:"/api/resources/:id", description:"Update resource", request_body:{title:"string"}, response:{updated:"boolean"} },
      { method:"DELETE",path:"/api/resources/:id", description:"Delete resource", request_body:{}, response:{deleted:"boolean"} },
    ],
    tech_stack: {
      frontend:["React.js — component-based SPA","TypeScript — type safety","Tailwind CSS — utility styling"],
      backend:["Node.js + Express — REST APIs","JWT — stateless auth"],
      database:["PostgreSQL — relational data","Redis — caching & sessions"],
      infrastructure:["Docker — containerization","AWS / Railway — hosting","GitHub Actions — CI/CD"],
      tools:["Swagger — API docs","Jest — testing","ESLint — code quality"]
    },
    architecture_notes: "MVC pattern with service layer. RESTful APIs. JWT-based stateless auth. Event-driven notifications. Repository pattern for data access.",
    estimated_complexity: "Medium",
    estimated_timeline: "4-6 weeks for MVP"
  };
}

function renderOutput(r) {
  document.getElementById('outputArea').innerHTML = `
    <!-- Summary bar -->
    <div class="summary-bar">
      <p>${r.summary}</p>
      <div class="summary-chips">
        <div class="summary-chip chip-complexity">⚡ ${r.estimated_complexity}</div>
        <div class="summary-chip chip-timeline">🗓 ${r.estimated_timeline}</div>
      </div>
    </div>

    <!-- Tabs -->
    <div class="tabs">
      <div class="tab active" data-tab="modules" onclick="showTab('modules')">📦 Modules (${r.modules?.length||0})</div>
      <div class="tab" data-tab="schemas" onclick="showTab('schemas')">🗄 Schemas (${r.database_schemas?.length||0})</div>
      <div class="tab" data-tab="pseudocode" onclick="showTab('pseudocode')">💻 Pseudocode (${r.pseudocode?.length||0})</div>
      <div class="tab" data-tab="api" onclick="showTab('api')">🔌 API (${r.api_endpoints?.length||0})</div>
      <div class="tab" data-tab="stack" onclick="showTab('stack')">🛠 Tech Stack</div>
    </div>

    <!-- Panels -->
    <div class="results-grid">

      <!-- MODULES -->
      <div id="panel-modules" class="tab-panel full-w">
        <div class="rcard">
          <div class="rcard-head">
            <div class="rcard-icon ic-indigo">📦</div>
            <div><div class="rcard-title">System Modules</div><div class="rcard-sub">Core components and their responsibilities</div></div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:.75rem">
            ${(r.modules||[]).map(m=>`
              <div class="module-card">
                <div class="module-name">${m.name}</div>
                <div class="module-desc">${m.description}</div>
                <div class="module-resp">${(m.responsibilities||[]).map(resp=>`<div class="module-resp-item">${resp}</div>`).join('')}</div>
                ${m.depends_on?.length ? `<div class="dep-chips">${m.depends_on.map(d=>`<div class="dep-chip">${d}</div>`).join('')}</div>` : ''}
              </div>`).join('')}
          </div>
        </div>
      </div>

      <!-- SCHEMAS -->
      <div id="panel-schemas" class="tab-panel full-w" style="display:none">
        <div class="rcard">
          <div class="rcard-head">
            <div class="rcard-icon ic-amber">🗄</div>
            <div><div class="rcard-title">Database Schemas</div><div class="rcard-sub">Tables, fields, constraints & relationships</div></div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.2rem">
          ${(r.database_schemas||[]).map(s=>`
            <div class="schema-block">
              <div class="schema-name">${s.table_name}</div>
              <div class="schema-desc">${s.description}</div>
              <table class="schema-table">
                <thead><tr><th>Field</th><th>Type</th><th>Constraints</th></tr></thead>
                <tbody>
                  ${(s.fields||[]).map(f=>`
                    <tr>
                      <td style="font-family:var(--mono);font-size:.78rem;font-weight:600">${f.name}</td>
                      <td><span class="type-badge">${f.type}</span></td>
                      <td><span class="const-text">${f.constraints}</span></td>
                    </tr>`).join('')}
                </tbody>
              </table>
              ${s.relationships?.length ? `<div style="font-size:.75rem;color:var(--muted);margin-top:.5rem">${s.relationships.join(' · ')}</div>` : ''}
            </div>`).join('')}
          </div>
        </div>
      </div>

      <!-- PSEUDOCODE -->
      <div id="panel-pseudocode" class="tab-panel full-w" style="display:none">
        <div class="rcard">
          <div class="rcard-head">
            <div class="rcard-icon ic-emerald">💻</div>
            <div><div class="rcard-title">Pseudocode</div><div class="rcard-sub">Core function logic and flow</div></div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.2rem">
          ${(r.pseudocode||[]).map(fn=>`
            <div class="pseudo-block">
              <div class="pseudo-fn">function ${fn.function_name}</div>
              <div class="pseudo-desc">${fn.description}</div>
              <div class="code-steps">
                ${(fn.steps||[]).map((s,i)=>`
                  <div class="step-line">
                    <span class="step-num">${String(i+1).padStart(2,'0')}</span>
                    <span class="step-text ${s.startsWith('IF')||s.startsWith('BEGIN')||s.startsWith('COMMIT')||s.startsWith('Return')?'kw':s.includes('(')?'fn':''}">${s}</span>
                  </div>`).join('')}
              </div>
            </div>`).join('')}
          </div>
        </div>
      </div>

      <!-- API -->
      <div id="panel-api" class="tab-panel full-w" style="display:none">
        <div class="rcard">
          <div class="rcard-head">
            <div class="rcard-icon ic-teal">🔌</div>
            <div><div class="rcard-title">API Endpoints</div><div class="rcard-sub">RESTful interface design</div></div>
          </div>
          ${(r.api_endpoints||[]).map(ep=>`
            <div class="api-row">
              <div class="method-badge m-${ep.method.toLowerCase()}">${ep.method}</div>
              <div>
                <div class="api-path">${ep.path}</div>
                <div class="api-desc">${ep.description}</div>
                ${Object.keys(ep.request_body||{}).length?`<div style="font-size:.72rem;font-family:var(--mono);color:var(--muted);margin-top:.2rem">Body: ${JSON.stringify(ep.request_body)}</div>`:''}
              </div>
            </div>`).join('')}
        </div>
      </div>

      <!-- TECH STACK + NOTES -->
      <div id="panel-stack" class="tab-panel" style="display:none">
        <div class="rcard">
          <div class="rcard-head">
            <div class="rcard-icon ic-rose">🛠</div>
            <div><div class="rcard-title">Tech Stack</div><div class="rcard-sub">Recommended technologies</div></div>
          </div>
          ${Object.entries(r.tech_stack||{}).map(([layer,items])=>`
            <div class="tech-layer">
              <div class="tech-layer-name">${layer}</div>
              <div class="tech-items">${items.map(i=>`<div class="tech-item">${i}</div>`).join('')}</div>
            </div>`).join('')}
        </div>
      </div>

      <div id="panel-stack-notes" class="tab-panel" style="display:none">
        <div class="rcard">
          <div class="rcard-head">
            <div class="rcard-icon ic-indigo">📐</div>
            <div><div class="rcard-title">Architecture Notes</div><div class="rcard-sub">Design decisions and patterns</div></div>
          </div>
          <p style="font-size:.88rem;line-height:1.7;color:var(--soft)">${r.architecture_notes}</p>
          <div style="display:flex;gap:.75rem;margin-top:1rem;flex-wrap:wrap">
            <div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:8px;padding:.6rem 1rem;font-size:.82rem">
              <strong>Complexity:</strong> ${r.estimated_complexity}
            </div>
            <div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:8px;padding:.6rem 1rem;font-size:.82rem">
              <strong>Timeline:</strong> ${r.estimated_timeline}
            </div>
          </div>
        </div>
      </div>

    </div>
  `;
  // Show stack notes alongside
  document.getElementById('panel-stack').classList.remove('full-w');
  document.getElementById('panel-stack-notes').style.display = 'block';
}

function showTab(name) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.querySelector(`[data-tab="${name}"]`).classList.add('active');
  document.querySelectorAll('.tab-panel').forEach(p => {
    if (p.id === 'panel-stack-notes') return;
    p.style.display = 'none';
    p.classList.remove('full-w');
  });
  const panel = document.getElementById(`panel-${name}`);
  if (!panel) return;
  panel.style.display = 'block';
  if (name === 'stack') {
    panel.classList.remove('full-w');
    document.getElementById('panel-stack-notes').style.display = 'block';
  } else {
    panel.classList.add('full-w');
    document.getElementById('panel-stack-notes').style.display = 'none';
  }
}

async function exportDocx() {
  if (!state.result) return;
  try {
    const resp = await fetch(`${API}/export-docx`, {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ result: state.result, requirement: state.requirement })
    });
    if (resp.ok) {
      const blob = await resp.blob();
      const url  = URL.createObjectURL(blob);
      const a    = document.createElement('a');
      a.href = url; a.download = 'architecture_spec.docx'; a.click();
      toast('Exported as .docx!');
    } else {
      throw new Error('Export failed');
    }
  } catch(e) {
    toast('Install python-docx on backend to export', 'err');
  }
}

function copyJSON() {
  if (!state.result) return;
  navigator.clipboard.writeText(JSON.stringify(state.result, null, 2))
    .then(() => toast('Copied as JSON!'))
    .catch(() => toast('Copy failed', 'err'));
}
