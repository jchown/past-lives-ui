import { fileURLToPath } from 'node:url'
import { includeIgnoreFile } from 'eslint/config'
import js from '@eslint/js'
import pluginVue from 'eslint-plugin-vue'
import {
  configureVueProject,
  defineConfigWithVueTs,
  vueTsConfigs,
} from '@vue/eslint-config-typescript'

// Timeline.vue is plain JavaScript
configureVueProject({ scriptLangs: ['ts', 'js'] })

export default defineConfigWithVueTs(
  includeIgnoreFile(fileURLToPath(new URL('.gitignore', import.meta.url))),
  js.configs.recommended,
  pluginVue.configs['flat/essential'],
  vueTsConfigs.base,
  {
    rules: {
      'vue/multi-word-component-names': 'off',
      // TypeScript already reports undefined names
      'no-undef': 'off',
      'no-unused-vars': ['error', { caughtErrors: 'none' }],
    },
  },
)
