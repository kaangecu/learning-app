import { CHECKED, src } from './sources'
import type { Lesson } from './types'

export const agentLoop: Lesson = {
  id: 'agent-loop',
  topic: 'agents',
  title: 'How an agent works',
  minutes: 5,
  checked: CHECKED,
  sources: [src.agents, src.converse],
  check: ['ag-what', 'ag-order', 'ag-blank', 'ag-error'],
  cards: [
    {
      kind: 'cover',
      title: 'An agent is a model in a loop',
      text: 'The model picks an action, your code carries it out, and the result goes back to the model. That repeats until the job is done.',
      like: 'A chess player who dictates moves by phone. They see only what you describe, and you move the pieces.',
    },
    { kind: 'anim', anim: 'loop', title: 'Watch one go round', text: 'The model never touches your systems. It only asks. Your code decides whether to act.', like: 'A web page and its server. The browser can request anything, but the server decides what really happens.' },
    {
      kind: 'compare',
      title: 'Workflow or agent?',
      sides: [
        { name: 'Workflow', text: 'Your code fixes the steps.', example: 'Read an invoice, extract the total, save it.' },
        { name: 'Agent', text: 'The model chooses the next step.', example: 'Find out why this order is late.' },
      ],
      text: 'Agents cost more, and an early mistake can carry into later steps. If you can write the steps down, build a workflow.',
      like: 'A recipe against a chef. Follow the recipe when you know the dish. Call the chef when you only know what is in the fridge.',
    },
    {
      kind: 'code',
      title: 'Write the loop yourself',
      lines: [
        [1, 'const messages = [question];'],
        [6, 'for (let turn = 0; turn < 8; turn++) {'],
        [2, '  const res = await bedrock.send('],
        [2, '    new ConverseCommand({'],
        [2, '      modelId, messages, toolConfig,'],
        [2, '    }));'],
        [3, '  const reply = res.output!.message!;'],
        [3, '  messages.push(reply);'],
        [4, '  if (res.stopReason !== "tool_use")'],
        [4, '    return textOf(reply);'],
        [5, '  const results = await runTools(reply);'],
        [5, '  messages.push({'],
        [5, '    role: "user", content: results });'],
        [6, '}'],
        [6, 'throw new Error("Turn limit reached");'],
      ],
      steps: [
        'Start with the user’s question. This list is the agent’s whole memory: the model sees nothing else.',
        'Send the list to a model on Amazon Bedrock. toolConfig describes the tools it may ask for.',
        'Save the reply. If you skip this, the next call has a result but no record of the request.',
        'Check why the model stopped. Only "tool_use" means that a tool should run, so for anything else you leave the loop. "end_turn" means it is done. "max_tokens" means it was cut off, so do not treat that text as a finished answer.',
        'Run the tools it asked for, then add the results as a user message. One reply can ask for several tools. Each result carries the toolUseId of the request it answers. runTools is your own code.',
        'Wrap it in a loop with a limit. Without one, a confused agent keeps going and you keep paying.',
      ],
    },
    { kind: 'run', title: 'Run an agent', text: 'Goal: find out why order 4821 is late. Break the shipping tool and see what the turn limit does.' },
    {
      kind: 'text',
      title: 'A failed tool is useful news',
      text: [
        'When a tool throws, do not crash the loop. Send the error back as the result, with the status set to "error".',
        'The model can then correct its input, try another tool or tell the user what went wrong.',
        'Write errors for that reader. “Order ID needs 4 digits” helps. “Error 500” does not.',
      ],
      like: 'Compiler errors. “Missing bracket on line 12” gets you moving, and “build failed” leaves you guessing.',
    },
    {
      kind: 'recap',
      title: 'What to keep',
      points: [
        'The model asks, and your code acts.',
        'The message list is the memory, so save every reply and result.',
        'Leave the loop when no tool is requested.',
        'Always set a turn limit.',
      ],
    },
  ],
}
