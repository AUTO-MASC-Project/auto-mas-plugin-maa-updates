import { createHash } from 'node:crypto'
import { normalize } from 'node:path'
import type { PluginFiles } from '@auto-mas/plugin-sdk/server/files'
import type { Input } from '@auto-mas/plugin-sdk/server/ui'
import { optionalText } from './native.ts'

export function maaInstallation(config: Input) {
  const command = optionalText(config, 'command') || 'maa'
  const configRoot = optionalText(config, 'configRoot')
  const dataRoot = optionalText(config, 'dataRoot')
  const env = {
    ...(configRoot ? { MAA_CONFIG_DIR: configRoot } : {}),
    ...(dataRoot ? { MAA_DATA_DIR: dataRoot } : {}),
  }
  return { command, env: configRoot || dataRoot ? env : undefined }
}

export async function cliDirectories(files: PluginFiles, dataRoot?: string) {
  // Keep this key and path identical to the maa adapter. Updates and task runs share one MaaCore cache.
  const path = dataRoot && normalize(dataRoot)
  const key = path ? createHash('sha256').update(process.platform === 'win32' ? path.toLowerCase() : path).digest('hex') : 'default'
  const [state, cache] = await Promise.all([files.data('cli', key, 'state'), files.data('cli', key, 'cache')])
  return { MAA_STATE_DIR: state, MAA_CACHE_DIR: cache }
}
