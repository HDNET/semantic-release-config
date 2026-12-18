import base from './index.js'

// This repo publishes to npmjs via trusted publishing (OIDC): swap the yarn/CodeArtifact plugins for @semantic-release/npm.
const isYarnPlugin = (p) => p[0] === 'semantic-release-yarn' || p[1]?.prepareCmd
const plugins = base.plugins.filter((p) => !isYarnPlugin(p))
const gitIndex = plugins.findIndex((p) => p[0] === '@semantic-release/git')
plugins.splice(gitIndex, 0, ['@semantic-release/npm', { npmPublish: true }])

export default { ...base, plugins }
