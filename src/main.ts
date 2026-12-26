import './style.css'
import { mountShell } from './app/shell'
import { pickStorage } from './app/storage'
import { loadDataset } from './datasets/load'
import { initUiLanguage } from './i18n'
import { LANGUAGES } from './languages'
import { QUIZ_TYPES } from './quizzes'
import { SOURCES } from './sources'

const storage = pickStorage()
initUiLanguage(storage, navigator.language)

mountShell(document.getElementById('app')!, {
  registries: { languages: LANGUAGES, sources: SOURCES, quizTypes: QUIZ_TYPES },
  storage,
  loadData: loadDataset,
})
