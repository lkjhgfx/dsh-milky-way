#!/usr/bin/env node
/**
 * Publish this plugin folder as a GitHub repository without requiring git/gh.
 *
 * Usage (PowerShell):
 *   $env:GITHUB_TOKEN = "ghp_..."    # token with repo (or public_repo) scope
 *   node tools/publish-github.mjs
 *   node tools/publish-github.mjs --repo my-milky-way --private
 *
 * The script uses the GitHub REST API:
 *   1. validates the token (/user)
 *   2. creates the repository if it does not exist
 *   3. uploads every packaged file as blobs, builds one tree, creates a commit
 *      and publishes it to the default branch.
 */
import { readdir, readFile } from 'node:fs/promises'
import { statSync } from 'node:fs'
import { relative, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const API = 'https://api.github.com'
const ROOT = join(fileURLToPath(new URL('.', import.meta.url)), '..')
const EXCLUDE_DIRS = new Set(['node_modules', '.git'])
const EXCLUDE_FILES = new Set(['docs/gui-test.png'])
const args = process.argv.slice(2)
const argValue = (name, fallback) => {
  const i = args.indexOf(name)
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback
}
const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN
const repoName = argValue('--repo', 'dsh-milky-way')
const isPrivate = args.includes('--private')
const description = 'A DeepSeek Harness plugin that embeds an explorable WebGL Milky Way: 3D galaxy, Sagittarius A* lensing, Earth admin atlas, live solar system and TLE/SGP4 spacecraft.'

if (!token) {
  console.error('Missing GITHUB_TOKEN (or GH_TOKEN). Create a fine-grained or classic PAT with repo scope and set it in the environment.')
  process.exit(1)
}

async function api(method, path, body) {
  const res = await fetch(API + path, {
    method,
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${token}`,
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'dsh-milky-way-publish',
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  })
  const text = await res.text()
  let data
  try { data = text ? JSON.parse(text) : {} } catch { data = { raw: text } }
  if (!res.ok) {
    const err = new Error(`${method} ${path} -> HTTP ${res.status}: ${data.message || text.slice(0, 300)}`)
    err.status = res.status
    throw err
  }
  return data
}

async function collect(dir, out = []) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!EXCLUDE_DIRS.has(entry.name)) await collect(join(dir, entry.name), out)
    } else {
      const full = join(dir, entry.name)
      const rel = relative(ROOT, full).replace(/\\/g, '/')
      if (!EXCLUDE_FILES.has(rel)) out.push({ full, rel })
    }
  }
  return out
}

async function main() {
  const me = await api('GET', '/user')
  const owner = me.login
  console.log(`Authenticated as ${owner} (${me.name || me.login})`)

  let repo
  try {
    repo = await api('GET', `/repos/${owner}/${repoName}`)
    console.log(`Using existing repository ${repo.full_name}`)
  } catch (error) {
    if (error.status !== 404) throw error
    repo = await api('POST', '/user/repos', {
      name: repoName,
      description,
      private: isPrivate,
      has_issues: true,
      has_wiki: false,
      auto_init: false,
    })
    console.log(`Created repository ${repo.full_name}`)
  }

  const defaultBranch = repo.default_branch || 'main'
  const files = await collect(ROOT)
  console.log(`Uploading ${files.length} files (${(files.reduce((s, f) => s + statSync(f.full).size, 0) / 1024 / 1024).toFixed(1)} MB)`)

  const tree = []
  for (const file of files) {
    const buf = await readFile(file.full)
    const blob = await api('POST', `/repos/${owner}/${repoName}/git/blobs`, {
      content: buf.toString('base64'),
      encoding: 'base64',
    })
    tree.push({ path: file.rel, mode: '100644', type: 'blob', sha: blob.sha })
  }

  const gitTree = await api('POST', `/repos/${owner}/${repoName}/git/trees`, { tree })
  const commit = await api('POST', `/repos/${owner}/${repoName}/git/commits`, {
    message: 'Release dsh-milky-way 1.0.0 — interactive Milky Way atlas plugin for DeepSeek Harness',
    tree: gitTree.sha,
    parents: [],
  })

  let refExists = true
  try {
    await api('GET', `/repos/${owner}/${repoName}/git/ref/heads/${defaultBranch}`)
  } catch (error) {
    if (error.status === 404) refExists = false
    else throw error
  }

  if (refExists) {
    await api('PATCH', `/repos/${owner}/${repoName}/git/refs/heads/${defaultBranch}`, {
      sha: commit.sha,
      force: true,
    })
  } else {
    await api('POST', `/repos/${owner}/${repoName}/git/refs`, {
      ref: `refs/heads/${defaultBranch}`,
      sha: commit.sha,
    })
    await api('PATCH', `/repos/${owner}/${repoName}`, { default_branch: defaultBranch })
  }

  console.log(`Published https://github.com/${owner}/${repoName}`)
  console.log(`Commit ${commit.sha}`)
}

main().catch((error) => {
  console.error(error.message || error)
  process.exit(1)
})
