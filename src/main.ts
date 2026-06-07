/* ============================================
   CLARVIO LIVING — Main Entry Point
   ============================================ */

/* ── CSS Imports ── */
import './css/variables.css'
import './css/base.css'
import './css/components.css'
import './css/layout.css'
import './css/pages/home.css'

/* ── Navbar scroll effect ── */
function initNavbar(): void {
  const navbar = document.getElementById('navbar')
  const navToggle = document.getElementById('navToggle')
  const navLinks = document.getElementById('navLinks')

  const closeMobileNav = (): void => {
    navToggle?.classList.remove('active')
    navLinks?.classList.remove('open')
  }

  if (!navbar) return

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled')
    } else {
      navbar.classList.remove('scrolled')
    }

    if (navLinks?.classList.contains('open')) {
      closeMobileNav()
    }
  })

  // Mobile toggle
  navToggle?.addEventListener('click', () => {
    navToggle.classList.toggle('active')
    navLinks?.classList.toggle('open')
  })

  // Close mobile nav on link click
  navLinks?.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      closeMobileNav()
    })
  })
}

/* ── Scroll Reveal Animation ── */
function initScrollReveal(): void {
  const reveals = document.querySelectorAll('.reveal')

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed')
        observer.unobserve(entry.target)
      }
    })
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -60px 0px'
  })

  reveals.forEach(el => observer.observe(el))
}

/* ── Smooth parallax on hero ── */
function initHeroParallax(): void {
  const heroBg = document.querySelector('.hero-bg img') as HTMLElement | null
  if (!heroBg) return

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY
    if (scrollY < window.innerHeight) {
      heroBg.style.transform = `translateY(${scrollY * 0.35}px) scale(1.05)`
    }
  })
}

/* ── Counter animation for stats (future use) ── */
function animateCounters(): void {
  const counters = document.querySelectorAll('[data-count]')
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target as HTMLElement
        const target = parseInt(el.dataset.count || '0', 10)
        let current = 0
        const step = target / 60
        const timer = setInterval(() => {
          current += step
          if (current >= target) {
            el.textContent = target.toString()
            clearInterval(timer)
          } else {
            el.textContent = Math.floor(current).toString()
          }
        }, 16)
        observer.unobserve(el)
      }
    })
  }, { threshold: 0.5 })

  counters.forEach(c => observer.observe(c))
}

/* ── Initialize ── */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar()
  initScrollReveal()
  initHeroParallax()
  animateCounters()
})
