// @ts-check
import { defineConfig } from "astro/config"

const isGhPages = process.env.GITHUB_ACTIONS === "true"
const owner = process.env.GITHUB_REPOSITORY_OWNER
const repo = process.env.GITHUB_REPOSITORY?.split("/")[1]

export default defineConfig({
  ...(isGhPages && owner && repo
    ? {
        site: `https://${owner}.github.io`,
        base: repo.toLowerCase() === `${owner.toLowerCase()}.github.io` ? "/" : `/${repo}`,
      }
    : {}),
})
