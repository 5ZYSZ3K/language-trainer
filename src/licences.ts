import './style.css'
import { mountLicences } from './app/licences-page'
import { pickStorage } from './app/storage'
import { initUiLanguage } from './i18n'
import { SOURCES } from './sources'

initUiLanguage(pickStorage(), navigator.language)

mountLicences(document.getElementById('app')!, SOURCES)
