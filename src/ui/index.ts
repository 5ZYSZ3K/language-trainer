// Shared DOM building blocks (for type-in quizzes: the layout of a round, letter tiles, shortcuts; the element look-up and the link to another site)
// and their texts. Nothing here runs at import time: every function is called by the shell or a quiz's mount.
export { fillAnswerLine } from './answer-line'
export { closeOnClickOutside } from './dialog'
export { externalLink, finder, linkedText, textSpan, type Find } from './dom'
export { createGoTo, type GoTo, type GoToTextKey } from './go-to'
export { enableShortcuts } from './shortcut-input'
export { attachRoundActions, oneFieldCell, roundLayout } from './round-layout'
export { fillSpecialChars, insertAtCaret } from './special-chars'
export { uiTexts, type UiTextKey } from './texts'
