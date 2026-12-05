import type { FeatureRuntime } from '@auto-mas/plugin-sdk/server/features'
import { createMaaUpdateFeature } from './lib/maa-updates.ts'

export default function createFeature({ files }: FeatureRuntime) {
  return createMaaUpdateFeature(files.forPlugin('maa'), files.forPlugin('maa-updates'))
}
