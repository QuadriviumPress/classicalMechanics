// site.js — site metadata for Nunjucks templates.
import { book } from '@quadriviumpress/eleventy-tools/book.js';

export default {
  title: 'Essentials of Classical Mechanics',
  tagline: 'An Open Textbook (Ryan D. Martin)',
  description:
    'Essentials of Classical Mechanics by Ryan D. Martin develops analytic ' +
    'mechanics from generalized coordinates and the calculus of variations ' +
    'through virtual work, the Lagrangian and Hamiltonian formalisms, ' +
    'conservation laws, canonical transformations and continuous media.',
  keywords:
    'Classical Mechanics, Lagrangian, Hamiltonian, Physics, Open Textbook, Ryan D. Martin',
  themeColor: '#1F4E5F',
  author: 'Ryan D. Martin',
  url: book.origin,
  baseUrl: book.baseUrl,
  repositoryUrl: book.repositoryUrl,
  sourceUrl: 'https://github.com/OSTP/ClassicalMechanics',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  licenseLabel: 'Creative Commons Attribution-ShareAlike 4.0 International',
};
