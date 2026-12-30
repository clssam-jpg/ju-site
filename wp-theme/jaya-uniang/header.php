<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo('charset'); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1">
<?php wp_head(); ?>
</head>
<body>
<?php if (function_exists('wp_body_open')) { wp_body_open(); } ?>


<div class="util">
  <div class="wrap util-in">
    <div class="util-left">
      <span>Est. 1983 · Kota Kinabalu</span>
      <span>4 warehouses · all Sabah</span>
      <span>A Thong Guan subsidiary</span>
    </div>
    <div class="util-right">
      <a href="mailto:info@uniang.com">info@uniang.com</a>
      <span class="sep"></span>
      <span class="phone">088-717773</span>
      <span class="sep"></span>
      <a class="wa-link" href="https://wa.me/60127729331" target="_blank" rel="noopener"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16.04 3.2c-7.1 0-12.87 5.77-12.87 12.87 0 2.27.6 4.49 1.73 6.44L3.07 28.8l6.45-1.69a12.82 12.82 0 0 0 6.52 1.78h.01c7.1 0 12.87-5.77 12.87-12.87 0-3.44-1.34-6.67-3.77-9.1a12.78 12.78 0 0 0-9.11-3.72Zm0 23.5h-.01a10.7 10.7 0 0 1-5.45-1.49l-.39-.23-4.05 1.06 1.08-3.95-.25-.4a10.65 10.65 0 0 1-1.64-5.69c0-5.9 4.8-10.7 10.71-10.7 2.86 0 5.55 1.12 7.57 3.14a10.63 10.63 0 0 1 3.13 7.57c0 5.9-4.8 10.69-10.7 10.69Zm5.87-8.01c-.32-.16-1.9-.94-2.2-1.05-.29-.1-.5-.16-.72.16-.21.32-.82 1.05-1.01 1.26-.19.22-.37.24-.69.08-.32-.16-1.36-.5-2.59-1.6-.96-.85-1.6-1.91-1.79-2.23-.19-.32-.02-.5.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.22.05-.4-.03-.56-.08-.16-.72-1.74-.99-2.38-.26-.62-.52-.54-.72-.55l-.61-.01c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.66s1.14 3.08 1.3 3.29c.16.21 2.25 3.43 5.45 4.81.76.33 1.35.52 1.82.67.76.24 1.46.21 2.01.13.61-.09 1.9-.78 2.16-1.53.27-.75.27-1.39.19-1.53-.08-.13-.29-.21-.61-.37Z"/></svg> WhatsApp</a>
    </div>
  </div>
</div>

<header class="top">
  <div class="wrap top-in">
    <a class="logo" href="<?php echo esc_url(home_url('/')); ?>">
      <img class="mk" src="<?php echo esc_url(get_theme_file_uri('assets/img/logo.png')); ?>" alt="Uniang logo" width="45" height="48">
      <span><b>Jaya Uni'ang</b><i>嘉联洪 · Trading House</i></span>
    </a>
    <nav class="nav" id="nav" aria-label="Primary">
      <a href="<?php echo esc_url(home_url('/')); ?>" class="<?php echo ju_on('home'); ?>">Home</a>
      <div class="dd <?php echo ju_on('story'); ?>"><a href="<?php echo esc_url(home_url('/about/')); ?>">Story <svg class="caret" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></a><div class="dd-menu"><a href="<?php echo esc_url(home_url('/about/')); ?>">Our Story</a><a href="<?php echo esc_url(home_url('/about/heritage/')); ?>">Heritage — the Thong Guan story</a><a href="<?php echo esc_url(home_url('/about/vision-mission/')); ?>">Vision &amp; Mission</a><a href="<?php echo esc_url(home_url('/about/values/')); ?>">Our Values</a></div></div>
      <div class="dd <?php echo ju_on('catalog'); ?>"><a href="<?php echo esc_url(home_url('/products/')); ?>">Catalog <svg class="caret" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></a><div class="dd-menu"><a href="<?php echo esc_url(home_url('/products/')); ?>">All brands &amp; categories</a><a href="<?php echo esc_url(home_url('/products/food-beverage/')); ?>">01 — Food &amp; Beverage</a><a href="<?php echo esc_url(home_url('/products/household-personal-care/')); ?>">02 — Household &amp; Personal Care</a><a href="<?php echo esc_url(home_url('/products/plastic-packaging/')); ?>">03 — Plastic Packaging</a></div></div>
      <a href="<?php echo esc_url(home_url('/distribution/')); ?>" class="<?php echo ju_on('network'); ?>">Network</a>
      <div class="dd <?php echo ju_on('customers'); ?>"><a href="<?php echo esc_url(home_url('/customers/')); ?>">Customers <svg class="caret" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></a><div class="dd-menu"><a href="<?php echo esc_url(home_url('/customers/')); ?>">Who we serve</a><a href="<?php echo esc_url(home_url('/account-setup/')); ?>">Account setup</a><a href="<?php echo esc_url(home_url('/account-setup/')); ?>#customer-inquiry">Customer inquiry</a></div></div>
      <div class="dd <?php echo ju_on('company'); ?>"><a href="<?php echo esc_url(home_url('/services/')); ?>">Company <svg class="caret" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></a><div class="dd-menu"><a href="<?php echo esc_url(home_url('/services/')); ?>">Our Services</a><a href="<?php echo esc_url(home_url('/partner-with-us/')); ?>">Partner With Us</a><a href="<?php echo esc_url(home_url('/careers/')); ?>">Careers</a><a href="<?php echo esc_url(home_url('/news/')); ?>">News &amp; Events</a><a href="<?php echo esc_url(home_url('/faq/')); ?>">FAQ</a></div></div>
      <a href="<?php echo esc_url(home_url('/contact/')); ?>" class="<?php echo ju_on('contact'); ?>">Contact</a>
      <a href="<?php echo esc_url(home_url('/partner-with-us/')); ?>" class="btn">Partner with us</a>
    </nav>
    <button class="burger" id="burger" aria-label="Toggle menu" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>
  </div>
</header>
