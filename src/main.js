import './style.css'

const icon = (name, size = 20) => {
  const icons = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    compass: '<circle cx="12" cy="12" r="10"/><polygon points="16 8 14 14 8 16 10 10 16 8"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    certificate: '<circle cx="12" cy="8" r="6"/><path d="M8.21 13.89 7 22l5-3 5 3-1.21-8.12"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06-2.83 2.83-.06-.06A1.65 1.65 0 0 0 15 19.4a1.65 1.65 0 0 0-1 .6l-.09.1V23h-4v-3.1l-.09-.1a1.65 1.65 0 0 0-1-.6 1.65 1.65 0 0 0-1.82.33l-.06.06-2.83-2.83.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-.6-1l-.1-.09H1v-4h2.9l.1-.09a1.65 1.65 0 0 0 .6-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06 2.83-2.83.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-.6l.09-.1V1h4v2.9l.09.1a1.65 1.65 0 0 0 1 .6 1.65 1.65 0 0 0 1.82-.33l.06-.06 2.83 2.83-.06.06A1.65 1.65 0 0 0 19.4 9c.2.39.4.73.6 1l.1.09H23v4h-2.9l-.1.09c-.2.27-.4.61-.6.82z"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
    chevron: '<path d="m9 18 6-6-6-6"/>',
    play: '<polygon points="5 3 19 12 5 21 5 3"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>'
  }
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`
}

document.querySelector('#app').innerHTML = `
  <aside class="sidebar">
    <a class="brand" href="#" aria-label="Abulawizat AI Islamic Academy">
      <span class="brand-mark">
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <path d="M24 5c-7 5-12 12-12 20 0 7 5 12 12 15 7-3 12-8 12-15 0-8-5-15-12-20Z"/>
          <path d="M24 12v21M17 18l7 5 7-5M18 31l6-6 6 6"/>
        </svg>
      </span>
      <span class="brand-name"><strong>Abulawizat</strong><small>AI Islamic Academy</small></span>
    </a>

    <nav class="nav" aria-label="Primary navigation">
      <a class="nav-item active" href="#">${icon('grid')}<span>Overview</span></a>
      <a class="nav-item" href="#">${icon('book')}<span>My Learning</span></a>
      <a class="nav-item" href="#">${icon('compass')}<span>Explore</span></a>
      <a class="nav-item" href="#">${icon('users')}<span>Community</span></a>
      <a class="nav-item" href="#">${icon('certificate')}<span>Certificates</span></a>
    </nav>

    <div class="sidebar-bottom">
      <a class="nav-item" href="#">${icon('settings')}<span>Settings</span></a>
      <button class="profile-mini" type="button">
        <span class="avatar">AZ</span>
        <span class="profile-copy"><strong>Ahmad Z.</strong><small>Student</small></span>
        ${icon('more', 18)}
      </button>
    </div>
  </aside>

  <main class="main">
    <header class="topbar">
      <button class="mobile-menu" type="button" aria-label="Open menu">
        <span></span><span></span><span></span>
      </button>
      <div class="search">
        ${icon('search', 18)}
        <input type="search" placeholder="Search courses, topics, mentors..." aria-label="Search" />
        <kbd>⌘ K</kbd>
      </div>
      <div class="top-actions">
        <button class="icon-button" type="button" aria-label="Notifications">
          ${icon('bell', 20)}
          <span class="notification-dot"></span>
        </button>
        <div class="top-avatar">AZ</div>
      </div>
    </header>

    <div class="content">
      <section class="welcome">
        <div>
          <p class="eyebrow">MONDAY, 12 DECEMBER</p>
          <h1>Assalamu alaikum, Ahmad</h1>
          <p class="welcome-subtitle">Continue your journey in knowledge and purposeful AI.</p>
        </div>
        <button class="primary-button" type="button">Explore courses ${icon('arrow', 17)}</button>
      </section>

      <section class="hero-grid">
        <article class="continue-card">
          <div class="continue-header">
            <div>
              <span class="card-label">CONTINUE LEARNING</span>
              <h2>Introduction to AI &amp; Ethics</h2>
            </div>
            <span class="lesson-count">Lesson 4 of 8</span>
          </div>
          <div class="course-progress">
            <div class="progress-copy"><span>Course progress</span><strong>50%</strong></div>
            <div class="progress-track"><span style="width:50%"></span></div>
          </div>
          <div class="lesson-preview">
            <div class="lesson-art" role="img" aria-label="Abstract geometric Islamic pattern">
              <div class="pattern"></div>
              <button class="play-button" type="button" aria-label="Play lesson">${icon('play', 18)}</button>
            </div>
            <div class="lesson-info">
              <div>
                <span class="lesson-kicker">UP NEXT</span>
                <h3>AI in Daily Muslim Life</h3>
                <p>${icon('clock', 15)} 18 min lesson</p>
              </div>
              <button class="round-button" type="button" aria-label="Open lesson">${icon('chevron', 19)}</button>
            </div>
          </div>
        </article>

        <aside class="stats-card">
          <div class="stats-header">
            <span>Learning streak</span>
            <button type="button" aria-label="More options">${icon('more', 18)}</button>
          </div>
          <div class="streak-main">
            <div class="streak-number">12</div>
            <div><strong>days</strong><span>Personal best: 18</span></div>
          </div>
          <div class="week">
            ${['M','T','W','T','F','S','S'].map((day, i) => `
              <div class="${i < 5 ? 'done' : i === 5 ? 'today' : ''}">
                <span>${day}</span>
                <b>${i < 5 ? '✓' : i === 5 ? '•' : ''}</b>
              </div>
            `).join('')}
          </div>
          <div class="weekly-target">
            <div class="target-ring"><span>75%</span></div>
            <div><strong>Weekly goal</strong><span>3 of 4 lessons</span></div>
          </div>
        </aside>
      </section>

      <section class="section courses-section">
        <div class="section-heading">
          <div>
            <p class="section-kicker">CURATED FOR YOU</p>
            <h2>Popular courses</h2>
          </div>
          <a href="#">View all ${icon('arrow', 16)}</a>
        </div>
        <div class="course-grid">
          <article class="course-card">
            <div class="course-cover prompt-cover">
              <span class="course-category">BEGINNER</span>
              <div class="prompt-window">
                <span></span><span></span><span></span>
                <p>Write with wisdom</p>
              </div>
            </div>
            <div class="course-body">
              <h3>Prompt Engineering for Muslims</h3>
              <p>By Ustadh Ibrahim Noor</p>
              <div class="course-meta"><span>${icon('clock', 14)} 6h 30m</span><span>12 lessons</span></div>
            </div>
          </article>
          <article class="course-card">
            <div class="course-cover ethics-cover">
              <span class="course-category">ESSENTIAL</span>
              <div class="ethics-symbol">
                <span>موازنة</span>
              </div>
            </div>
            <div class="course-body">
              <h3>AI Ethics in Islam</h3>
              <p>By Dr. Maryam Hassan</p>
              <div class="course-meta"><span>${icon('clock', 14)} 4h 15m</span><span>8 lessons</span></div>
            </div>
          </article>
          <article class="course-card">
            <div class="course-cover build-cover">
              <span class="course-category">INTERMEDIATE</span>
              <div class="build-symbol"><i></i><i></i><i></i></div>
            </div>
            <div class="course-body">
              <h3>Build Your First AI Project</h3>
              <p>By Brother Yusuf Khan</p>
              <div class="course-meta"><span>${icon('clock', 14)} 8h 00m</span><span>16 lessons</span></div>
            </div>
          </article>
        </div>
      </section>

      <section class="section bottom-grid">
        <article class="schedule-card">
          <div class="section-heading compact">
            <div>
              <p class="section-kicker">YOUR CALENDAR</p>
              <h2>Upcoming</h2>
            </div>
            <button type="button" aria-label="Open calendar">${icon('calendar', 19)}</button>
          </div>
          <div class="events">
            <div class="event">
              <div class="date-box"><strong>14</strong><span>DEC</span></div>
              <div class="event-info"><span>LIVE SESSION · 7:00 PM</span><h3>Halal AI: Building with Amanah</h3><p>with Ustadh Ibrahim Noor</p></div>
              <button type="button">Join</button>
            </div>
            <div class="event">
              <div class="date-box cream"><strong>18</strong><span>DEC</span></div>
              <div class="event-info"><span>COMMUNITY · 4:30 PM</span><h3>AI Study Circle</h3><p>Weekly brothers &amp; sisters circle</p></div>
              <button type="button" class="secondary">View</button>
            </div>
          </div>
        </article>

        <aside class="quote-card">
          <span class="quote-mark">“</span>
          <blockquote>Knowledge is a form of worship when it brings benefit to creation.</blockquote>
          <p>— Weekly reflection</p>
        </aside>
      </section>
    </div>
  </main>
`

const mobileMenu = document.querySelector('.mobile-menu')
const sidebar = document.querySelector('.sidebar')

mobileMenu.addEventListener('click', () => {
  sidebar.classList.toggle('open')
})

document.querySelectorAll('.nav-item').forEach((item) => {
  item.addEventListener('click', (event) => {
    event.preventDefault()
    document.querySelectorAll('.nav-item').forEach((navItem) => navItem.classList.remove('active'))
    item.classList.add('active')
  })
})
