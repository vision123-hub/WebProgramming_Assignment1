(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const requestForm = $('#request-form');
  const requestPath = $('#request-path');
  const requestMethod = $('#request-method');
  const useLocalButton = $('#use-local-server');
  const historyList = $('#request-history');
  const statusNames = { 200: 'OK', 404: 'Not Found', 405: 'Method Not Allowed', 500: 'Internal Server Error' };
  let useLocalServer = false;
  let history = [];
  let sampleStudents = [];
  let students = [];
  let nextStudentId = 1;

  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);

  async function loadSourceExamples() {
    await Promise.all($$('[data-source]').map(async (element) => {
      const file = element.dataset.source;
      try {
        const response = await fetch(`./${file}`);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        element.textContent = await response.text();
      } catch {
        element.textContent = `Could not load ${file}. Run the exercise locally with the command shown above.`;
      }
    }));
  }

  function routeUrl(value, base) {
    const entered = value.trim();
    if (!entered) throw new Error('Enter a request path, such as /time.');
    return new URL(entered.startsWith('/') || /^https?:\/\//i.test(entered) ? entered : `/${entered}`, base);
  }

  function simulatedResponse(method, url) {
    const headers = { 'content-type': 'application/json; charset=utf-8', 'x-lab-mode': 'browser-simulation' };
    if (method !== 'GET') {
      return { status: 405, headers: { ...headers, 'content-type': 'text/plain; charset=utf-8', allow: 'GET' }, body: 'Method Not Allowed' };
    }
    if (url.pathname === '/') {
      return { status: 200, headers: { ...headers, 'content-type': 'text/plain; charset=utf-8' }, body: 'Welcome to my Node.js server!' };
    }
    if (url.pathname === '/time') {
      return { status: 200, headers, body: { currentTime: new Date().toISOString() } };
    }
    if (url.pathname === '/data') {
      const failure = url.searchParams.get('simulateError');
      if (failure === 'read') return { status: 500, headers, body: { error: 'Could not read students data.', demonstration: true } };
      if (failure === 'json') return { status: 500, headers, body: { error: 'Invalid students JSON data.', demonstration: true } };
      return { status: 200, headers, body: sampleStudents.map(({ name, scores }) => ({ name, scores })) };
    }
    return { status: 404, headers: { ...headers, 'content-type': 'text/plain; charset=utf-8' }, body: 'Not Found' };
  }

  function displayBody(body, contentType = '') {
    if (typeof body !== 'string') return JSON.stringify(body, null, 2);
    if (contentType.includes('json')) {
      try { return JSON.stringify(JSON.parse(body), null, 2); } catch { /* show the original response */ }
    }
    return body;
  }

  function setResponse({ method, path, status, statusText, headers, body, source, elapsed }) {
    const code = Number(status);
    const statusLabel = code ? `${code} ${statusText || statusNames[code] || ''}`.trim() : 'NO RESPONSE';
    $('#response-label').textContent = `${method} ${path}`;
    const statusNode = $('#response-status');
    statusNode.textContent = statusLabel;
    statusNode.className = `status-chip ${code >= 400 || !code ? 'status-chip--error' : 'status-chip--ok'}`;
    $('#response-source').textContent = source;
    $('#response-duration').textContent = Number.isFinite(elapsed) ? `${Math.round(elapsed)} ms` : '—';
    $('#response-body code').textContent = displayBody(body, headers?.['content-type'] || headers?.get?.('content-type') || '');
    const headerObject = headers instanceof Headers ? Object.fromEntries(headers.entries()) : headers;
    $('#response-header-list').textContent = headerObject && Object.keys(headerObject).length
      ? Object.entries(headerObject).map(([key, value]) => `${key}: ${value}`).join('\n')
      : 'No response headers.';
  }

  function renderHistory() {
    if (!history.length) {
      historyList.innerHTML = '<li class="history-empty">Requests from this visit will appear here.</li>';
      return;
    }
    historyList.innerHTML = history.map((item, index) => `<li><button class="history-item" type="button" data-history-index="${index}" aria-label="Repeat ${escapeHtml(item.method)} ${escapeHtml(item.path)}, response ${escapeHtml(item.status)}"><span class="history-method">${escapeHtml(item.method)}</span><span class="history-path">${escapeHtml(item.path)}</span><span class="history-code ${item.status >= 400 || !item.status ? 'is-error' : ''}">${escapeHtml(item.status || 'ERR')}</span></button></li>`).join('');
  }

  async function sendRequest(method = requestMethod.value, input = requestPath.value) {
    const started = performance.now();
    const base = useLocalServer ? $('#server-origin').value.trim() : window.location.origin;
    let url;
    try {
      url = routeUrl(input, base);
    } catch (error) {
      setResponse({ method, path: input, status: 0, body: error.message, headers: {}, source: useLocalServer ? 'Local Node server · request not sent' : 'Browser simulator', elapsed: performance.now() - started });
      return;
    }
    const pathLabel = `${url.pathname}${url.search}`;
    if (!useLocalServer) {
      const response = simulatedResponse(method, url);
      setResponse({ method, path: pathLabel, ...response, source: 'Browser simulation · Node.js was not contacted', elapsed: performance.now() - started });
      history.unshift({ method, path: pathLabel, status: response.status });
      history = history.slice(0, 12);
      renderHistory();
      return;
    }

    try {
      const response = await fetch(url, { method, headers: method === 'POST' ? { 'content-type': 'text/plain' } : undefined });
      const text = await response.text();
      setResponse({ method, path: pathLabel, status: response.status, statusText: response.statusText, headers: response.headers, body: text, source: 'Live response · actual local Node.js server', elapsed: performance.now() - started });
      history.unshift({ method, path: pathLabel, status: response.status });
    } catch (error) {
      setResponse({ method, path: pathLabel, status: 0, body: `The local server could not be reached. Start it in the Week 14_2 folder with “npm start”, confirm its PORT in .env, and check the server address above.\n\nDetails: ${error.message}`, headers: {}, source: 'Local Node server · connection failed', elapsed: performance.now() - started });
      history.unshift({ method, path: pathLabel, status: 0 });
    }
    history = history.slice(0, 12);
    renderHistory();
  }

  requestForm.addEventListener('submit', (event) => {
    event.preventDefault();
    sendRequest();
  });
  $$('.route-picks button').forEach((button) => button.addEventListener('click', () => {
    if (button.hasAttribute('data-simulation-only')) setLocalMode(false);
    requestMethod.value = button.dataset.method;
    requestPath.value = button.dataset.path;
    sendRequest(button.dataset.method, button.dataset.path);
  }));
  function setLocalMode(enabled) {
    useLocalServer = enabled;
    useLocalButton.setAttribute('aria-pressed', String(useLocalServer));
    useLocalButton.textContent = useLocalServer ? 'Use simulation' : 'Use local server';
    $('#connection-badge').textContent = useLocalServer ? 'LOCAL SERVER' : 'SIMULATED';
    $('#connection-badge').classList.toggle('is-local', useLocalServer);
    $('#response-source').textContent = useLocalServer ? 'Local Node.js server · ready to connect' : 'Browser simulator · no server required';
  }
  useLocalButton.addEventListener('click', () => setLocalMode(!useLocalServer));
  $('#clear-history').addEventListener('click', () => { history = []; renderHistory(); });
  historyList.addEventListener('click', (event) => {
    const button = event.target.closest('[data-history-index]');
    if (!button) return;
    const item = history[Number(button.dataset.historyIndex)];
    if (!item) return;
    requestMethod.value = item.method;
    requestPath.value = item.path;
    sendRequest(item.method, item.path);
  });

  function calculateGrade(average) {
    if (average >= 90) return 'A';
    if (average >= 80) return 'B';
    if (average >= 70) return 'C';
    if (average >= 60) return 'D';
    return 'F';
  }

  function newStudent(name = '', scores = [0, 0, 0]) {
    return { id: nextStudentId++, name, scores: scores.map(String) };
  }

  function validateStudent(student) {
    const name = student.name.trim();
    const errors = [];
    if (!name) errors.push('name is required');
    if (name.length > 80) errors.push('name must be 80 characters or fewer');
    const scores = student.scores.map((raw) => raw === '' ? NaN : Number(raw));
    if (scores.some((score) => !Number.isFinite(score) || score < 0 || score > 100)) errors.push('each score must be between 0 and 100');
    if (errors.length) return { valid: false, errors };
    const average = scores.reduce((sum, score) => sum + score, 0) / 3;
    const grade = calculateGrade(average);
    return { valid: true, name, scores, average, grade, passed: grade !== 'F' };
  }

  function renderRows() {
    $('#student-rows').innerHTML = students.map((student) => `<tr data-student-row="${student.id}"><td><label class="visually-hidden" for="student-name-${student.id}">Student name</label><input class="student-name" id="student-name-${student.id}" data-field="name" value="${escapeHtml(student.name)}" maxlength="81" aria-label="Student name" /></td>${student.scores.map((score, index) => `<td><label class="visually-hidden" for="student-${student.id}-score-${index}">Score ${index + 1} for ${escapeHtml(student.name || 'student')}</label><input id="student-${student.id}-score-${index}" data-field="score" data-score-index="${index}" type="number" min="0" max="100" step="any" value="${escapeHtml(score)}" aria-label="Score ${index + 1} for ${escapeHtml(student.name || 'student')}" /></td>`).join('')}<td class="average-cell" data-average>—</td><td><span class="grade-mark" data-grade-mark aria-label="No grade">—</span></td><td><button class="remove-student" type="button" data-remove="${student.id}" aria-label="Remove ${escapeHtml(student.name || 'student')}">×</button></td></tr>`).join('');
    refreshGrades();
  }

  function refreshGrades() {
    const validRows = [];
    let invalidRows = 0;
    for (const student of students) {
      const row = $(`[data-student-row="${student.id}"]`);
      if (!row) continue;
      const result = validateStudent(student);
      const nameInput = $('[data-field="name"]', row);
      const scoreInputs = $$('[data-field="score"]', row);
      nameInput.setAttribute('aria-invalid', String(!student.name.trim() || student.name.trim().length > 80));
      scoreInputs.forEach((input, index) => {
        const score = student.scores[index] === '' ? NaN : Number(student.scores[index]);
        input.setAttribute('aria-invalid', String(!Number.isFinite(score) || score < 0 || score > 100));
      });
      const averageCell = $('[data-average]', row);
      const mark = $('[data-grade-mark]', row);
      if (!result.valid) {
        invalidRows++;
        averageCell.textContent = 'Fix input';
        mark.textContent = '—';
        mark.removeAttribute('data-grade');
        mark.setAttribute('aria-label', 'Grade unavailable until inputs are valid');
      } else {
        validRows.push({ student, ...result });
        averageCell.textContent = result.average.toFixed(1);
        mark.textContent = result.grade;
        mark.dataset.grade = result.grade;
        mark.setAttribute('aria-label', `Grade ${result.grade}`);
      }
    }
    $('#stat-total').textContent = students.length;
    $('#stat-average').textContent = validRows.length ? (validRows.reduce((sum, row) => sum + row.average, 0) / validRows.length).toFixed(1) : '—';
    $('#stat-passing').textContent = validRows.filter((row) => row.passed).length;
    $('#stat-failing').textContent = validRows.filter((row) => !row.passed).length;
    $('#distribution-count').textContent = `${validRows.length} valid`;
    const counts = Object.fromEntries(['A', 'B', 'C', 'D', 'F'].map((grade) => [grade, validRows.filter((row) => row.grade === grade).length]));
    $('#grade-distribution').innerHTML = Object.entries(counts).map(([grade, count]) => `<div class="distribution-row" data-grade="${grade}"><span>${grade}</span><div class="distribution-track" role="img" aria-label="Grade ${grade}: ${count} students"><span class="distribution-fill" style="width:${validRows.length ? count / validRows.length * 100 : 0}%"></span></div><span>${count}</span></div>`).join('');
    $('#results-rows').innerHTML = validRows.length ? validRows.map((row) => `<tr><td>${escapeHtml(row.name)}</td><td>${row.average.toFixed(1)}</td><td><span class="grade-mark" data-grade="${row.grade}" aria-label="Grade ${row.grade}">${row.grade}</span></td></tr>`).join('') : '<tr><td colspan="3">No valid student records yet.</td></tr>';
    const validation = $('#grade-validation');
    validation.textContent = invalidRows ? `${invalidRows} ${invalidRows === 1 ? 'student needs' : 'students need'} valid names and three scores from 0 to 100. Invalid rows are excluded from calculations and downloads.` : '';
    $('#download-students').disabled = invalidRows > 0;
    $('#download-grades').disabled = invalidRows > 0;
    return { validRows, invalidRows };
  }

  $('#student-rows').addEventListener('input', (event) => {
    const field = event.target.dataset.field;
    if (!field) return;
    const row = event.target.closest('[data-student-row]');
    const student = students.find((record) => record.id === Number(row.dataset.studentRow));
    if (!student) return;
    if (field === 'name') {
      student.name = event.target.value;
      $$(`[data-score-index]`, row).forEach((input, index) => {
        input.setAttribute('aria-label', `Score ${index + 1} for ${student.name.trim() || 'student'}`);
        const label = $(`label[for="${input.id}"]`, row);
        if (label) label.textContent = `Score ${index + 1} for ${student.name.trim() || 'student'}`;
      });
      const remove = $('[data-remove]', row);
      remove.setAttribute('aria-label', `Remove ${student.name.trim() || 'student'}`);
    } else {
      student.scores[Number(event.target.dataset.scoreIndex)] = event.target.value;
    }
    refreshGrades();
  });
  $('#student-rows').addEventListener('click', (event) => {
    const button = event.target.closest('[data-remove]');
    if (!button) return;
    students = students.filter((student) => student.id !== Number(button.dataset.remove));
    renderRows();
  });
  $('#add-student').addEventListener('click', () => {
    const student = newStudent('New student', [0, 0, 0]);
    students.push(student);
    renderRows();
    $(`#student-name-${student.id}`).focus();
    $(`#student-name-${student.id}`).select();
  });
  $('#reset-students').addEventListener('click', () => {
    students = sampleStudents.map((student) => newStudent(student.name, student.scores));
    renderRows();
    $('#grade-validation').textContent = 'Sample roster restored.';
  });

  function downloadJson(filename, data) {
    const blob = new Blob([`${JSON.stringify(data, null, 2)}\n`], { type: 'application/json' });
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = filename;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
  }
  $('#download-students').addEventListener('click', () => {
    const { validRows, invalidRows } = refreshGrades();
    if (invalidRows) return;
    downloadJson('students.json', validRows.map(({ name, scores }) => ({ name, scores })));
  });
  $('#download-grades').addEventListener('click', () => {
    const { validRows, invalidRows } = refreshGrades();
    if (invalidRows) return;
    downloadJson('grades.json', validRows.map(({ name, scores, average, grade, passed }) => ({ name, scores, average: Number(average.toFixed(1)), grade, passed })));
  });

  fetch('./students.json').then((response) => {
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  }).then((records) => {
    if (!Array.isArray(records) || records.some((student) => typeof student.name !== 'string' || !Array.isArray(student.scores) || student.scores.length !== 3)) throw new Error('Invalid students.json format');
    sampleStudents = records.map(({ name, scores }) => ({ name, scores: scores.map(Number) }));
    students = sampleStudents.map((student) => newStudent(student.name, student.scores));
    renderRows();
  }).catch((error) => {
    $('#grade-validation').textContent = `Could not load students.json: ${error.message}. The grade studio needs this file.`;
    $('#grade-validation').classList.add('validation-message--error');
    $('#grades-terminal').textContent = 'Sample records could not be loaded. Check that students.json is available beside this page.';
  });

  loadSourceExamples();
})();
