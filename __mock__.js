/**
 * Enhanced Mock for @newrelic/video-core
 *
 * WHY THIS EXISTS:
 * ----------------
 * @newrelic/video-core ships as a pre-built, minified webpack bundle (dist/cjs/index.js).
 * Jest cannot properly transform minified bundles, even with transformIgnorePatterns configured.
 * This causes "Super expression must either be null or a function" errors when running Jest tests
 * in video agent repositories that depend on video-core.
 *
 * ENHANCED FEATURES:
 * ------------------
 * - Call tracking: Automatically tracks method calls, arguments, and timestamps
 * - Test helpers: Methods like wasMethodCalled(), getCallCount(), getCallArguments()
 * - Call order verification: Check if methods were called in expected sequence
 * - Framework agnostic: Works with Jest, Mocha, Sinon, or any testing framework
 * - Optional: Call tracking can be disabled by setting options.disableCallTracking = true
 *
 * HOW TO USE:
 * -----------
 * In your Jest configuration (jest.config.js), add:
 *
 * ```javascript
 * module.exports = {
 *   moduleNameMapper: {
 *     "^@newrelic/video-core$": "@newrelic/video-core/__mock__.js"
 *   }
 * };
 * ```
 *
 * USAGE EXAMPLES:
 * ---------------
 * ```javascript
 * const { VideoTracker } = require('@newrelic/video-core');
 * const tracker = new VideoTracker(mockPlayer);
 *
 * tracker.sendStart();
 * tracker.sendPause();
 *
 * // Test assertions
 * expect(tracker.wasMethodCalled('sendStart')).toBe(true);
 * expect(tracker.getCallCount('sendStart')).toBe(1);
 * expect(tracker.wasCalledInOrder(['sendStart', 'sendPause'])).toBe(true);
 * ```
 *
 * IMPORTANT:
 * ----------
 * - This mock is ONLY for testing purposes
 * - It provides enhanced call tracking for comprehensive unit tests
 * - It is NOT included in the built dist/ bundles
 * - Framework-agnostic design works with any testing library
 * - Consumer tests can still override methods with their own mocks/spies as needed
 */

const nrvideo = {
  /**
   * Base VideoTracker class
   * Provides the minimal interface that video trackers extend from
   */
  VideoTracker: class VideoTracker {
    constructor(player, options) {
      this.player = player;
      this.options = options || {};
      this.tag = player;

      // Optional call tracking (enabled by default, can be disabled)
      if (!this.options.disableCallTracking) {
        this._methodCalls = new Map();
        this._callOrder = [];
      }
    }

    /**
     * Internal method to track method calls
     * @private
     */
    _trackCall(methodName, args) {
      if (this._methodCalls) {
        // Track call arguments
        if (!this._methodCalls.has(methodName)) {
          this._methodCalls.set(methodName, []);
        }
        this._methodCalls.get(methodName).push({
          args: Array.from(args),
          timestamp: Date.now()
        });

        // Track call order
        this._callOrder.push({
          method: methodName,
          timestamp: Date.now()
        });
      }
    }

    // Event sending methods (stubbed for testing with call tracking)
    sendDownload() {
      this._trackCall('sendDownload', arguments);
    }

    sendRequest() {
      this._trackCall('sendRequest', arguments);
    }

    sendBufferStart() {
      this._trackCall('sendBufferStart', arguments);
    }

    sendBufferEnd() {
      this._trackCall('sendBufferEnd', arguments);
    }

    sendResume() {
      this._trackCall('sendResume', arguments);
    }

    sendStart() {
      this._trackCall('sendStart', arguments);
    }

    sendPause() {
      this._trackCall('sendPause', arguments);
    }

    sendSeekStart() {
      this._trackCall('sendSeekStart', arguments);
    }

    sendSeekEnd() {
      this._trackCall('sendSeekEnd', arguments);
    }

    sendError() {
      this._trackCall('sendError', arguments);
    }

    sendEnd() {
      this._trackCall('sendEnd', arguments);
    }

    sendAdClick() {
      this._trackCall('sendAdClick', arguments);
    }

    sendAdQuartile() {
      this._trackCall('sendAdQuartile', arguments);
    }

    sendRenditionChanged() {
      this._trackCall('sendRenditionChanged', arguments);
    }

    setAdsTracker() {
      this._trackCall('setAdsTracker', arguments);
    }

    getTrackerVersion() {
      this._trackCall('getTrackerVersion', arguments);
      return '1.0.0';
    }

    setPlayer(player, tag) {
      this._trackCall('setPlayer', arguments);
      this.player = player;
      this.tag = tag || player;
    }

    // Test helper methods for call verification
    /**
     * Check if a method was called at least once
     * @param {string} methodName - Name of the method to check
     * @returns {boolean} True if method was called
     */
    wasMethodCalled(methodName) {
      return this._methodCalls ? this._methodCalls.has(methodName) : false;
    }

    /**
     * Get the number of times a method was called
     * @param {string} methodName - Name of the method to check
     * @returns {number} Number of times the method was called
     */
    getCallCount(methodName) {
      if (!this._methodCalls || !this._methodCalls.has(methodName)) {
        return 0;
      }
      return this._methodCalls.get(methodName).length;
    }

    /**
     * Get all arguments from a specific method call
     * @param {string} methodName - Name of the method
     * @param {number} callIndex - Index of the call (0-based, defaults to 0)
     * @returns {Array} Arguments passed to the method call
     */
    getCallArguments(methodName, callIndex = 0) {
      if (!this._methodCalls || !this._methodCalls.has(methodName)) {
        return null;
      }
      const calls = this._methodCalls.get(methodName);
      return callIndex < calls.length ? calls[callIndex].args : null;
    }

    /**
     * Get all calls for a specific method with timestamps
     * @param {string} methodName - Name of the method
     * @returns {Array} Array of call objects with args and timestamps
     */
    getAllCalls(methodName) {
      if (!this._methodCalls || !this._methodCalls.has(methodName)) {
        return [];
      }
      return this._methodCalls.get(methodName).slice(); // Return a copy
    }

    /**
     * Get the chronological order of all method calls
     * @returns {Array} Array of {method, timestamp} objects in call order
     */
    getCallOrder() {
      return this._callOrder ? this._callOrder.slice() : [];
    }

    /**
     * Reset all call tracking data
     */
    resetCallTracking() {
      if (this._methodCalls) {
        this._methodCalls.clear();
        this._callOrder = [];
      }
    }

    /**
     * Get a summary of all tracked method calls
     * @returns {Object} Summary object with method names as keys and call counts as values
     */
    getCallSummary() {
      if (!this._methodCalls) {
        return {};
      }
      const summary = {};
      for (const [methodName, calls] of this._methodCalls) {
        summary[methodName] = calls.length;
      }
      return summary;
    }

    /**
     * Check if methods were called in a specific order
     * @param {Array<string>} expectedOrder - Array of method names in expected order
     * @returns {boolean} True if methods were called in the specified order
     */
    wasCalledInOrder(expectedOrder) {
      if (!this._callOrder || expectedOrder.length === 0) {
        return expectedOrder.length === 0;
      }

      let orderIndex = 0;
      for (const call of this._callOrder) {
        if (call.method === expectedOrder[orderIndex]) {
          orderIndex++;
          if (orderIndex === expectedOrder.length) {
            return true;
          }
        }
      }
      return orderIndex === expectedOrder.length;
    }
  },

  /**
   * Core module
   * Handles tracker registration and management
   */
  Core: {
    addTracker: function() {}
  },

  /**
   * Log module
   * Handles debug logging
   */
  Log: {
    debugCommonVideoEvents: function() {}
  }
};

// Export as default for ES6 import compatibility
module.exports = nrvideo;
module.exports.default = nrvideo;
