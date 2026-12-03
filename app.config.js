module.exports = ({ config }) => {
  const projectId = config.extra && config.extra.eas && config.extra.eas.projectId;

  if (!projectId) {
    throw new Error("Missing extra.eas.projectId in app.json; required for Expo Updates.");
  }

  return {
    ...config,
    android: {
      ...config.android,
      package: "com.lordsama.lordreader",
    },
    runtimeVersion: {
      policy: "fingerprint",
    },
    updates: {
      ...config.updates,
      url: `https://u.expo.dev/${projectId}`,
      checkAutomatically: "ON_LOAD",
      fallbackToCacheTimeout: 0,
    },
  };
};
