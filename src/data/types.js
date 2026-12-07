/**
 * Content model from design/05-build-atlas.design.md section 10.
 * JSDoc typedefs (this repo has no type-checker; the shapes document data).
 *
 * @typedef {Object} ProjectMedia
 * @property {string} src
 * @property {string} alt
 * @property {number} width
 * @property {number} height
 * @property {string} [caption]
 *
 * @typedef {Object} PortfolioProject
 * @property {string} slug
 * @property {string} name
 * @property {string} summary
 * @property {string[]} stack
 * @property {boolean} [featured]  Marks the three atlas case studies.
 * @property {string} [node]       Atlas node id this project answers.
 * @property {ProjectMedia[]} [evidence]
 * @property {string} [role]
 * @property {string} [period]
 * @property {string} [context]
 * @property {{ title: string, body: string }[]} [decisions]
 * @property {string} [outcome]
 * @property {{ demo?: string, repository?: string }} [links]
 */

export {};
