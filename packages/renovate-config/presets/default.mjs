// presets repo: https://github.com/renovatebot/renovate/tree/master/lib/config/presets/internal
// presets: https://renovatebot.com/docs/presets-config/
// options: https://renovatebot.com/docs/configuration-options/
const defaultConfig = {
  description: 'Default Configuration',
  dependencyDashboardApproval: true,
  extends: [
    ':enableRenovate',
    ':ignoreModulesAndTests',
    // ':preserveSemverRanges',
    ':separateMajorReleases',
    ':combinePatchMinorReleases',
    ':renovatePrefix',
    ':semanticPrefixChore',
    ':disablePeerDependencies',
    ':disableDigestUpdates',
    ':semanticPrefixFixDepsChoreOthers',
    // ':rebaseStalePrs',
    ':prImmediately',
    ':prHourlyLimitNone',
    ':disableRateLimiting',
    ':automergeRequireAllStatusChecks',
    ':maintainLockFilesDisabled',
    ':ignoreUnstable',
    ':respectLatest',
    ':updateNotScheduled',
    ':npm',
    ':automergeLinters',
    // ':doNotPinPackage',
    ':semanticCommits',
    ':pinDevDependencies',
    ':timezone(Asia/Shanghai)',
    // ':automergePatch',
    // ':automergePr',
    ':assignee(fisker)',
    ':reviewer(fisker)',
    // 'npm:unpublishSafe',
  ],
  lockFileMaintenance: {
    enabled: true,
  },
  ignorePresets: [],
  packageRules: [
    {
      groupName: 'GitHub Actions',
      matchManagers: ['github-actions'],
    },
    {
      groupName: 'non-major dev-dependencies',
      matchDepTypes: ['devDependencies'],
      matchUpdateTypes: ['minor', 'patch'],
    },
  ],
  rangeStrategy: 'bump',
  vulnerabilityAlerts: {
    labels: ['security'],
    // assignees: ['@fisker'],
  },
  ignoreDeps: [
    'node',
    'typescript',
    'caniuse-lite',
    'caniuse-db',
    'electron-to-chromium',
    'renovate',
  ],
  // stabilityDays: 1,
  // schedule: ['after 5:30pm and before 5:30am'],
}

export default defaultConfig
