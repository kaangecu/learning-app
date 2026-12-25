import type { Source } from './types'

const s = (label: string, url: string): Source => ({ label, url })

/** The day every source below was last opened and compared with the content. */
export const CHECKED = '2026-12-25'

export const src = {
  agents: s('Anthropic, Building effective agents', 'https://www.anthropic.com/engineering/building-effective-agents'),
  converse: s('AWS, Bedrock client-side tool use', 'https://docs.aws.amazon.com/bedrock/latest/userguide/tool-use-client-side.html'),
  sqsTypes: s('AWS, SQS queue types', 'https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-queue-types.html'),
  sqsConfig: s('AWS, SQS queue parameters', 'https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-configure-queue-parameters.html'),
  sqsDlq: s('AWS, SQS dead-letter queues', 'https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html'),
  lambdaRole: s('AWS Well-Architected, Least privilege', 'https://docs.aws.amazon.com/wellarchitected/latest/framework/sec03-bp01.html'),
  snapshot: s('React, State as a snapshot', 'https://react.dev/learn/state-as-a-snapshot'),
  effect: s('React, useEffect', 'https://react.dev/reference/react/useEffect'),
  microtask: s('MDN, Microtask guide', 'https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide'),
  generics: s('TypeScript, Generics', 'https://www.typescriptlang.org/docs/handbook/2/generics.html'),
}
