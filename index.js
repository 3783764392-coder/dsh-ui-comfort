import Schema from '@deepseek-ai/schemastery'

export const name = 'ui-comfort'

/** The percentage is persisted by DSH's own settings document. */
export const Config = Schema.object({
  scale: Schema.number().min(100).max(140).step(1).default(115).volatile(),
  marketIntroScale: Schema.number().min(100).max(150).step(1).default(115).volatile(),
})

export function apply() {}
