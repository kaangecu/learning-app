import { CHECKED, src } from '../sources'
import type { Unit } from '../types'

export const testing: Unit = {
  lesson: {
    id: 're-testing', topic: 'react', title: 'What to test, and where', minutes: 5, checked: CHECKED, asksFirst: true,
    sources: [src.tlQueries, src.tlAsync, src.tlPrinciples, src.vitestRequests, src.whatToTest, src.testPyramid],
    check: ['re-te-query', 're-te-async', 're-te-mock', 're-te-level'],
    cards: [
      { kind: 'cover', title: 'Green tests, broken shop', text: 'A test is worth something if it fails when users would complain, and stays quiet when you only tidy up. Four questions about writing such tests.', like: 'A smoke alarm. It should react to fire, and not to toast.' },
      {
        kind: 'text', for: 're-te-query', title: 'Look for things like a user does',
        text: [
          'getByRole asks for “the button called Save”. This is how a screen reader finds it, and roughly how you do.',
          'Rename a class or change the layout, and the test still passes. Turn the button into a div, and it fails, as it should.',
          'The order to try: role, then label for form fields, then text. A test id comes last, because no user can see it.',
        ],
        like: 'You tell a friend “the red door next to the bakery”, not “the door with the serial number 4711”.',
      },
      {
        kind: 'compare', for: 're-te-async', title: 'get, query, find',
        sides: [
          { name: 'getBy', text: 'It must be there now. If not, the test fails with a helpful message.', example: 'getByRole("button")' },
          { name: 'queryBy', text: 'It may be missing. Then you get null, so you can check that it is gone.', example: 'expect(queryByRole("alert")).toBeNull()' },
          { name: 'findBy', text: 'It will be there soon. You wait for it, by default up to one second.', example: 'await findByText("Buy milk")' },
        ],
        text: 'Do not add a fixed pause to a test. It is too long on most days, and too short on a slow one.',
        like: 'Your keys, a surprise guest and the bus. You check that the first are there, are fine if the second does not come, and wait for the third.',
      },
      {
        kind: 'code', for: 're-te-mock', title: 'Fake the network, not your code',
        lines: [[1, 'server.use('], [1, '  http.get("/api/todos", () =>'], [1, '    HttpResponse.json([{ id: 1,'], [1, '      title: "Buy milk" }])));'], [2, ''], [2, 'render(<Todos />);'], [3, 'await user.click(await screen'], [3, '  .findByRole("checkbox",'], [3, '    { name: "Buy milk" }));'], [4, ''], [4, 'expect(screen.getByText("1 of 1 done"))'], [4, '  .toBeVisible();']],
        steps: ['Mock Service Worker answers the request. Your fetch code runs for real and notices no difference.', 'The real component, with its real hooks.', 'user-event does everything a click does, and not just one event.', 'Check what the user sees, not which function was called.'],
        like: 'A flight simulator. The weather is fake, but the cockpit and the pilot are real.',
      },
      {
        kind: 'text', for: 're-te-level', title: 'As low as possible, as high as needed',
        text: [
          'Unit tests are fast and exact, so many rules and edge cases belong there.',
          'Integration tests render a page with a fake network. They find mistakes between the parts, and in a React app they often give you the most for your time.',
          'End-to-end tests drive a real browser. Keep a few for the paths that cost money when they break: sign in, pay.',
          'How many of each depends on the project. Ask where your last five bugs would have been caught.',
        ],
        like: 'Building a car. You test each bolt by machine, the engine on a bench, and the whole car on a few real roads.',
      },
      { kind: 'recap', title: 'What to keep', points: ['Find by role, act like a user, check what is visible.', 'findBy waits, queryBy may be empty, getBy must be there.', 'Fake what you do not own. Keep your own code real.', 'Many small tests for rules, a few big ones for the paths that matter.'] },
    ],
  },
  questions: [
    {
      id: 're-te-query', topic: 'react', kind: 'single', level: 2, know: 'known',
      prompt: 'You want to click “Save” in a test. Which line fails if the button is no longer a real button, but survives a new design?',
      options: [
        { text: 'getByText("Save")', no: 'It also finds a heading or a div that says Save.' },
        { text: 'document.querySelector(".btn-primary")', no: 'It breaks when the class changes, and it does not care what the element is.' },
        { text: 'getByTestId("save-button")', no: 'It finds a div with this id as well.' },
        { text: 'getByRole("button", { name: "Save" })', ok: true },
      ],
      hint: 'Which one describes what a screen reader announces?',
      why: 'The role and the name are what users rely on. The Testing Library docs call it the top choice for almost everything.',
      like: 'You look for “the exit”, not for the green sign of a certain brand.',
      spoils: ['role2'], source: src.tlQueries,
    },
    {
      id: 're-te-async', topic: 'react', kind: 'bug', level: 2, know: 'known',
      prompt: 'The todos come from a server. The test says that it cannot find “Buy milk”, but in the browser it is there. Tap the line you would change.',
      code: 'test("shows the todos", async () => {\n  render(<Todos />);\n  const item = screen.getByText("Buy milk");\n  expect(item).toBeVisible();\n});',
      lines: [2],
      hint: 'When does the answer of the server arrive?',
      why: 'getBy looks once, right now. Write await screen.findByText("Buy milk"), which looks again and again until the text is there or one second is over.',
      like: 'You open the oven right after you put the cake in, and complain that there is no cake.',
      spoils: ['getby', 'findby'], source: src.tlAsync,
    },
    {
      id: 're-te-mock', topic: 'react', kind: 'scenario', level: 3, know: 'known',
      prompt: 'A test replaces your useCart hook, your price formatter and fetch with fakes. It is green, and the cart is broken. What do you change?',
      options: [
        { text: 'Check that each fake was called with the right values', no: 'You would test the fakes even more closely, and still not the cart.' },
        { text: 'Keep your own code real and fake only the network', ok: true },
        { text: 'Raise the required test coverage to 90%', no: 'You would get more tests of the same kind.' },
        { text: 'Compare the whole page with a saved copy', no: 'It shows that something changed, not that the cart works.' },
      ],
      hint: 'How much of the real cart did run in this test?',
      why: 'Every fake is a guess about how the real thing behaves. Fake the edge that you do not control, and let the rest run.',
      like: 'A dress rehearsal with dolls instead of actors. It went perfectly.',
      spoils: ['mock'], source: src.vitestRequests,
    },
    {
      id: 're-te-level', topic: 'react', kind: 'scenario', level: 2, know: 'known',
      prompt: 'A function works out discounts from 12 rules. How do you spread the tests?',
      options: [
        { text: 'All rules as end-to-end tests in a real browser', no: 'Slow, and a failure does not tell you which rule is wrong.' },
        { text: 'All rules as unit tests, and one test of the checkout page', ok: true },
        { text: 'One test of the checkout page with the most common discount', no: 'Eleven rules have no test.' },
        { text: 'None, since TypeScript checks the function', no: 'It knows that the result is a number, not that it is the right one.' },
      ],
      hint: 'Where is a test of one rule cheapest, and what does it not show?',
      why: 'The rules are plain input and output, so test them where it takes milliseconds. One test higher up shows that the page really uses the function.',
      like: 'You check each spice in the kitchen, and then taste the finished soup once.',
      spoils: ['unittest', 'e2e'], source: src.testPyramid,
    },
    {
      id: 're-te-absent', topic: 'react', kind: 'blank', level: 2, know: 'known',
      prompt: 'Check that the error message is gone.',
      code: 'expect(\n  screen.____("alert")\n).not.toBeInTheDocument();',
      tiles: ['getByRole', 'findByRole', 'queryByRole', 'getAllByRole'], answer: 'queryByRole',
      hint: 'Which one does not complain when there is nothing?',
      why: 'queryByRole returns null when it finds nothing. The two getBy queries throw an error, so your check would never run. findByRole returns a promise and waits for something to appear.',
      like: 'You ask “is anyone still here?” and are happy when nobody answers.',
      spoils: ['getby', 'findby', 'queryby'], source: src.tlQueries,
    },
  ],
  facts: [
    { id: 'f-re-resemble', topic: 'react', title: 'One rule for all tests', text: 'The more your tests resemble the way your software is used, the more confidence they can give you. This is the main idea of Testing Library.', like: 'You learn more from one drive in the rain than from ten rounds on a dry car park.', source: src.tlPrinciples },
    { id: 'f-re-events', topic: 'react', title: 'A click is more than a click', text: 'A real click moves the pointer, presses, sets the focus and lets go. fireEvent sends one of these events, user-event the whole series.', like: 'Playing one key on the piano, and playing the song.', source: src.userEvent },
  ],
}
