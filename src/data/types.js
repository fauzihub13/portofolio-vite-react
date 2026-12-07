// JSDoc-only typedefs for the portfolio content model. No runtime exports.
export {};

/**
 * @typedef {Object} ProjectMedia
 * @property {string} src
 * @property {string} alt
 * @property {number} width
 * @property {number} height
 * @property {string} [caption]
 */

/**
 * @typedef {Object} ProjectDecision
 * @property {string} title
 * @property {string} body
 */

/**
 * @typedef {Object} PortfolioProject
 * @property {string} slug
 * @property {string} name
 * @property {string} summary
 * @property {string[]} stack
 * @property {boolean} [featured]
 * @property {ProjectMedia[]} [evidence]
 * @property {string} [role]
 * @property {string} [period]
 * @property {string} [context]
 * @property {ProjectDecision[]} [decisions]
 * @property {string} [outcome]
 * @property {{ demo?: string, repository?: string }} [links]
 */

/**
 * @typedef {Object} AtlasNode
 * @property {string} id
 * @property {string} label
 * @property {string} slug
 * @property {string} kicker
 */

/**
 * @typedef {Object} ContactLink
 * @property {string} label
 * @property {string} href
 * @property {string} [note]
 */
