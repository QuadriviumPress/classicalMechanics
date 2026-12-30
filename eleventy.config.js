import { addReader } from '@quadriviumpress/eleventy-reader';
import { configureBook } from '@quadriviumpress/eleventy-tools/config.js';

export default function (eleventyConfig) {
  addReader(eleventyConfig, 'latex');
  return configureBook(eleventyConfig, {
    // _data/book.js reads the LaTeX source.
    watch: ['./tex/', './lib/'],
    passthrough: {
      // Every figure is a raster committed next to the LaTeX.
      'tex/figures': 'figures',
    },
  });
}
