import packageJSON from "../package.json" with { type: "json" }

export const NAME = "oRPC Repro"
export const VERSION = packageJSON.version

export const PORT = Number.parseInt(process.env["PORT"] ?? "4321", 10)
export const HOST = process.env["HOST"] ?? "0.0.0.0"

export const OPENAPI_PREFIX = "/"
export const RPC_PREFIX = "/rpc"

/**
 * Convert milliseconds to a human readable string (minutes, seconds, milliseconds).
 * @param milliseconds - Milliseconds to humanize.
 * @example
 * prettyMilliseconds(133) // '133ms'
 * prettyMilliseconds(1337) // '1.3s'
 * prettyMilliseconds(133777) // '2m 14s'
 */
export const prettyMilliseconds = (milliseconds: number): string => {
  if (milliseconds < 1_000) {
    return `${Math.round(milliseconds)}ms`
  }
  const seconds = milliseconds / 1_000
  if (seconds < 60) {
    return `${seconds.toFixed(1)}s`
  }
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = Math.round(seconds % 60)
  return `${minutes}m ${remainingSeconds}s`
}
