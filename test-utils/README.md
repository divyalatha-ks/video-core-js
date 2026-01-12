[![Community Project header](https://github.com/newrelic/open-source-office/raw/master/examples/categories/images/Community_Project.png)](https://github.com/newrelic/open-source-office/blob/master/examples/categories/index.md#community-project)

# New Relic Video Core - JavaScript

The New Relic video tracking core library is the base for all video trackers in the browser platform. It contains the classes and core mechanisms used by the player specific trackers.
It segregates the events into different event types based on action, such as video-related events going to `VideoAction`, ad-related events to `VideoAdAction`, errors to `VideoErrorAction`, and custom actions to `VideoCustomAction`.

## Enhanced Analytics (v4.1.1+)

This version includes enhanced video analytics components for improved performance and functionality:
- **NrVideoEventAggregator**: Advanced event aggregation and batching
- **RetryQueueHandler**: Robust retry mechanism for failed requests
- **OptimizedHttpClient**: Enhanced HTTP client with connection pooling
- **HarvestScheduler**: Intelligent harvest scheduling and optimization
- **recordEvent**: Enhanced event recording with validation

## Shared Test Utils

The video-core now provides shared testing utilities for all video tracker repositories, ensuring consistency and easier maintenance across:
- `@newrelic/video-shaka-js`
- `@newrelic/video-jw-js`
- `@newrelic/video-videojs`
- `@newrelic/video-hls-js`

See [Test Utils Documentation](test-utils/README.md) for usage details.

## Registering Trackers

Any browser-based video tracker can extend the `VideoTracker` class and use its core functionality.

To initialize a tracker, create an instance of your specific tracker class:

```javascript
const options = {
  info: {
    licenseKey: "xxxxxxxxxxx",
    beacon: "xxxxxxxxxx",
    applicationId: "xxxxxxx",
  },
};

// User can get the `info` object by completing the onboarding process on New Relic.
const tracker = new VideoSpecificTracker(player, options);
```

Some of the APIs exposed and commonly used are:

### Core APIs
- `tracker.setUserId("userId")` &mdash; Set the user ID.
- `tracker.setHarvestInterval(30000)` &mdash; Set the harvest interval time (in milliseconds).
- `tracker.setOptions({ customData: { key: value } })` &mdash; Set custom options or data.
- `tracker.sendCustom("CustomEvent", { data: "custom-test" })` &mdash; Send a custom event.

### Enhanced APIs (v4.1.1+)
- `tracker.sendVideoAction(action, data)` &mdash; Send enhanced video actions with structured data.
- `tracker.sendVideoCustomAction(action, data)` &mdash; Send custom video actions with enhanced tracking.
- `nrvideo.recordEvent(eventType, attributes)` &mdash; Record events with enhanced validation and processing.

Any event emitted by the tracker will be sent to New Relic and processed according to its type.

Once the tracker is added, any event it emits will be sent to New Relic and processed by the following functions:

```javascript
// Enhanced event methods (v4.1.1+)
tracker.sendVideoAction("VideoEvent", { data: 1 });
tracker.sendVideoCustomAction("CustomEvent", { data: "custom-test" });

// Legacy methods (still supported)
tracker.sendVideoAdAction("AdEvent", { data: "test-1" });
tracker.sendVideoErrorAction("ErrorEvent", { data: "error-test" });

// Enhanced recording
nrvideo.recordEvent("VideoAction", {
  action: "play",
  videoId: "abc123",
  duration: 120
});
```

## Testing

### Using Shared Test Utils

For testing video tracker implementations, use the shared test utilities:

```javascript
// Import shared test utilities
const { MockVideoTracker, createMockShakaPlayer } = require('@newrelic/video-core/test-utils');

// Create mock player
const mockPlayer = createMockShakaPlayer({
  tracks: [{ bandwidth: 1000000, active: true }],
  isLive: false
});

// Use in tests
const tracker = new MockVideoTracker(mockPlayer, options);
tracker.sendRequest({ action: 'play' });

// Verify calls
expect(tracker.wasMethodCalled('sendRequest')).toBe(true);
```

### Legacy Mock Support

The existing `__mock__.js` file remains available for backward compatibility:

```javascript
// Jest configuration
module.exports = {
  moduleNameMapper: {
    "^@newrelic/video-core$": "@newrelic/video-core/__mock__.js"
  }
};
```

## Data Model

To understand which actions and attributes are captured and emitted by the tracker under different event types, see [DataModel.md](DATAMODEL.md).

## Documentation

All classes are documented using autodocs. The documents, generated with [jsdoc](https://github.com/jsdoc/jsdoc), can be found in the `documentation` directory of the current repo.

# Support

New Relic has open-sourced this project. This project is provided AS-IS WITHOUT WARRANTY OR DEDICATED SUPPORT. Issues and contributions should be reported to the project here on GitHub.

We encourage you to bring your experiences and questions to the [Explorers Hub](https://discuss.newrelic.com) where our community members collaborate on solutions and new ideas.

## Community

New Relic hosts and moderates an online forum where customers can interact with New Relic employees as well as other customers to get help and share best practices. Like all official New Relic open source projects, there's a related Community topic in the New Relic Explorers Hub. You can find this project's topic/threads here:

https://discuss.newrelic.com/t/video-core-js-tracker/100303

## Issues / enhancement requests

Issues and enhancement requests can be submitted in the [Issues tab of this repository](../../issues). Please search for and review the existing open issues before submitting a new issue.

# Contributing

Contributions are encouraged! If you submit an enhancement request, we'll invite you to contribute the change yourself. Please review our [Contributors Guide](CONTRIBUTING.md).

Keep in mind that when you submit your pull request, you'll need to sign the CLA via the click-through using CLA-Assistant. If you'd like to execute our corporate CLA, or if you have any questions, please drop us an email at opensource+videoagent@newrelic.com.

# License

This project is distributed under the [Apache 2.0](https://apache.org/licenses/LICENSE-2.0.txt) License.

The video-core also uses source code from third-party libraries. Full details on which libraries are used and the terms under which they are licensed can be found in the [third-party notices document](THIRD_PARTY_NOTICES.md).
