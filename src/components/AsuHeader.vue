<template>
  <header class="asu-header">
    <div class="asu-header-container">
      <div class="asu-logo-section">
        <a href="https://www.asu.edu" target="_blank" rel="noopener" class="asu-logo-link">
          <img 
            src="https://www.asu.edu/asuthemes/5.0/assets/arizona-state-university-logo.png" 
            alt="Arizona State University" 
            class="asu-logo"
          />
        </a>
      </div>
      <nav class="asu-nav">
        <ul class="asu-nav-list">
          <li class="asu-nav-item">
            <a href="https://www.asu.edu/academics" target="_blank" rel="noopener" class="asu-nav-link">
              Academics
            </a>
          </li>
          <li class="asu-nav-item">
            <a href="https://www.asu.edu/admission" target="_blank" rel="noopener" class="asu-nav-link">
              Admissions
            </a>
          </li>
          <li class="asu-nav-item">
            <a href="https://www.asu.edu/research" target="_blank" rel="noopener" class="asu-nav-link">
              Research
            </a>
          </li>
          <li class="asu-nav-item">
            <a href="https://www.asu.edu/athletics" target="_blank" rel="noopener" class="asu-nav-link">
              Athletics
            </a>
          </li>
          <li class="asu-nav-item">
            <a href="https://my.asu.edu" target="_blank" rel="noopener" class="asu-nav-link asu-nav-link-primary">
              My ASU
            </a>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>

<script>
export default {
  name: 'AsuHeader'
}
</script>

<style scoped>
.asu-header {
  background-color: #FFC627;
  color: #191919;
  padding: 0;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 1000;
}

.asu-header-container {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-md) var(--spacing-xl);
}

.asu-logo-section {
  flex-shrink: 0;
}

.asu-logo-link {
  display: block;
  text-decoration: none;
}

.asu-logo {
  height: 48px;
  width: auto;
  display: block;
}

.asu-nav {
  flex-grow: 1;
  display: flex;
  justify-content: flex-end;
}

.asu-nav-list {
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: var(--spacing-xl);
  align-items: center;
}

.asu-nav-item {
  margin: 0;
}

.asu-nav-link {
  color: #191919;
  text-decoration: none;
  font-size: 15px;
  font-weight: 500;
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: var(--radius-sm);
  transition: background-color var(--transition-fast);
  display: block;
}

.asu-nav-link:hover {
  background-color: rgba(0, 0, 0, 0.1);
}

.asu-nav-link-primary {
  background-color: #8C1D40;
  color: #ffffff;
  font-weight: 600;
}

.asu-nav-link-primary:hover {
  background-color: #6B1530;
}

@media (max-width: 768px) {
  .asu-header-container {
    flex-direction: column;
    gap: var(--spacing-md);
    padding: var(--spacing-md);
  }

  .asu-logo {
    height: 40px;
  }

  .asu-nav {
    width: 100%;
    justify-content: center;
  }

  .asu-nav-list {
    flex-wrap: wrap;
    justify-content: center;
    gap: var(--spacing-sm);
  }

  .asu-nav-link {
    font-size: 14px;
    padding: var(--spacing-xs) var(--spacing-sm);
  }
}
</style>
