module.exports = function(eleventyConfig) {
  eleventyConfig.addPassthroughCopy("styles");
  eleventyConfig.addPassthroughCopy("images");

  eleventyConfig.addShortcode("itemCard", function(title, url, img, excerpt){
    return `
      <article class="card">
        <a class="card-link" href="${url}">
          <img class="card-img" src="${img}" alt="${title} photo" />
          <div class="card-body">
            <h3 class="card-title">${title}</h3>
            <p class="card-excerpt">${excerpt}</p>
          </div>
        </a>
      </article>
    `;
  });

  return {
    dir: {
      input: ".",
      includes: "_includes",
      output: "_site"
    }
  };
};
