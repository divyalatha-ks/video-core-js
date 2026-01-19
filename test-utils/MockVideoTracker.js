/**
 * Enhanced MockVideoTracker with call tracking capabilities
 * Framework-agnostic design supporting Jest, Mocha, and Sinon
 */

class MockVideoTracker {
  constructor(player, options = {}) {
    this.player = player;
    this.options = options;
    this._methodCalls = new Map();

    // Mock tag object for compatibility
    this.tag = {
      addEventListener: this._createMockFn(),
      removeEventListener: this._createMockFn()
    };

    // Initialize all VideoTracker methods
    this._initializeMethods();
  }

  /**
   * Framework-agnostic mock function creation
   */
  _createMockFn() {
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
  }

  /**
   * Track method calls for testing verification
   */
  _trackCall(methodName, args) {
    if (!this._methodCalls.has(methodName)) {
      this._methodCalls.set(methodName, []);
    }
    this._methodCalls.get(methodName).push(Array.from(args));
  }

  /**
   * Initialize all VideoTracker methods with call tracking
   */
  _initializeMethods() {
    // Core tracking methods
    this.sendDownload = (...args) => {
      this._trackCall('sendDownload', args);
    };

    this.sendRequest = (...args) => {
      this._trackCall('sendRequest', args);
    };

    this.sendStart = (...args) => {
      this._trackCall('sendStart', args);
    };

    this.sendEnd = (...args) => {
      this._trackCall('sendEnd', args);
    };

    this.sendPause = (...args) => {
      this._trackCall('sendPause', args);
    };

    this.sendResume = (...args) => {
      this._trackCall('sendResume', args);
    };

    this.sendSeekStart = (...args) => {
      this._trackCall('sendSeekStart', args);
    };

    this.sendSeekEnd = (...args) => {
      this._trackCall('sendSeekEnd', args);
    };

    this.sendBufferStart = (...args) => {
      this._trackCall('sendBufferStart', args);
    };

    this.sendBufferEnd = (...args) => {
      this._trackCall('sendBufferEnd', args);
    };

    this.sendError = (...args) => {
      this._trackCall('sendError', args);
    };

    this.sendCustom = (...args) => {
      this._trackCall('sendCustom', args);
    };

    // Ad tracking methods
    this.sendAdStart = (...args) => {
      this._trackCall('sendAdStart', args);
    };

    this.sendAdEnd = (...args) => {
      this._trackCall('sendAdEnd', args);
    };

    this.sendAdPause = (...args) => {
      this._trackCall('sendAdPause', args);
    };

    this.sendAdResume = (...args) => {
      this._trackCall('sendAdResume', args);
    };

    this.sendAdClick = (...args) => {
      this._trackCall('sendAdClick', args);
    };

    this.sendAdError = (...args) => {
      this._trackCall('sendAdError', args);
    };

    this.sendAdBreakStart = (...args) => {
      this._trackCall('sendAdBreakStart', args);
    };

    this.sendAdBreakEnd = (...args) => {
      this._trackCall('sendAdBreakEnd', args);
    };

    // Configuration methods
    this.setUserId = (...args) => {
      this._trackCall('setUserId', args);
    };

    this.setOptions = (...args) => {
      this._trackCall('setOptions', args);
    };

    this.setHarvestInterval = (...args) => {
      this._trackCall('setHarvestInterval', args);
    };
  }

  // Test helper methods

  /**
   * Get all calls made to a specific method
   * @param {string} methodName - Name of the method
   * @returns {Array} Array of call arguments
   */
  getMethodCalls(methodName) {
    return this._methodCalls.get(methodName) || [];
  }

  /**
   * Check if a method was called
   * @param {string} methodName - Name of the method
   * @returns {boolean} True if method was called
   */
  wasMethodCalled(methodName) {
    return this._methodCalls.has(methodName);
  }

  /**
   * Get the number of times a method was called
   * @param {string} methodName - Name of the method
   * @returns {number} Number of calls
   */
  getCallCount(methodName) {
    return this.getMethodCalls(methodName).length;
  }

  /**
   * Reset call tracking for all methods
   */
  resetCallTracking() {
    this._methodCalls.clear();
  }

  /**
   * Get all tracked method names
   * @returns {Array} Array of method names that have been called
   */
  getCalledMethods() {
    return Array.from(this._methodCalls.keys());
  }
}

module.exports = MockVideoTracker;