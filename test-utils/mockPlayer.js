/**
 * Mock players for different video libraries
 * Supports all New Relic video tracker implementations:
 * - Shaka Player
 * - JW Player  
 * - Video.js
 * - HLS.js
 */

const createMockFn = () => {
  if (typeof jest !== 'undefined' && jest.fn) {
    return jest.fn();
  }
  return () => {}; // Fallback for other testing frameworks
};

/**
 * Creates a mock Shaka Player instance
 * @param {Object} config - Configuration options for the mock
 * @returns {Object} Mock Shaka Player
 */
const createMockShakaPlayer = (config = {}) => ({
  // Event handling
  addEventListener: createMockFn(),
  removeEventListener: createMockFn(),
  
  // Shaka-specific methods
  getVariantTracks: (() => {
    const fn = createMockFn();
    return fn.mockReturnValue ? fn.mockReturnValue(config.tracks || []) : 
           () => config.tracks || [];
  })(),
  
  getAssetUri: (() => {
    const fn = createMockFn();
    return fn.mockReturnValue ? fn.mockReturnValue(config.uri || 'test-uri') : 
           () => config.uri || 'test-uri';
  })(),
  
  getStats: (() => {
    const fn = createMockFn();
    return fn.mockReturnValue ? fn.mockReturnValue(config.stats || { streamBandwidth: 1000 }) : 
           () => config.stats || { streamBandwidth: 1000 };
  })(),
  
  isLive: (() => {
    const fn = createMockFn();
    return fn.mockReturnValue ? fn.mockReturnValue(config.isLive || false) : 
           () => config.isLive || false;
  })(),
  
  getMediaElement: (() => {
    const fn = createMockFn();
    return fn.mockReturnValue ? fn.mockReturnValue(config.element || { tagName: 'VIDEO' }) : 
           () => config.element || { tagName: 'VIDEO' };
  })(),
  
  getPlaybackRate: (() => {
    const fn = createMockFn();
    return fn.mockReturnValue ? fn.mockReturnValue(config.playbackRate || 1) : 
           () => config.playbackRate || 1;
  })(),
  
  // Additional methods that might be used
  ...config.customMethods
});

/**
 * Creates a mock JW Player instance
 * @param {Object} config - Configuration options for the mock
 * @returns {Object} Mock JW Player
 */
const createMockJWPlayer = (config = {}) => ({
  addEventListener: createMockFn(),
  removeEventListener: createMockFn(),
  
  // JW Player specific methods
  getPlaylist: (() => {
    const fn = createMockFn();
    return fn.mockReturnValue ? fn.mockReturnValue(config.playlist || []) : 
           () => config.playlist || [];
  })(),
  
  getPlaylistItem: (() => {
    const fn = createMockFn();
    return fn.mockReturnValue ? fn.mockReturnValue(config.item || {}) : 
           () => config.item || {};
  })(),
  
  getQualityLevels: (() => {
    const fn = createMockFn();
    return fn.mockReturnValue ? fn.mockReturnValue(config.qualities || []) : 
           () => config.qualities || [];
  })(),
  
  ...config.customMethods
});

/**
 * Creates a mock Video.js instance
 * @param {Object} config - Configuration options for the mock
 * @returns {Object} Mock Video.js Player
 */
const createMockVideoJs = (config = {}) => ({
  addEventListener: createMockFn(),
  removeEventListener: createMockFn(),
  
  // Video.js specific methods
  src: (() => {
    const fn = createMockFn();
    return fn.mockReturnValue ? fn.mockReturnValue(config.src || '') : 
           () => config.src || '';
  })(),
  
  currentSrc: (() => {
    const fn = createMockFn();
    return fn.mockReturnValue ? fn.mockReturnValue(config.currentSrc || '') : 
           () => config.currentSrc || '';
  })(),
  
  ...config.customMethods
});

module.exports = {
  createMockShakaPlayer,
  createMockJWPlayer,
  createMockVideoJs
};
