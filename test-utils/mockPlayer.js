/**
 * Player-specific mock factories for different video players
 * Framework-agnostic design supporting Jest, Mocha, and Sinon
 */

/**
 * Framework-agnostic mock function creation
 */
const createMockFn = () => {
  // Jest detection
  if (typeof jest !== 'undefined' && jest.fn) {
    return jest.fn();
  }

  // Sinon detection
  if (typeof sinon !== 'undefined' && sinon.stub) {
    return sinon.stub();
  }

  // Fallback for other frameworks or plain usage
  const mockFn = function(...args) {
    if (mockFn._calls) {
      mockFn._calls.push(args);
    }
    return mockFn._returnValue;
  };
  mockFn._calls = [];
  mockFn._returnValue = undefined;
  mockFn.mockReturnValue = (value) => {
    mockFn._returnValue = value;
    return mockFn;
  };
  mockFn.getCalls = () => mockFn._calls;

  return mockFn;
};

/**
 * Create a mock Shaka Player instance
 * @param {Object} config - Configuration options
 * @returns {Object} Mock Shaka Player
 */
const createMockShakaPlayer = (config = {}) => ({
  addEventListener: createMockFn(),
  removeEventListener: createMockFn(),
  getVariantTracks: (() => {
    const fn = createMockFn();
    // Handle both Jest and fallback mock functions
    if (fn.mockReturnValue) {
      return fn.mockReturnValue(config.tracks || []);
    } else {
      fn._returnValue = config.tracks || [];
      return fn;
    }
  })(),
  getAssetUri: (() => {
    const fn = createMockFn();
    if (fn.mockReturnValue) {
      return fn.mockReturnValue(config.uri || 'test-uri');
    } else {
      fn._returnValue = config.uri || 'test-uri';
      return fn;
    }
  })(),
  getConfiguration: (() => {
    const fn = createMockFn();
    if (fn.mockReturnValue) {
      return fn.mockReturnValue(config.configuration || {});
    } else {
      fn._returnValue = config.configuration || {};
      return fn;
    }
  })(),
  getStats: (() => {
    const fn = createMockFn();
    if (fn.mockReturnValue) {
      return fn.mockReturnValue(config.stats || {});
    } else {
      fn._returnValue = config.stats || {};
      return fn;
    }
  })(),
  isLive: (() => {
    const fn = createMockFn();
    if (fn.mockReturnValue) {
      return fn.mockReturnValue(config.isLive || false);
    } else {
      fn._returnValue = config.isLive || false;
      return fn;
    }
  })(),
  load: createMockFn(),
  play: createMockFn(),
  pause: createMockFn(),
  destroy: createMockFn()
});

/**
 * Create a mock Video.js Player instance
 * @param {Object} config - Configuration options
 * @returns {Object} Mock Video.js Player
 */
const createMockVideoJs = (config = {}) => ({
  on: createMockFn(),
  off: createMockFn(),
  trigger: createMockFn(),
  currentSrc: (() => {
    const fn = createMockFn();
    if (fn.mockReturnValue) {
      return fn.mockReturnValue(config.src || 'test-video.mp4');
    } else {
      fn._returnValue = config.src || 'test-video.mp4';
      return fn;
    }
  })(),
  duration: (() => {
    const fn = createMockFn();
    if (fn.mockReturnValue) {
      return fn.mockReturnValue(config.duration || 120);
    } else {
      fn._returnValue = config.duration || 120;
      return fn;
    }
  })(),
  currentTime: (() => {
    const fn = createMockFn();
    if (fn.mockReturnValue) {
      return fn.mockReturnValue(config.currentTime || 0);
    } else {
      fn._returnValue = config.currentTime || 0;
      return fn;
    }
  })(),
  paused: (() => {
    const fn = createMockFn();
    if (fn.mockReturnValue) {
      return fn.mockReturnValue(config.paused !== undefined ? config.paused : true);
    } else {
      fn._returnValue = config.paused !== undefined ? config.paused : true;
      return fn;
    }
  })(),
  play: createMockFn(),
  pause: createMockFn(),
  dispose: createMockFn()
});

/**
 * Create a mock JW Player instance
 * @param {Object} config - Configuration options
 * @returns {Object} Mock JW Player
 */
const createMockJWPlayer = (config = {}) => ({
  on: createMockFn(),
  off: createMockFn(),
  trigger: createMockFn(),
  getPlaylistItem: (() => {
    const fn = createMockFn();
    if (fn.mockReturnValue) {
      return fn.mockReturnValue(config.playlistItem || { file: 'test-video.mp4' });
    } else {
      fn._returnValue = config.playlistItem || { file: 'test-video.mp4' };
      return fn;
    }
  })(),
  getDuration: (() => {
    const fn = createMockFn();
    if (fn.mockReturnValue) {
      return fn.mockReturnValue(config.duration || 120);
    } else {
      fn._returnValue = config.duration || 120;
      return fn;
    }
  })(),
  getPosition: (() => {
    const fn = createMockFn();
    if (fn.mockReturnValue) {
      return fn.mockReturnValue(config.position || 0);
    } else {
      fn._returnValue = config.position || 0;
      return fn;
    }
  })(),
  getState: (() => {
    const fn = createMockFn();
    if (fn.mockReturnValue) {
      return fn.mockReturnValue(config.state || 'idle');
    } else {
      fn._returnValue = config.state || 'idle';
      return fn;
    }
  })(),
  play: createMockFn(),
  pause: createMockFn(),
  stop: createMockFn(),
  remove: createMockFn()
});

module.exports = {
  createMockShakaPlayer,
  createMockVideoJs,
  createMockJWPlayer,
  createMockFn
};