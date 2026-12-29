import { CHECKED, src } from '../sources'
import type { Unit } from '../types'

export const mcp: Unit = {
  lesson: {
    id: 'agent-mcp', topic: 'agents', title: 'One plug for every tool (MCP)', minutes: 5, checked: CHECKED,
    sources: [src.mcp, src.owasp],
    check: ['ag-mc-who', 'ag-mc-kind', 'ag-mc-transport', 'ag-mc-blank'],
    cards: [
      { kind: 'cover', title: 'Write the tool once, use it everywhere', text: 'MCP, the Model Context Protocol, is a shared way for AI apps to find and call tools. A tool server built once works in any app that speaks it.', like: 'USB-C. Before it, every phone needed its own charger.' },
      {
        kind: 'text', title: 'Three roles',
        text: [
          'The MCP host is the AI app, such as Claude Code or VS Code. It runs the model’s loop.',
          'An MCP server offers tools and data, such as your ticket system.',
          'The MCP client is the part inside the host that talks to one server. Three servers mean three clients.',
        ],
        like: 'A laptop, a printer, and one cable for each device you plug in.',
      },
      {
        kind: 'compare', title: 'Act or read?',
        sides: [
          { name: 'Tools', text: 'Things to do.', example: 'Create a ticket, run a query.' },
          { name: 'Resources', text: 'Things to look at.', example: 'The database schema, a file.' },
        ],
        text: 'There is a third kind: prompts, which are ready-made templates that a server offers.',
        like: 'A REST API: tools are like POST, resources are like GET.',
      },
      {
        kind: 'code', title: 'What goes over the wire',
        lines: [
          [1, 'const request = {'],
          [1, '  jsonrpc: "2.0",'],
          [1, '  id: 3,'],
          [2, '  method: "tools/call",'],
          [3, '  params: {'],
          [3, '    name: "tickets_create",'],
          [3, '    arguments: { title: "Login fails" },'],
          [4, '    _meta: meta,'],
          [3, '  },'],
          [1, '};'],
        ],
        steps: [
          'It is plain JSON in a format called JSON-RPC. The answer comes back with the same id.',
          'The method says what you want. tools/list asks what exists, tools/call uses one.',
          'The name must match the list exactly, and the arguments must fit the tool’s schema.',
          'meta holds the protocol version and what the client can do. Since the July 2026 version every request carries it, so a server need not remember you.',
        ],
      },
      {
        kind: 'compare', title: 'Next door or far away?',
        sides: [
          { name: 'stdio', text: 'The server runs on your machine.', example: 'A tool for local files. No network.' },
          { name: 'Streamable HTTP', text: 'The server runs somewhere else.', example: 'A company’s ticket system, with sign-in, for many users.' },
        ],
        text: 'The messages are the same either way. Only the way they travel changes.',
        like: 'Talking across the desk or by phone. The language stays the same.',
      },
      {
        kind: 'text', title: 'Every server is someone’s code',
        text: [
          'A local server runs with your rights. Install it as carefully as any other program.',
          'Its descriptions and results go straight to the model, so a bad server can inject instructions.',
          'Each connected server adds tool descriptions to the context, unless the app loads them only when needed, as Claude Code does. Connect what the job needs, not everything you can find.',
        ],
        like: 'Browser extensions. Handy, but each one sees your pages and slows things down a little.',
      },
      { kind: 'recap', title: 'What to keep', points: ['Host: the app. Server: the tools. Client: the line between them.', 'Tools act, resources are read.', 'stdio for local, HTTP for remote.', 'A server’s text reaches the model, so trust it accordingly.'] },
    ],
  },
  questions: [
    {
      id: 'ag-mc-who', topic: 'agents', after: 'agent-mcp', kind: 'single', level: 3, know: 'new',
      prompt: 'VS Code is connected to a Sentry server and a file server. How many MCP clients are there?',
      options: [
        { text: 'Two, one for each server', ok: true },
        { text: 'One, which is VS Code itself', no: 'VS Code is the host. It creates the clients.' },
        { text: 'Three, one for each program', no: 'Servers are not clients.' },
        { text: 'None, clients exist only for remote servers', no: 'Local servers need one too.' },
      ],
      hint: 'A client belongs to one connection.',
      why: 'The host creates one client for each server. Each client keeps its own connection.',
      like: 'Two phone calls need two lines, even from the same office.',
      spoils: ['mcpclient', 'mcphost'],
      source: src.mcp,
    },
    {
      id: 'ag-mc-kind', topic: 'agents', after: 'agent-mcp', kind: 'single', level: 2, know: 'new',
      prompt: 'Your server should let AI apps read the database schema as background. What do you offer it as?',
      options: [
        { text: 'A resource', ok: true },
        { text: 'A tool that runs any query', no: 'A tool acts when the model asks for it. Here the app only needs something to read.' },
        { text: 'A prompt', no: 'A prompt is a template for asking, not the data itself.' },
        { text: 'A client', no: 'The client lives in the AI app.' },
      ],
      hint: 'It is something to look at.',
      why: 'Resources provide context, such as files or a schema. Tools carry out actions, such as running a query.',
      like: 'The map on the wall of a train station. You read it, it does not move you.',
      spoils: ['resource'],
      source: src.mcp,
    },
    {
      id: 'ag-mc-transport', topic: 'agents', after: 'agent-mcp', kind: 'scenario', level: 2, know: 'new',
      prompt: 'Your team of 30 should use one internal MCP server, with sign-in. How do they reach it?',
      options: [
        { text: 'Streamable HTTP', ok: true },
        { text: 'stdio', no: 'That connects programs on the same machine, usually for one client.' },
        { text: 'A shared folder with the source code', no: 'Then everyone runs a copy, without a common sign-in.' },
        { text: 'By pasting its tools into the prompt', no: 'The model could read them, but nothing would run.' },
      ],
      hint: 'Same machine or over the network?',
      why: 'Streamable HTTP serves many remote clients and works with the usual web sign-in methods.',
      like: 'One office printer on the network, and not 30 printers with a cable.',
      spoils: ['http', 'stdio'],
      source: src.mcp,
    },
    {
      id: 'ag-mc-blank', topic: 'agents', after: 'agent-mcp', kind: 'blank', level: 1, know: 'new',
      prompt: 'Ask a server which tools it has.',
      code: '{\n  jsonrpc: "2.0",\n  id: 1,\n  method: "tools/____",\n  params: { _meta: meta },\n}',
      tiles: ['list', 'call', 'get', 'run'], answer: 'list',
      hint: 'You want all of them, not one.',
      why: 'tools/list returns names, descriptions and schemas. tools/call then uses one by its exact name.',
      like: 'Read the menu first, then order.',
      source: src.mcp,
    },
    {
      id: 'ag-mc-safe', topic: 'agents', after: 'agent-mcp', kind: 'multi', level: 3, know: 'new',
      prompt: 'You find a useful MCP server from an unknown author. What are real risks? Select all.',
      options: [
        { text: 'A local one runs with your rights on your machine', ok: true },
        { text: 'Its tool results can contain instructions for the model', ok: true },
        { text: 'Its tool descriptions take up context', ok: true },
        { text: 'It can retrain the model', no: 'It only sends text into the conversation. The model itself does not change.' },
        { text: 'It receives your whole conversation by itself', no: 'The app passes on only what a call needs. But the model can put private text into that call, so look at the inputs.' },
      ],
      hint: 'It is a program, and its text reaches the model.',
      why: 'Treat it like any package you install, and like any untrusted text that an agent reads.',
      like: 'A USB stick you found in a car park.',
      source: src.owasp,
    },
  ],
  facts: [
    { id: 'f-mc-list', topic: 'agents', title: 'The list can change', text: 'A server can tell its clients that its tools have changed, but only if they asked to be told. Then they fetch the list again.', like: 'A newsletter. You hear about the new menu only if you signed up.', source: src.mcp },
    { id: 'f-mc-ask', topic: 'agents', title: 'Servers can ask back', text: 'If something is missing, an MCP server can ask the user for it or for a confirmation. This is called elicitation.', like: 'A waiter who comes back: “How would you like your steak?”', source: src.mcp },
  ],
}
