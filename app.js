/* ============================================================
   NSANGI PRIMARY SCHOOL — P7 CLASS WEBSITE
   app.js — Interactive features
   ============================================================ */

// ── Footer year ───────────────────────────────────────────
document.getElementById('footerYear').textContent =
  '© ' + new Date().getFullYear() + ' Nsangi Primary School';

// ── Active nav link highlighting on scroll ────────────────
(function () {
  var sections = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('.nav-link');

  function onScroll() {
    var scrollY = window.scrollY + 120;
    sections.forEach(function (sec) {
      if (scrollY >= sec.offsetTop && scrollY < sec.offsetTop + sec.offsetHeight) {
        navLinks.forEach(function (a) { a.classList.remove('active'); });
        var link = document.querySelector('.nav-link[href="#' + sec.id + '"]');
        if (link) link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  // Style the active link
  var style = document.createElement('style');
  style.textContent = '.nav-link.active { background: rgba(255,255,255,0.22); color:#fff; border-color:rgba(255,255,255,0.55); }';
  document.head.appendChild(style);
})();

// ── Homework: toggle done ─────────────────────────────────
function toggleDone(btn) {
  var item = btn.closest('.homework-item');
  var dot  = item.querySelector('.hw-status-dot');
  if (item.classList.contains('done')) {
    item.classList.replace('done', 'pending');
    dot.classList.replace('done', 'pending');
    btn.title = 'Mark as done';
  } else {
    item.classList.replace('pending', 'done');
    dot.classList.replace('pending', 'done');
    btn.title = 'Mark as pending';
  }
}

// ── Homework: add new assignment ──────────────────────────
function addHomework() {
  var subject = document.getElementById('hwSubject').value;
  var due     = document.getElementById('hwDue').value.trim();
  var title   = document.getElementById('hwTitle').value.trim();
  var desc    = document.getElementById('hwDesc').value.trim();

  if (!subject || !title) {
    alert('Please fill in at least the subject and title.');
    return;
  }

  var subjectLabels = {
    'math-tag':      'Mathematics',
    'english-tag':   'English',
    'science-tag':   'Science',
    'sst-tag':       'SST',
    're-tag':        'R.E.',
    'kiswahili-tag': 'Kiswahili'
  };

  var item = document.createElement('div');
  item.className = 'homework-item pending';
  item.innerHTML =
    '<div class="hw-status-dot pending"></div>' +
    '<div class="hw-content">' +
      '<div class="hw-header">' +
        '<span class="hw-subject ' + subject + '">' + (subjectLabels[subject] || subject) + '</span>' +
        (due ? '<span class="hw-due">Due: ' + escapeHtml(due) + '</span>' : '') +
      '</div>' +
      '<p class="hw-title">' + escapeHtml(title) + '</p>' +
      (desc ? '<p class="hw-desc">' + escapeHtml(desc) + '</p>' : '') +
    '</div>' +
    '<button class="hw-check-btn" onclick="toggleDone(this)" title="Mark as done">✓</button>';

  document.getElementById('homeworkList').appendChild(item);

  // Clear form
  document.getElementById('hwSubject').value = '';
  document.getElementById('hwDue').value = '';
  document.getElementById('hwTitle').value = '';
  document.getElementById('hwDesc').value = '';

  // Scroll to the new item
  item.scrollIntoView({ behavior: 'smooth', block: 'center' });
  item.style.outline = '2px solid #2d7a4f';
  setTimeout(function () { item.style.outline = ''; }, 1500);
}

// ── News: add announcement ────────────────────────────────
function addNews() {
  var type  = document.getElementById('newsType').value;
  var date  = document.getElementById('newsDate').value.trim();
  var title = document.getElementById('newsTitle').value.trim();
  var body  = document.getElementById('newsBody').value.trim();

  if (!title) {
    alert('Please enter a title for the announcement.');
    return;
  }

  var typeLabels = {
    'info-badge':    'Academic',
    'urgent-badge':  'Urgent',
    'event-badge':   'Event',
    'general-badge': 'General'
  };

  var card = document.createElement('article');
  card.className = 'news-card' + (type === 'urgent-badge' ? ' urgent' : '');
  card.innerHTML =
    '<div class="news-badge ' + type + '">' + (typeLabels[type] || type) + '</div>' +
    (date ? '<div class="news-date">' + escapeHtml(date) + '</div>' : '') +
    '<h3 class="news-title">' + escapeHtml(title) + '</h3>' +
    (body ? '<p class="news-body">' + escapeHtml(body) + '</p>' : '');

  var list = document.getElementById('newsList');
  list.insertBefore(card, list.firstChild);

  // Clear form
  document.getElementById('newsDate').value = '';
  document.getElementById('newsTitle').value = '';
  document.getElementById('newsBody').value = '';

  card.scrollIntoView({ behavior: 'smooth', block: 'center' });
  card.style.outline = '2px solid #2d7a4f';
  setTimeout(function () { card.style.outline = ''; }, 1500);
}

// ── Gallery: add uploaded photo ───────────────────────────
function addPhoto(event) {
  var file = event.target.files[0];
  if (!file) return;

  var reader = new FileReader();
  reader.onload = function (e) {
    var grid = document.querySelector('.gallery-grid');
    var uploadTile = document.querySelector('.upload-tile');

    var newItem = document.createElement('div');
    newItem.className = 'gallery-item';
    newItem.style.cssText = '--hue:0deg; --sat:0%; --light:50%;';

    var img = document.createElement('img');
    img.src = e.target.result;
    img.alt = file.name;

    newItem.appendChild(img);
    grid.insertBefore(newItem, uploadTile);

    // Reset file input so same file can be selected again
    event.target.value = '';
  };
  reader.readAsDataURL(file);
}

// ── Utility: escape HTML ──────────────────────────────────
function escapeHtml(text) {
  var div = document.createElement('div');
  div.appendChild(document.createTextNode(text));
  return div.innerHTML;
}

// ── Hamburger menu toggle ─────────────────────────────────
(function () {
  var btn   = document.getElementById('hamburger');
  var links = document.getElementById('stickyLinks');
  if (!btn || !links) return;

  btn.addEventListener('click', function () {
    var isOpen = links.classList.toggle('open');
    btn.classList.toggle('open', isOpen);
    btn.setAttribute('aria-expanded', isOpen);
  });

  // Close menu when a link is clicked
  links.querySelectorAll('.snav-link').forEach(function (a) {
    a.addEventListener('click', function () {
      links.classList.remove('open');
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded', false);
    });
  });
})();

// ── Active sticky nav link on scroll ─────────────────────
(function () {
  var sections  = document.querySelectorAll('section[id]');
  var snavLinks = document.querySelectorAll('.snav-link');

  function onScrollNav() {
    var scrollY = window.scrollY + 80;
    sections.forEach(function (sec) {
      if (scrollY >= sec.offsetTop && scrollY < sec.offsetTop + sec.offsetHeight) {
        snavLinks.forEach(function (a) { a.classList.remove('active'); });
        var link = document.querySelector('.snav-link[href="#' + sec.id + '"]');
        if (link) link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', onScrollNav, { passive: true });
})();

// ── Class photo upload ────────────────────────────────────
function setClassPhoto(event) {
  var file = event.target.files[0];
  if (!file) return;
  var reader = new FileReader();
  reader.onload = function (e) {
    var placeholder = document.querySelector('.jumbotron-photo-placeholder');
    var img = document.getElementById('classPhotoImg');
    if (placeholder) placeholder.style.display = 'none';
    if (img) {
      img.src = e.target.result;
      img.style.display = 'block';
    }
    event.target.value = '';
  };
  reader.readAsDataURL(file);
}

// ── Student photo upload ──────────────────────────────────
function setStudentPhoto(input) {
  var file = input.files[0];
  if (!file) return;
  var reader = new FileReader();
  reader.onload = function (e) {
    var avatar = input.closest('.person-photo-wrap').querySelector('.student-avatar');
    if (avatar) {
      // Replace SVG with image
      avatar.innerHTML = '<img src="' + e.target.result + '" alt="Student photo" />';
    }
    input.value = '';
  };
  reader.readAsDataURL(file);
}
