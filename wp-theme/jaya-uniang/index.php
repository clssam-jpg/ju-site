<?php get_header(); ?>
<main>
<section>
  <div class="wrap narrow prose">
    <?php while (have_posts()) : the_post(); ?>
      <h1><?php the_title(); ?></h1>
      <?php the_content(); ?>
    <?php endwhile; ?>
  </div>
</section>
</main>
<?php get_footer(); ?>
