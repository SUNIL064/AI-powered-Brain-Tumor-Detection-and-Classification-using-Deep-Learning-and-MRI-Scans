/**
 * Mathalapuram Sunil — Advanced React 18 Personal Portfolio
 * Zero-build modular React architecture (works seamlessly on file:// and static hosts).
 */

(function () {
  'use strict';

  const { useState, useEffect, useMemo, useRef, useCallback, createElement: h } = React;

  /* --------------------------------------------------------------------------
     Portfolio Data (Strictly Factual — No Fabricated Details)
     -------------------------------------------------------------------------- */
  const PROFILE = {
    name: 'Mathalapuram Sunil',
    shortName: 'M. Sunil',
    title: 'Computer Science Undergraduate | Aspiring Software Developer',
    location: 'Hyderabad, India',
    email: 'rajasunil191@gmail.com',
    phone: '+91 80198 13064',
    phoneHref: 'tel:+918019813064',
    github: 'https://github.com/SUNIL064',
    linkedin: 'https://www.linkedin.com/in/sunil-mathalapuram-3a46b82a5/',
    resumeUrl: 'assets/resume.pdf',
    photoUrl: 'assets/profile.jpg',
    caption: 'Software Developer in Progress',
    headline: 'Building thoughtful digital experiences through code.',
    heroIntro:
      'Final-year Computer Science & Engineering student with a strong foundation in programming, databases, and problem-solving. Passionate about software development, artificial intelligence, and creating reliable, practical applications.',
    softSkills: 'Communication, Teamwork, Leadership, Quick Learning',
    languages: 'English, Telugu, Hindi'
  };

  const NAV_ITEMS = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' }
  ];

  const SKILL_CATEGORIES = [
    {
      id: 'programming',
      group: 'programming',
      title: 'Programming',
      icon: 'code',
      items: ['Python', 'C', 'JavaScript', 'TypeScript']
    },
    {
      id: 'web',
      group: 'web',
      title: 'Web Development',
      icon: 'monitor',
      items: ['React', 'Node.js', 'Express', 'Flask']
    },
    {
      id: 'databases',
      group: 'data',
      title: 'Databases',
      icon: 'database',
      items: ['SQL', 'MySQL', 'PostgreSQL']
    },
    {
      id: 'libraries',
      group: 'data',
      title: 'Libraries & Frameworks',
      icon: 'layers',
      items: ['OpenCV', 'TensorFlow', 'Scikit-learn']
    },
    {
      id: 'tools',
      group: 'tools',
      title: 'Tools',
      icon: 'wrench',
      items: ['VS Code', 'Eclipse', 'Git', 'GitHub']
    },
    {
      id: 'core',
      group: 'tools',
      title: 'Core Concepts',
      icon: 'cpu',
      items: ['Data Structures & Algorithms', 'DBMS', 'OOP']
    }
  ];

  const SKILL_FILTERS = [
    { id: 'all', label: 'All' },
    { id: 'programming', label: 'Programming' },
    { id: 'web', label: 'Web' },
    { id: 'data', label: 'Data & AI' },
    { id: 'tools', label: 'Tools & Core' }
  ];

  const PROJECTS = [
    {
      id: 'brain-tumor-detection',
      number: 'Project 01',
      category: 'ai',
      type: 'Deep Learning · Academic',
      title: 'Brain Tumor Detection Using Deep Learning',
      summary:
        'Developed an academic deep-learning-based project to analyze brain MRI images for brain tumor identification.',
      image: 'assets/project-images/brain-tumor-detection.svg',
      imageAlt: 'Architecture pipeline illustration for Brain Tumor Detection Using Deep Learning',
      highlights: [
        ['OpenCV', ' for image preprocessing.'],
        ['TensorFlow', ' for deep learning.'],
        ['Scikit-learn', ' for model development and analysis.']
      ],
      details:
        'Explored image analysis and machine-learning techniques to support automated medical image classification using structured preprocessing and deep learning workflows.',
      workflow: [
        {
          step: '01',
          title: 'Preprocessing',
          text: 'MRI images are prepared and normalized using OpenCV before entering the model.'
        },
        {
          step: '02',
          title: 'Model Training',
          text: 'Deep learning layers built with TensorFlow extract visual features for identification.'
        },
        {
          step: '03',
          title: 'Analysis',
          text: 'Scikit-learn supports model development, structuring, and result analysis.'
        }
      ],
      tags: ['Python', 'OpenCV', 'TensorFlow', 'Scikit-learn'],
      repoUrl: 'https://github.com/SUNIL064/AI-powered-Brain-Tumor-Detection-and-Classification-using-Deep-Learning-and-MRI-Scans',
      reverse: false
    },
    {
      id: 'vote-sphere',
      number: 'Project 02',
      category: 'fullstack',
      type: 'Full-Stack · Prototype',
      title: 'Vote Sphere – Secure Remote Voting System',
      summary:
        'Developed a web-based remote voting prototype with simulated voter authentication, eligibility verification, and digital ballot submission workflows.',
      image: 'assets/project-images/vote-sphere.svg',
      imageAlt: 'Application workflow illustration for Vote Sphere secure remote voting system',
      highlights: [
        ['AES-256-GCM encryption', ', SHA-256 hashing, and Merkle-based verification.'],
        ['React & TypeScript', ' frontend interface for voting workflows.'],
        ['Node.js, Express, PostgreSQL & Prisma ORM', ' backend and data layer.']
      ],
      details:
        'Built end-to-end prototype workflows demonstrating ballot integrity and auditability by combining browser-based cryptography with a structured full-stack web architecture.',
      workflow: [
        {
          step: '01',
          title: 'Client Encryption',
          text: 'Ballots are encrypted in the browser using AES-256-GCM prior to submission.'
        },
        {
          step: '02',
          title: 'Integrity Checks',
          text: 'SHA-256 hashing and Merkle-based verification demonstrate tamper-evident auditing.'
        },
        {
          step: '03',
          title: 'API & Storage',
          text: 'Node.js, Express, PostgreSQL, and Prisma ORM manage voter workflows and records.'
        }
      ],
      tags: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Prisma ORM', 'AES-256-GCM', 'SHA-256'],
      repoUrl: PROFILE.github,
      reverse: true
    }
  ];

  const PROJECT_FILTERS = [
    { id: 'all', label: 'All Projects' },
    { id: 'ai', label: 'AI & Deep Learning' },
    { id: 'fullstack', label: 'Full-Stack & Security' }
  ];

  const EDUCATION = [
    {
      period: 'August 2023 – June 2027',
      degree: 'B.Tech – Computer Science and Engineering',
      institution: 'Guru Nanak Institute of Technology, Hyderabad',
      badge: 'CGPA: 8.70/10'
    },
    {
      period: 'Higher Secondary Education',
      degree: 'Intermediate',
      institution: 'Sri Chaitanya Junior College',
      badge: 'Percentage: 96.9%'
    }
  ];

  const CERTIFICATIONS = [
    { title: 'Python Fundamentals', subtitle: 'Core programming & scripting', icon: 'award' },
    { title: 'SQL – Intermediate', subtitle: 'Relational queries & data modeling', icon: 'database' },
    { title: 'Introduction to AI Tools – IBM SkillsBuild', subtitle: 'Applied AI foundations & tools', icon: 'bot' },
    { title: 'Data Structures and Algorithms Basics', subtitle: 'Algorithmic thinking & problem-solving', icon: 'branch' }
  ];

  /* --------------------------------------------------------------------------
     Clean Crisp Inline SVG Icons
     -------------------------------------------------------------------------- */
  function Icon({ name, size = 18, className = '' }) {
    const common = {
      viewBox: '0 0 24 24',
      width: size,
      height: size,
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.75,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      className: className || undefined,
      'aria-hidden': 'true'
    };

    const icons = {
      github: [
        h('path', {
          key: 1,
          d: 'M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21'
        })
      ],
      linkedin: [
        h('path', { key: 1, d: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z' }),
        h('rect', { key: 2, x: 2, y: 9, width: 4, height: 12 }),
        h('circle', { key: 3, cx: 4, cy: 4, r: 2 })
      ],
      mail: [
        h('rect', { key: 1, x: 2, y: 4, width: 20, height: 16, rx: 2 }),
        h('path', { key: 2, d: 'm22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7' })
      ],
      phone: [
        h('path', { key: 1, d: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z' })
      ],
      arrowRight: [
        h('path', { key: 1, d: 'M5 12h14' }),
        h('path', { key: 2, d: 'm12 5 7 7-7 7' })
      ],
      arrowDown: [
        h('path', { key: 1, d: 'M12 5v14' }),
        h('path', { key: 2, d: 'm19 12-7 7-7-7' })
      ],
      download: [
        h('path', { key: 1, d: 'M12 3v12' }),
        h('path', { key: 2, d: 'm7 10 5 5 5-5' }),
        h('path', { key: 3, d: 'M5 20h14' })
      ],
      external: [
        h('path', { key: 1, d: 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6' }),
        h('polyline', { key: 2, points: '15 3 21 3 21 9' }),
        h('line', { key: 3, x1: 10, y1: 14, x2: 21, y2: 3 })
      ],
      copy: [
        h('rect', { key: 1, x: 9, y: 9, width: 13, height: 13, rx: 2 }),
        h('path', { key: 2, d: 'M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1' })
      ],
      sun: [
        h('circle', { key: 1, cx: 12, cy: 12, r: 4 }),
        h('path', { key: 2, d: 'M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41' })
      ],
      moon: [
        h('path', { key: 1, d: 'M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z' })
      ],
      close: [
        h('path', { key: 1, d: 'M18 6 6 18M6 6l12 12' })
      ],
      code: [
        h('polyline', { key: 1, points: '16 18 22 12 16 6' }),
        h('polyline', { key: 2, points: '8 6 2 12 8 18' })
      ],
      monitor: [
        h('rect', { key: 1, x: 2, y: 3, width: 20, height: 14, rx: 2 }),
        h('line', { key: 2, x1: 8, y1: 21, x2: 16, y2: 21 }),
        h('line', { key: 3, x1: 12, y1: 17, x2: 12, y2: 21 })
      ],
      database: [
        h('ellipse', { key: 1, cx: 12, cy: 5, rx: 9, ry: 3 }),
        h('path', { key: 2, d: 'M21 12c0 1.66-4 3-9 3s-9-1.34-9-3' }),
        h('path', { key: 3, d: 'M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5' })
      ],
      layers: [
        h('path', { key: 1, d: 'M12 2L2 7l10 5 10-5-10-5z' }),
        h('path', { key: 2, d: 'M2 17l10 5 10-5' }),
        h('path', { key: 3, d: 'M2 12l10 5 10-5' })
      ],
      wrench: [
        h('path', { key: 1, d: 'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z' })
      ],
      cpu: [
        h('rect', { key: 1, x: 4, y: 4, width: 16, height: 16, rx: 2 }),
        h('rect', { key: 2, x: 9, y: 9, width: 6, height: 6 }),
        h('line', { key: 3, x1: 9, y1: 1, x2: 9, y2: 4 }),
        h('line', { key: 4, x1: 15, y1: 1, x2: 15, y2: 4 }),
        h('line', { key: 5, x1: 9, y1: 20, x2: 9, y2: 23 }),
        h('line', { key: 6, x1: 15, y1: 20, x2: 15, y2: 23 }),
        h('line', { key: 7, x1: 20, y1: 9, x2: 23, y2: 9 }),
        h('line', { key: 8, x1: 20, y1: 14, x2: 23, y2: 14 }),
        h('line', { key: 9, x1: 1, y1: 9, x2: 4, y2: 9 }),
        h('line', { key: 10, x1: 1, y1: 14, x2: 4, y2: 14 })
      ],
      graduation: [
        h('path', { key: 1, d: 'M22 10v6M2 10l10-5 10 5-10 5z' }),
        h('path', { key: 2, d: 'M6 12v5c3 3 9 3 12 0v-5' })
      ],
      sparkles: [
        h('circle', { key: 1, cx: 12, cy: 12, r: 3 }),
        h('path', { key: 2, d: 'M12 2v3M12 19v3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M2 12h3M19 12h3M4.93 19.07l2.12-2.12M16.95 7.05l2.12-2.12' })
      ],
      book: [
        h('path', { key: 1, d: 'M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z' }),
        h('path', { key: 2, d: 'M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z' })
      ],
      award: [
        h('circle', { key: 1, cx: 12, cy: 8, r: 6 }),
        h('path', { key: 2, d: 'M15.477 12.89 17 22l-5-3-5 3 1.523-9.11' })
      ],
      bot: [
        h('path', { key: 1, d: 'M12 2a4 4 0 0 1 4 4v1h1a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-8a3 3 0 0 1 3-3h1V6a4 4 0 0 1 4-4z' }),
        h('circle', { key: 2, cx: 9.5, cy: 13.5, r: 1 }),
        h('circle', { key: 3, cx: 14.5, cy: 13.5, r: 1 })
      ],
      branch: [
        h('line', { key: 1, x1: 6, y1: 3, x2: 6, y2: 15 }),
        h('circle', { key: 2, cx: 18, cy: 6, r: 3 }),
        h('circle', { key: 3, cx: 6, cy: 18, r: 3 }),
        h('path', { key: 4, d: 'M18 9a9 9 0 0 1-9 9' })
      ],
      mapPin: [
        h('path', { key: 1, d: 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z' }),
        h('circle', { key: 2, cx: 12, cy: 10, r: 3 })
      ]
    };

    return h('svg', common, icons[name] || null);
  }

  /* --------------------------------------------------------------------------
     Monogram Logo Component
     -------------------------------------------------------------------------- */
  function Monogram({ size = 38 }) {
    return h(
      'svg',
      { viewBox: '0 0 40 40', width: size, height: size, fill: 'none', 'aria-hidden': 'true' },
      h('rect', { x: 1, y: 1, width: 38, height: 38, rx: 6, style: { fill: 'var(--monogram-bg)' } }),
      h(
        'text',
        {
          x: 20,
          y: 25.5,
          textAnchor: 'middle',
          fontFamily: 'Lora, Georgia, serif',
          fontSize: 14.5,
          fontWeight: 600,
          letterSpacing: '0.06em',
          style: { fill: 'var(--monogram-fg)' }
        },
        'MS'
      )
    );
  }

  /* --------------------------------------------------------------------------
     Spotlight Card (Subtle Radial Hover Follow)
     -------------------------------------------------------------------------- */
  function SpotlightCard({ as = 'div', className = '', children, ...rest }) {
    const handleMove = useCallback(function (e) {
      const rect = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
    }, []);

    return h(as, { className: `spotlight-card ${className}`.trim(), onMouseMove: handleMove, ...rest }, children);
  }

  /* --------------------------------------------------------------------------
     Navbar Component
     -------------------------------------------------------------------------- */
  function Navbar({ activeSection, scrolled, progress, theme, onToggleTheme, menuOpen, setMenuOpen }) {
    return h(
      'header',
      { className: `site-header${scrolled ? ' scrolled' : ''}` },
      h(
        'div',
        { className: 'scroll-progress-track', 'aria-hidden': 'true' },
        h('div', {
          className: 'scroll-progress-fill',
          style: { transform: `scaleX(${progress})` }
        })
      ),
      h(
        'div',
        { className: 'container nav-container' },
        h(
          'a',
          { href: '#home', className: 'brand', 'aria-label': `${PROFILE.name} — Home` },
          h('span', { className: 'brand-monogram' }, h(Monogram, { size: 38 })),
          h('span', { className: 'brand-name' }, PROFILE.shortName)
        ),
        h(
          'nav',
          { className: 'nav-desktop', 'aria-label': 'Primary navigation' },
          h(
            'ul',
            { className: 'nav-links' },
            NAV_ITEMS.map((item) =>
              h(
                'li',
                { key: item.id },
                h(
                  'a',
                  {
                    href: `#${item.id}`,
                    className: `nav-link${activeSection === item.id ? ' active' : ''}`
                  },
                  item.label
                )
              )
            )
          )
        ),
        h(
          'div',
          { className: 'nav-actions' },
          h(
            'button',
            {
              type: 'button',
              className: 'theme-toggle',
              onClick: onToggleTheme,
              'aria-label': theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme',
              title: theme === 'dark' ? 'Switch to warm ivory theme' : 'Switch to midnight slate theme'
            },
            h(Icon, { name: theme === 'dark' ? 'sun' : 'moon', size: 17 })
          ),
          h('a', { href: '#contact', className: 'btn btn-nav' }, 'Let\u2019s Talk'),
          h(
            'button',
            {
              type: 'button',
              className: `menu-toggle${menuOpen ? ' open' : ''}`,
              'aria-label': 'Toggle navigation menu',
              'aria-expanded': String(menuOpen),
              onClick: () => setMenuOpen((prev) => !prev)
            },
            h('span', { className: 'menu-line' }),
            h('span', { className: 'menu-line' }),
            h('span', { className: 'menu-line' })
          )
        )
      ),
      h(
        'div',
        { className: `mobile-menu${menuOpen ? ' open' : ''}`, 'aria-hidden': String(!menuOpen) },
        h(
          'nav',
          { 'aria-label': 'Mobile navigation' },
          h(
            'ul',
            { className: 'mobile-nav-links' },
            NAV_ITEMS.map((item) =>
              h(
                'li',
                { key: item.id },
                h(
                  'a',
                  {
                    href: `#${item.id}`,
                    className: `mobile-nav-link${activeSection === item.id ? ' active' : ''}`,
                    onClick: () => setMenuOpen(false)
                  },
                  item.label
                )
              )
            )
          ),
          h(
            'div',
            { className: 'mobile-menu-footer' },
            h(
              'a',
              {
                href: PROFILE.resumeUrl,
                download: 'Mathalapuram_Sunil_Resume.pdf',
                className: 'btn btn-primary btn-block'
              },
              h(Icon, { name: 'download', size: 16, className: 'btn-icon' }),
              h('span', null, 'Download Resume')
            ),
            h('a', { href: `mailto:${PROFILE.email}`, className: 'mobile-email' }, PROFILE.email)
          )
        )
      )
    );
  }

  /* --------------------------------------------------------------------------
     Hero Section Component
     -------------------------------------------------------------------------- */
  function Hero() {
    const [imgFailed, setImgFailed] = useState(false);
    const frameRef = useRef(null);

    const handleTilt = useCallback(function (e) {
      if (!frameRef.current) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      frameRef.current.style.transform = `rotateY(${x * 5}deg) rotateX(${-y * 4}deg)`;
    }, []);

    const resetTilt = useCallback(function () {
      if (frameRef.current) {
        frameRef.current.style.transform = 'rotateY(0deg) rotateX(0deg)';
      }
    }, []);

    return h(
      'section',
      { id: 'home', className: 'hero section-target' },
      h(
        'div',
        { className: 'container hero-grid' },
        h(
          'div',
          { className: 'hero-content reveal is-visible' },
          h(
            'div',
            { className: 'hero-eyebrow' },
            h('span', { className: 'status-dot', 'aria-hidden': 'true' }),
            h('span', null, `CS Undergraduate \u00B7 ${PROFILE.location}`)
          ),
          h('p', { className: 'hero-greeting' }, 'Hello, I\u2019m'),
          h('h1', { className: 'hero-name' }, PROFILE.name),
          h('h2', { className: 'hero-headline' }, PROFILE.headline),
          h('p', { className: 'hero-intro' }, PROFILE.heroIntro),
          h(
            'div',
            { className: 'hero-cta-group' },
            h(
              'a',
              { href: '#projects', className: 'btn btn-primary' },
              h('span', null, 'Explore My Work'),
              h(Icon, { name: 'arrowRight', size: 17, className: 'btn-icon' })
            ),
            h(
              'a',
              {
                href: PROFILE.resumeUrl,
                download: 'Mathalapuram_Sunil_Resume.pdf',
                className: 'btn btn-secondary'
              },
              h(Icon, { name: 'download', size: 16, className: 'btn-icon' }),
              h('span', null, 'Download Resume')
            ),
            h(
              'a',
              {
                href: PROFILE.resumeUrl,
                target: '_blank',
                rel: 'noopener noreferrer',
                className: 'btn btn-ghost'
              },
              h('span', null, 'View PDF'),
              h(Icon, { name: 'external', size: 14, className: 'btn-icon' })
            )
          ),
          h(
            'div',
            { className: 'hero-socials', 'aria-label': 'Social profiles' },
            h(
              'a',
              {
                href: PROFILE.github,
                target: '_blank',
                rel: 'noopener noreferrer',
                className: 'social-link'
              },
              h(Icon, { name: 'github', size: 18 }),
              h('span', null, 'GitHub')
            ),
            h('span', { className: 'social-divider', 'aria-hidden': 'true' }),
            h(
              'a',
              {
                href: PROFILE.linkedin,
                target: '_blank',
                rel: 'noopener noreferrer',
                className: 'social-link'
              },
              h(Icon, { name: 'linkedin', size: 18 }),
              h('span', null, 'LinkedIn')
            ),
            h('span', { className: 'social-divider', 'aria-hidden': 'true' }),
            h(
              'a',
              { href: `mailto:${PROFILE.email}`, className: 'social-link' },
              h(Icon, { name: 'mail', size: 18 }),
              h('span', null, 'Email')
            )
          )
        ),
        h(
          'div',
          { className: 'hero-portrait-col reveal reveal-delay-1 is-visible' },
          h(
            'figure',
            {
              className: 'portrait-frame-wrapper',
              onMouseMove: handleTilt,
              onMouseLeave: resetTilt
            },
            h('div', { className: 'portrait-backdrop', 'aria-hidden': 'true' }),
            h(
              'div',
              { className: 'portrait-frame', ref: frameRef },
              !imgFailed &&
                h('img', {
                  src: PROFILE.photoUrl,
                  alt: `Portrait photograph of ${PROFILE.name}`,
                  className: 'portrait-img',
                  loading: 'eager',
                  decoding: 'async',
                  onError: () => setImgFailed(true)
                }),
              imgFailed &&
                h(
                  'div',
                  { className: 'portrait-placeholder' },
                  h('div', { className: 'placeholder-monogram' }, 'MS'),
                  h('span', null, 'assets/profile.jpg')
                )
            ),
            h(
              'figcaption',
              { className: 'portrait-caption' },
              h('span', { className: 'caption-line', 'aria-hidden': 'true' }),
              h('span', { className: 'caption-text' }, PROFILE.caption)
            )
          )
        )
      ),
      h(
        'div',
        { className: 'container hero-scroll-wrap' },
        h(
          'a',
          { href: '#about', className: 'scroll-cue', 'aria-label': 'Scroll to About section' },
          h('span', null, 'Scroll to explore'),
          h(Icon, { name: 'arrowDown', size: 14 })
        )
      )
    );
  }

  /* --------------------------------------------------------------------------
     About Section (Editorial + Bento Grid)
     -------------------------------------------------------------------------- */
  function About() {
    return h(
      'section',
      { id: 'about', className: 'section section-alt section-target' },
      h(
        'div',
        { className: 'container' },
        h(
          'div',
          { className: 'section-header section-header-spaced reveal' },
          h('span', { className: 'section-index' }, '01'),
          h('h2', { className: 'section-title' }, 'A Little About Me')
        ),
        h(
          'div',
          { className: 'about-grid' },
          h(
            'div',
            { className: 'about-editorial reveal' },
            h(
              'p',
              { className: 'lead-paragraph' },
              'I am a final-year Computer Science and Engineering undergraduate at ',
              h('strong', null, 'Guru Nanak Institute of Technology, Hyderabad'),
              '.'
            ),
            h(
              'p',
              null,
              'I have a foundation in Python, programming fundamentals, SQL, and problem-solving. I enjoy exploring software development, artificial intelligence, deep learning, and building practical applications that address meaningful real-world problems.'
            ),
            h(
              'p',
              null,
              'I believe in continuous learning, improving my technical knowledge step by step, and transforming thoughtful ideas into clean, useful digital solutions.'
            ),
            h(
              'div',
              { className: 'about-meta-row' },
              h(
                'div',
                { className: 'about-meta-group' },
                h('span', { className: 'about-meta-label' }, 'Soft Skills'),
                h('p', { className: 'about-meta-value' }, PROFILE.softSkills)
              ),
              h(
                'div',
                { className: 'about-meta-group' },
                h('span', { className: 'about-meta-label' }, 'Languages'),
                h('p', { className: 'about-meta-value' }, PROFILE.languages)
              )
            )
          ),
          h(
            'aside',
            { className: 'bento-grid reveal reveal-delay-1', 'aria-label': 'Highlights' },
            h(
              SpotlightCard,
              { className: 'bento-card' },
              h('span', { className: 'bento-icon' }, h(Icon, { name: 'graduation', size: 19 })),
              h('div', { className: 'bento-stat' }, '8.70 / 10'),
              h('p', { className: 'bento-label' }, 'B.Tech CSE CGPA · Class of 2027')
            ),
            h(
              SpotlightCard,
              { className: 'bento-card' },
              h('span', { className: 'bento-icon' }, h(Icon, { name: 'award', size: 19 })),
              h('div', { className: 'bento-stat' }, '96.9%'),
              h('p', { className: 'bento-label' }, 'Intermediate · Sri Chaitanya')
            ),
            h(
              SpotlightCard,
              { className: 'bento-card bento-card-wide' },
              h('span', { className: 'bento-icon' }, h(Icon, { name: 'code', size: 19 })),
              h(
                'div',
                null,
                h('h3', { className: 'bento-title' }, 'Software Development'),
                h('p', { className: 'bento-label' }, 'Building clean full-stack web applications with React, TypeScript, Node.js, and PostgreSQL')
              )
            ),
            h(
              SpotlightCard,
              { className: 'bento-card bento-card-wide' },
              h('span', { className: 'bento-icon' }, h(Icon, { name: 'sparkles', size: 19 })),
              h(
                'div',
                null,
                h('h3', { className: 'bento-title' }, 'AI & Machine Learning'),
                h('p', { className: 'bento-label' }, 'Exploring deep learning & computer vision workflows with OpenCV, TensorFlow & Scikit-learn')
              )
            ),
            h(
              SpotlightCard,
              { className: 'bento-card bento-card-wide' },
              h('span', { className: 'bento-icon' }, h(Icon, { name: 'book', size: 19 })),
              h(
                'div',
                null,
                h('h3', { className: 'bento-title' }, 'Continuous Learning'),
                h('p', { className: 'bento-label' }, 'Strengthening DSA, DBMS, and OOP fundamentals alongside real projects')
              )
            )
          )
        )
      )
    );
  }

  /* --------------------------------------------------------------------------
     Interactive Skills Section with Filter Tabs
     -------------------------------------------------------------------------- */
  function Skills() {
    const [activeFilter, setActiveFilter] = useState('all');

    const visibleSkills = useMemo(() => {
      if (activeFilter === 'all') return SKILL_CATEGORIES;
      return SKILL_CATEGORIES.filter((cat) => cat.group === activeFilter);
    }, [activeFilter]);

    return h(
      'section',
      { id: 'skills', className: 'section section-target' },
      h(
        'div',
        { className: 'container' },
        h(
          'div',
          { className: 'section-header-row reveal' },
          h(
            'div',
            { className: 'section-header' },
            h('span', { className: 'section-index' }, '02'),
            h('h2', { className: 'section-title' }, 'My Technical Toolkit'),
            h(
              'p',
              { className: 'section-subtitle' },
              'Languages, frameworks, tools, and foundational concepts I work with and continue to build upon.'
            )
          ),
          h(
            'div',
            { className: 'filter-tabs', role: 'tablist', 'aria-label': 'Filter skills by category' },
            SKILL_FILTERS.map((f) =>
              h(
                'button',
                {
                  key: f.id,
                  type: 'button',
                  role: 'tab',
                  'aria-selected': String(activeFilter === f.id),
                  className: `filter-tab${activeFilter === f.id ? ' active' : ''}`,
                  onClick: () => setActiveFilter(f.id)
                },
                f.label
              )
            )
          )
        ),
        h(
          'div',
          { className: 'skills-grid' },
          visibleSkills.map((cat) =>
            h(
              SpotlightCard,
              { as: 'article', key: cat.id, className: 'skill-card' },
              h(
                'div',
                { className: 'skill-card-head' },
                h('span', { className: 'skill-icon' }, h(Icon, { name: cat.icon, size: 20 })),
                h('h3', { className: 'skill-category' }, cat.title)
              ),
              h(
                'ul',
                { className: 'skill-tags' },
                cat.items.map((skill) => h('li', { key: skill }, skill))
              )
            )
          )
        )
      )
    );
  }

  /* --------------------------------------------------------------------------
     Project Deep-Dive Modal Component
     -------------------------------------------------------------------------- */
  function ProjectModal({ project, onClose }) {
    useEffect(() => {
      if (!project) return undefined;
      const onKey = (e) => {
        if (e.key === 'Escape') onClose();
      };
      document.body.style.overflow = 'hidden';
      document.addEventListener('keydown', onKey);
      return () => {
        document.body.style.overflow = '';
        document.removeEventListener('keydown', onKey);
      };
    }, [project, onClose]);

    if (!project) return null;

    return h(
      'div',
      {
        className: 'modal-backdrop',
        role: 'dialog',
        'aria-modal': 'true',
        'aria-labelledby': 'modal-project-title',
        onClick: (e) => {
          if (e.target === e.currentTarget) onClose();
        }
      },
      h(
        'div',
        { className: 'modal-panel' },
        h(
          'div',
          { className: 'modal-header' },
          h(
            'div',
            null,
            h(
              'div',
              { className: 'project-meta', style: { marginBottom: '0.35rem' } },
              h('span', { className: 'project-number' }, project.number),
              h('span', { className: 'project-type' }, project.type)
            ),
            h('h3', { id: 'modal-project-title', className: 'project-title', style: { marginBottom: 0 } }, project.title)
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'modal-close',
              onClick: onClose,
              'aria-label': 'Close project details'
            },
            h(Icon, { name: 'close', size: 18 })
          )
        ),
        h(
          'div',
          { className: 'modal-body' },
          h(
            'div',
            { className: 'modal-visual' },
            h('img', { src: project.image, alt: project.imageAlt })
          ),
          h(
            'div',
            null,
            h('p', { className: 'modal-section-title' }, 'Overview'),
            h('p', { className: 'project-description', style: { marginBottom: '0.75rem' } }, project.summary),
            h('p', { className: 'project-description', style: { marginBottom: 0 } }, project.details)
          ),
          h(
            'div',
            null,
            h('p', { className: 'modal-section-title' }, 'Architecture Workflow'),
            h(
              'div',
              { className: 'modal-workflow' },
              project.workflow.map((w) =>
                h(
                  'div',
                  { key: w.step, className: 'workflow-step' },
                  h('div', { className: 'workflow-step-num' }, w.step),
                  h('h4', null, w.title),
                  h('p', null, w.text)
                )
              )
            )
          ),
          h(
            'div',
            null,
            h('p', { className: 'modal-section-title' }, 'Technologies'),
            h(
              'ul',
              { className: 'tech-tags', style: { marginBottom: 0 } },
              project.tags.map((tag) => h('li', { key: tag }, tag))
            )
          ),
          h(
            'div',
            { className: 'project-actions' },
            h(
              'a',
              {
                href: project.repoUrl,
                target: '_blank',
                rel: 'noopener noreferrer',
                className: 'btn btn-primary'
              },
              h(Icon, { name: 'github', size: 17, className: 'btn-icon' }),
              h('span', null, 'View on GitHub')
            ),
            h(
              'button',
              { type: 'button', className: 'btn btn-secondary', onClick: onClose },
              'Close Preview'
            )
          )
        )
      )
    );
  }

  /* --------------------------------------------------------------------------
     Interactive Projects Section
     -------------------------------------------------------------------------- */
  function Projects({ onSelectProject }) {
    const [activeFilter, setActiveFilter] = useState('all');

    const visibleProjects = useMemo(() => {
      if (activeFilter === 'all') return PROJECTS;
      return PROJECTS.filter((p) => p.category === activeFilter);
    }, [activeFilter]);

    return h(
      'section',
      { id: 'projects', className: 'section section-alt section-target' },
      h(
        'div',
        { className: 'container' },
        h(
          'div',
          { className: 'section-header-row reveal' },
          h(
            'div',
            { className: 'section-header' },
            h('span', { className: 'section-index' }, '03'),
            h('h2', { className: 'section-title' }, 'Selected Projects'),
            h(
              'p',
              { className: 'section-subtitle' },
              'Academic and prototype projects highlighting practical application of machine learning, cryptography, and full-stack software development.'
            )
          ),
          h(
            'div',
            { className: 'filter-tabs', role: 'tablist', 'aria-label': 'Filter projects' },
            PROJECT_FILTERS.map((f) =>
              h(
                'button',
                {
                  key: f.id,
                  type: 'button',
                  role: 'tab',
                  'aria-selected': String(activeFilter === f.id),
                  className: `filter-tab${activeFilter === f.id ? ' active' : ''}`,
                  onClick: () => setActiveFilter(f.id)
                },
                f.label
              )
            )
          )
        ),
        h(
          'div',
          { className: 'projects-list' },
          visibleProjects.map((project) =>
            h(
              SpotlightCard,
              {
                as: 'article',
                key: project.id,
                className: `project-showcase${project.reverse && activeFilter === 'all' ? ' project-showcase-reverse' : ''}`
              },
              h(
                'div',
                { className: 'project-media' },
                h(
                  'div',
                  {
                    className: 'project-visual-frame',
                    onClick: () => onSelectProject(project),
                    role: 'button',
                    tabIndex: 0,
                    'aria-label': `Inspect details for ${project.title}`,
                    onKeyDown: (e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectProject(project);
                      }
                    }
                  },
                  h('img', {
                    src: project.image,
                    alt: project.imageAlt,
                    loading: 'lazy',
                    width: 800,
                    height: 500
                  })
                )
              ),
              h(
                'div',
                { className: 'project-details' },
                h(
                  'div',
                  { className: 'project-meta' },
                  h('span', { className: 'project-number' }, project.number),
                  h('span', { className: 'project-type' }, project.type)
                ),
                h('h3', { className: 'project-title' }, project.title),
                h('p', { className: 'project-description' }, project.summary),
                h(
                  'ul',
                  { className: 'project-points' },
                  project.highlights.map(([strongText, restText], idx) =>
                    h('li', { key: idx }, h('strong', null, strongText), restText)
                  )
                ),
                h(
                  'ul',
                  { className: 'tech-tags', 'aria-label': 'Technologies used' },
                  project.tags.map((tag) => h('li', { key: tag }, tag))
                ),
                h(
                  'div',
                  { className: 'project-actions' },
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'btn btn-primary',
                      onClick: () => onSelectProject(project)
                    },
                    h('span', null, 'Case Study Details'),
                    h(Icon, { name: 'arrowRight', size: 16, className: 'btn-icon' })
                  ),
                  h(
                    'a',
                    {
                      href: project.repoUrl,
                      target: '_blank',
                      rel: 'noopener noreferrer',
                      className: 'btn btn-outline-dark'
                    },
                    h(Icon, { name: 'github', size: 16, className: 'btn-icon' }),
                    h('span', null, 'GitHub')
                  )
                )
              )
            )
          )
        )
      )
    );
  }

  /* --------------------------------------------------------------------------
     Education Section
     -------------------------------------------------------------------------- */
  function Education() {
    return h(
      'section',
      { id: 'education', className: 'section section-target' },
      h(
        'div',
        { className: 'container' },
        h(
          'div',
          { className: 'section-header section-header-spaced reveal' },
          h('span', { className: 'section-index' }, '04'),
          h('h2', { className: 'section-title' }, 'Education')
        ),
        h(
          'ol',
          { className: 'timeline' },
          EDUCATION.map((edu, idx) =>
            h(
              'li',
              { key: edu.degree, className: `timeline-item reveal${idx > 0 ? ' reveal-delay-1' : ''}` },
              h('div', { className: 'timeline-marker', 'aria-hidden': 'true' }),
              h(
                SpotlightCard,
                { className: 'timeline-content' },
                h('div', { className: 'timeline-period' }, edu.period),
                h('h3', { className: 'timeline-degree' }, edu.degree),
                h('p', { className: 'timeline-institution' }, edu.institution),
                h('span', { className: 'metric-badge' }, edu.badge)
              )
            )
          )
        )
      )
    );
  }

  /* --------------------------------------------------------------------------
     Certifications Section
     -------------------------------------------------------------------------- */
  function Certifications() {
    return h(
      'section',
      { id: 'certifications', className: 'section section-alt' },
      h(
        'div',
        { className: 'container' },
        h(
          'div',
          { className: 'section-header section-header-spaced reveal' },
          h('span', { className: 'section-index' }, '05'),
          h('h2', { className: 'section-title' }, 'Certifications & Learning')
        ),
        h(
          'div',
          { className: 'certs-grid' },
          CERTIFICATIONS.map((cert, idx) =>
            h(
              SpotlightCard,
              {
                as: 'article',
                key: cert.title,
                className: `cert-card reveal${idx > 0 ? ` reveal-delay-${Math.min(idx, 3)}` : ''}`
              },
              h('span', { className: 'cert-icon' }, h(Icon, { name: cert.icon, size: 19 })),
              h(
                'div',
                { className: 'cert-info' },
                h('h3', null, cert.title),
                h('p', null, cert.subtitle)
              )
            )
          )
        )
      )
    );
  }

  /* --------------------------------------------------------------------------
     Contact Section
     -------------------------------------------------------------------------- */
  function Contact({ onCopy }) {
    return h(
      'section',
      { id: 'contact', className: 'section section-target' },
      h(
        'div',
        { className: 'container' },
        h(
          SpotlightCard,
          { className: 'contact-card reveal' },
          h(
            'div',
            { className: 'contact-copy' },
            h('span', { className: 'section-index' }, '06'),
            h('h2', { className: 'section-title' }, 'Let\u2019s Connect'),
            h(
              'p',
              { className: 'contact-text' },
              'I\u2019m always interested in connecting with people, exploring new opportunities, and learning about exciting technology projects.'
            ),
            h(
              'div',
              { className: 'contact-actions' },
              h(
                'a',
                { href: `mailto:${PROFILE.email}`, className: 'btn btn-primary' },
                h(Icon, { name: 'mail', size: 17, className: 'btn-icon' }),
                h('span', null, 'Send an Email')
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: 'btn btn-secondary',
                  onClick: () => onCopy(PROFILE.email, 'Email address')
                },
                h(Icon, { name: 'copy', size: 16, className: 'btn-icon' }),
                h('span', null, 'Copy Email')
              )
            )
          ),
          h(
            'div',
            { className: 'contact-details' },
            h(
              'div',
              { className: 'contact-detail-item' },
              h('span', { className: 'detail-label' }, 'Email'),
              h(
                'div',
                { className: 'detail-value-row' },
                h('a', { href: `mailto:${PROFILE.email}`, className: 'detail-value detail-link' }, PROFILE.email),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'mini-copy-btn',
                    'aria-label': 'Copy email address',
                    onClick: () => onCopy(PROFILE.email, 'Email address')
                  },
                  h(Icon, { name: 'copy', size: 13 })
                )
              )
            ),
            h(
              'div',
              { className: 'contact-detail-item' },
              h('span', { className: 'detail-label' }, 'Phone'),
              h(
                'div',
                { className: 'detail-value-row' },
                h('a', { href: PROFILE.phoneHref, className: 'detail-value detail-link' }, PROFILE.phone),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'mini-copy-btn',
                    'aria-label': 'Copy phone number',
                    onClick: () => onCopy(PROFILE.phone, 'Phone number')
                  },
                  h(Icon, { name: 'copy', size: 13 })
                )
              )
            ),
            h(
              'div',
              { className: 'contact-detail-item' },
              h('span', { className: 'detail-label' }, 'Location'),
              h('span', { className: 'detail-value' }, PROFILE.location)
            ),
            h(
              'div',
              { className: 'contact-detail-item' },
              h('span', { className: 'detail-label' }, 'Profiles'),
              h(
                'div',
                { className: 'detail-socials' },
                h(
                  'a',
                  {
                    href: PROFILE.github,
                    target: '_blank',
                    rel: 'noopener noreferrer',
                    className: 'detail-social-link'
                  },
                  h(Icon, { name: 'github', size: 16 }),
                  h('span', null, 'GitHub')
                ),
                h(
                  'a',
                  {
                    href: PROFILE.linkedin,
                    target: '_blank',
                    rel: 'noopener noreferrer',
                    className: 'detail-social-link'
                  },
                  h(Icon, { name: 'linkedin', size: 16 }),
                  h('span', null, 'LinkedIn')
                )
              )
            )
          )
        )
      )
    );
  }

  /* --------------------------------------------------------------------------
     Footer Component
     -------------------------------------------------------------------------- */
  function Footer() {
    const year = new Date().getFullYear();

    return h(
      'footer',
      { className: 'site-footer' },
      h(
        'div',
        { className: 'container footer-inner' },
        h(
          'div',
          { className: 'footer-brand' },
          h(
            'a',
            { href: '#home', className: 'footer-logo', 'aria-label': 'Back to top' },
            h(Monogram, { size: 36 }),
            h(
              'div',
              null,
              h('p', { className: 'footer-name' }, PROFILE.name),
              h('p', { className: 'footer-tagline' }, PROFILE.title)
            )
          )
        ),
        h(
          'nav',
          { className: 'footer-nav', 'aria-label': 'Footer navigation' },
          NAV_ITEMS.map((item) => h('a', { key: item.id, href: `#${item.id}` }, item.label))
        ),
        h(
          'div',
          { className: 'footer-socials' },
          h(
            'a',
            {
              href: PROFILE.github,
              target: '_blank',
              rel: 'noopener noreferrer',
              'aria-label': 'GitHub profile'
            },
            h(Icon, { name: 'github', size: 18 })
          ),
          h(
            'a',
            {
              href: PROFILE.linkedin,
              target: '_blank',
              rel: 'noopener noreferrer',
              'aria-label': 'LinkedIn profile'
            },
            h(Icon, { name: 'linkedin', size: 18 })
          ),
          h(
            'a',
            { href: `mailto:${PROFILE.email}`, 'aria-label': `Email ${PROFILE.name}` },
            h(Icon, { name: 'mail', size: 18 })
          )
        )
      ),
      h(
        'div',
        { className: 'container footer-bottom' },
        h('p', null, `\u00A9 ${year} ${PROFILE.name}. All rights reserved.`),
        h('p', null, `Built with React, HTML5 & CSS3 \u00B7 ${PROFILE.location}`)
      )
    );
  }

  /* --------------------------------------------------------------------------
     Root Application Component
     -------------------------------------------------------------------------- */
  function App() {
    const [theme, setTheme] = useState(() =>
      document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'
    );
    const [scrolled, setScrolled] = useState(false);
    const [progress, setProgress] = useState(0);
    const [activeSection, setActiveSection] = useState('home');
    const [menuOpen, setMenuOpen] = useState(false);
    const [selectedProject, setSelectedProject] = useState(null);
    const [toast, setToast] = useState({ message: '', visible: false });
    const toastTimerRef = useRef(null);

    const showToast = useCallback((message) => {
      setToast({ message, visible: true });
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = window.setTimeout(() => {
        setToast((prev) => ({ ...prev, visible: false }));
      }, 3000);
    }, []);

    const toggleTheme = useCallback(() => {
      setTheme((prev) => {
        const next = prev === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        try {
          localStorage.setItem('sunil-portfolio-theme', next);
        } catch (_e) {}
        return next;
      });
    }, []);

    const handleCopy = useCallback(
      (value, label) => {
        const onSuccess = () => showToast(`${label} copied: ${value}`);
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(value).then(onSuccess).catch(() => fallbackCopy(value, onSuccess));
        } else {
          fallbackCopy(value, onSuccess);
        }
      },
      [showToast]
    );

    function fallbackCopy(text, cb) {
      const el = document.createElement('textarea');
      el.value = text;
      el.setAttribute('readonly', '');
      el.style.position = 'fixed';
      el.style.opacity = '0';
      document.body.appendChild(el);
      el.select();
      try {
        document.execCommand('copy');
        cb();
      } catch (_e) {
        showToast(`Copy manually: ${text}`);
      }
      document.body.removeChild(el);
    }

    // Scroll progress bar & header state
    useEffect(() => {
      const onScroll = () => {
        setScrolled(window.scrollY > 18);
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(Math.max(window.scrollY / docHeight, 0), 1) : 0;
        setProgress(pct);
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // Close mobile menu on Escape or desktop resize
    useEffect(() => {
      const onKey = (e) => {
        if (e.key === 'Escape' && menuOpen) setMenuOpen(false);
      };
      const onResize = () => {
        if (window.innerWidth > 860 && menuOpen) setMenuOpen(false);
      };
      document.body.style.overflow = menuOpen ? 'hidden' : '';
      document.addEventListener('keydown', onKey);
      window.addEventListener('resize', onResize);
      return () => {
        document.body.style.overflow = '';
        document.removeEventListener('keydown', onKey);
        window.removeEventListener('resize', onResize);
      };
    }, [menuOpen]);

    // Active section scroll spy
    useEffect(() => {
      if (!('IntersectionObserver' in window)) return undefined;
      const targets = document.querySelectorAll('section.section-target');
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(entry.target.id);
            }
          });
        },
        { rootMargin: '-32% 0px -58% 0px', threshold: 0 }
      );
      targets.forEach((el) => observer.observe(el));
      return () => observer.disconnect();
    }, []);

    // Subtle reveal entrance animations
    useEffect(() => {
      const els = document.querySelectorAll('.reveal');
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced || !('IntersectionObserver' in window)) {
        els.forEach((el) => el.classList.add('is-visible'));
        return undefined;
      }
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
      );
      els.forEach((el) => observer.observe(el));
      return () => observer.disconnect();
    }, []);

    return h(
      React.Fragment,
      null,
      h(Navbar, {
        activeSection,
        scrolled,
        progress,
        theme,
        onToggleTheme: toggleTheme,
        menuOpen,
        setMenuOpen
      }),
      h(
        'main',
        { id: 'main-content' },
        h(Hero),
        h(About),
        h(Skills),
        h(Projects, { onSelectProject: setSelectedProject }),
        h(Education),
        h(Certifications),
        h(Contact, { onCopy: handleCopy })
      ),
      h(Footer),
      h(ProjectModal, { project: selectedProject, onClose: () => setSelectedProject(null) }),
      h(
        'div',
        {
          className: `toast${toast.visible ? ' visible' : ''}`,
          role: 'status',
          'aria-live': 'polite',
          'aria-atomic': 'true'
        },
        toast.message
      )
    );
  }

  /* --------------------------------------------------------------------------
     Mount React 18 Root
     -------------------------------------------------------------------------- */
  const container = document.getElementById('root');
  if (container && ReactDOM && ReactDOM.createRoot) {
    ReactDOM.createRoot(container).render(h(App));
  }
})();
