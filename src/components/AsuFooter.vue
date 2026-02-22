<template>
  <footer class="asu-footer">
    <div class="asu-footer-container">
      <div class="asu-footer-content">
        <div class="asu-footer-section">
          <h3 class="asu-footer-heading">About ASU</h3>
          <ul class="asu-footer-links">
            <li><a href="https://www.asu.edu/about" target="_blank" rel="noopener">About ASU</a></li>
            <li><a href="https://www.asu.edu/rankings" target="_blank" rel="noopener">Rankings</a></li>
            <li><a href="https://www.asu.edu/map" target="_blank" rel="noopener">Maps and Locations</a></li>
            <li><a href="https://www.asu.edu/jobs" target="_blank" rel="noopener">Jobs</a></li>
            <li><a href="https://www.asu.edu/directory" target="_blank" rel="noopener">Directory</a></li>
          </ul>
        </div>

        <div class="asu-footer-section">
          <h3 class="asu-footer-heading">Colleges & Schools</h3>
          <ul class="asu-footer-links">
            <li><a href="https://www.asu.edu/colleges" target="_blank" rel="noopener">All Colleges</a></li>
            <li><a href="https://engineering.asu.edu" target="_blank" rel="noopener">Engineering</a></li>
            <li><a href="https://wpcarey.asu.edu" target="_blank" rel="noopener">Business</a></li>
            <li><a href="https://clas.asu.edu" target="_blank" rel="noopener">Liberal Arts & Sciences</a></li>
            <li><a href="https://graduate.asu.edu" target="_blank" rel="noopener">Graduate College</a></li>
          </ul>
        </div>

        <div class="asu-footer-section">
          <h3 class="asu-footer-heading">Resources</h3>
          <ul class="asu-footer-links">
            <li><a href="https://my.asu.edu" target="_blank" rel="noopener">My ASU</a></li>
            <li><a href="https://canvas.asu.edu" target="_blank" rel="noopener">Canvas</a></li>
            <li><a href="https://lib.asu.edu" target="_blank" rel="noopener">Libraries</a></li>
            <li><a href="https://students.asu.edu" target="_blank" rel="noopener">Student Services</a></li>
            <li><a href="https://weblogin.asu.edu" target="_blank" rel="noopener">Webmail</a></li>
          </ul>
        </div>

        <div class="asu-footer-section">
          <h3 class="asu-footer-heading">Connect</h3>
          <ul class="asu-footer-links">
            <li><a href="https://www.facebook.com/arizonastateuniversity" target="_blank" rel="noopener">Facebook</a></li>
            <li><a href="https://twitter.com/asu" target="_blank" rel="noopener">Twitter</a></li>
            <li><a href="https://www.instagram.com/arizonastateuniversity" target="_blank" rel="noopener">Instagram</a></li>
            <li><a href="https://www.linkedin.com/school/arizona-state-university" target="_blank" rel="noopener">LinkedIn</a></li>
            <li><a href="https://www.youtube.com/asu" target="_blank" rel="noopener">YouTube</a></li>
          </ul>
        </div>
      </div>

      <div class="asu-footer-bottom">
        <div class="asu-footer-legal">
          <p class="asu-footer-copyright">
            &copy; {{ currentYear }} Arizona Board of Regents
          </p>
          <ul class="asu-footer-legal-links">
            <li><a href="https://www.asu.edu/accessibility" target="_blank" rel="noopener">Accessibility</a></li>
            <li><a href="https://www.asu.edu/privacy" target="_blank" rel="noopener">Privacy</a></li>
            <li><a href="https://www.asu.edu/terms" target="_blank" rel="noopener">Terms of Use</a></li>
            <li><a href="https://www.asu.edu/copyright" target="_blank" rel="noopener">Copyright</a></li>
            <li><a href="https://www.asu.edu/emergency" target="_blank" rel="noopener">Emergency</a></li>
          </ul>
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'AsuFooter',
  data() {
    return {
      currentYear: new Date().getFullYear()
    }
  }
}
</script>

<style scoped>
.asu-footer {
  background-color: #191919;
  color: #ffffff;
  padding: var(--spacing-4xl) 0 var(--spacing-xl);
  margin-top: auto;
}

.asu-footer-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--spacing-xl);
}

.asu-footer-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--spacing-4xl);
  margin-bottom: var(--spacing-4xl);
}

.asu-footer-section {
  display: flex;
  flex-direction: column;
}

.asu-footer-heading {
  color: #FFC627;
  font-size: 18px;
  font-weight: 600;
  margin: 0 0 var(--spacing-lg) 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.asu-footer-links {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.asu-footer-links li {
  margin: 0;
}

.asu-footer-links a {
  color: #ffffff;
  text-decoration: none;
  font-size: 14px;
  transition: color var(--transition-fast);
}

.asu-footer-links a:hover {
  color: #FFC627;
  text-decoration: underline;
}

.asu-footer-bottom {
  border-top: 1px solid #484848;
  padding-top: var(--spacing-xl);
}

.asu-footer-legal {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
  align-items: center;
  text-align: center;
}

.asu-footer-copyright {
  color: #B8B8B8;
  font-size: 14px;
  margin: 0;
}

.asu-footer-legal-links {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-lg);
  justify-content: center;
}

.asu-footer-legal-links li {
  margin: 0;
}

.asu-footer-legal-links a {
  color: #B8B8B8;
  text-decoration: none;
  font-size: 13px;
  transition: color var(--transition-fast);
}

.asu-footer-legal-links a:hover {
  color: #FFC627;
}

@media (max-width: 768px) {
  .asu-footer {
    padding: var(--spacing-3xl) 0 var(--spacing-lg);
  }

  .asu-footer-content {
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: var(--spacing-2xl);
  }

  .asu-footer-heading {
    font-size: 16px;
  }

  .asu-footer-legal-links {
    gap: var(--spacing-md);
  }
}
</style>
