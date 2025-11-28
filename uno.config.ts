import {
  defineConfig,
  presetWind4
} from 'unocss'
import UnocssPresetElPlus from './package/index'

export default defineConfig({
  presets: [
    presetWind4(),
    UnocssPresetElPlus()
  ]
})
