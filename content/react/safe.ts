import { CHECKED, src } from '../sources'
import type { Unit } from '../types'

export const safe: Unit = {
  lesson: {
    id: 're-safe', topic: 'react', title: 'Keep strangers’ code out', minutes: 6, checked: CHECKED, asksFirst: true,
    sources: [src.xssAttack, src.csrf, src.cookies, src.csp, src.domCommon],
    check: ['re-sa-html', 're-sa-cookie', 're-sa-csrf', 're-sa-csp'],
    cards: [
      { kind: 'cover', title: 'Two attacks, two directions', text: 'With XSS, a stranger’s code runs in your page. With CSRF, a stranger’s page sends requests to your server. React helps with one of them. Four questions.', like: 'Someone sneaks into your house, or someone orders pizza to your address. You need two different answers.' },
      {
        kind: 'compare', for: 're-sa-html', title: 'What React does, and where it stops',
        sides: [
          { name: 'Safe', text: 'Text in curly braces is escaped. A tag shows up as text and does nothing.', example: '<p>{comment}</p>' },
          { name: 'Not safe', text: 'Here you ask for real HTML, and you get it.', example: 'dangerouslySetInnerHTML, el.innerHTML' },
        ],
        text: 'If users may write bold text or links, clean their HTML with a library such as DOMPurify first. Do not write the filter yourself: <img src=x onerror=…> needs no script tag.',
        like: 'A bank teller reads your note aloud. The other one does whatever the note says.',
      },
      {
        kind: 'text', for: 're-sa-cookie', title: 'HttpOnly helps, a little',
        text: [
          'HttpOnly hides a cookie from JavaScript. So an attacker cannot copy it and use it elsewhere.',
          'But their code runs in your page. It can call your API, and the browser sends the cookie along by itself.',
          'Keeping the login in localStorage is worse, since any script can read it. Still, the real protection is that no foreign code runs at all.',
        ],
        like: 'Burglars cannot carry the safe away. But while they are in the house, they can use your phone.',
      },
      { kind: 'anim', for: 're-sa-csrf', anim: 'csrf', title: 'A request that you never made', text: 'The browser adds your cookies to requests for your site, even if another page starts them. SameSite=Lax leaves them out when another site sends a POST. For the main defence, check a secret CSRF token or the Sec-Fetch-Site header on the server. And never change data with a GET.', like: 'A signed blank cheque in your jacket. Whoever holds the jacket can fill in the sum.' },
      {
        kind: 'code', for: 're-sa-csp', title: 'A second wall',
        lines: [[1, 'const nonce = randomBytes(16)'], [1, '  .toString("base64");'], [2, ''], [2, 'res.setHeader('], [2, '  "Content-Security-Policy",'], [2, '  `script-src \'nonce-${nonce}\'`);'], [3, ''], [3, 'res.send(`<script nonce="${nonce}"'], [3, '  src="/app.js"></script>`);']],
        steps: ['For each response, the server makes up a new random value, the nonce.', 'The header tells the browser: run only scripts that carry this value.', 'Your own script tags carry it. An injected one does not, because nobody can guess it in advance.'],
        like: 'A password of the day at the door. Yesterday’s password is worthless.',
      },
      { kind: 'recap', title: 'What to keep', points: ['React escapes text. dangerouslySetInnerHTML switches that off.', 'Check links that users enter. Allow only https: addresses. React 19 blocks javascript: links, but older versions run them.', 'HttpOnly protects the cookie, not the user.', 'Lax cookies plus a CSRF token stop foreign requests.', 'A CSP is the second wall, and clean data is the first.'] },
    ],
  },
  questions: [
    {
      id: 're-sa-html', topic: 'react', kind: 'multi', level: 2, know: 'new',
      prompt: 'comment was written by a stranger. Where can it run code in your page? Select all.',
      options: [
        { text: '<p>{comment}</p>', no: 'React escapes it, so tags are shown as text.' },
        { text: '<p dangerouslySetInnerHTML={{ __html: comment }} />', ok: true },
        { text: 'ref.current.innerHTML = comment', ok: true },
        { text: '<input defaultValue={comment} />', no: 'It is only the text in the field.' },
      ],
      hint: 'Where is the text read as HTML?',
      why: 'Curly braces always give text. Both others hand the string to the browser as HTML, and one onerror in it is enough.',
      like: 'A letter that you read, and a letter that you obey.',
      spoils: ['xss', 'innerhtml', 'escape'], source: src.domCommon,
    },
    {
      id: 're-sa-cookie', topic: 'react', kind: 'single', level: 4, know: 'new',
      prompt: 'Your login cookie is HttpOnly. By mistake, an attacker’s script runs in your page. What can it still do?',
      options: [
        { text: 'Read the cookie and send it away', no: 'HttpOnly prevents exactly this.' },
        { text: 'Nothing that matters', no: 'It runs with all the rights of your own code.' },
        { text: 'Send requests to your API as the user', ok: true },
        { text: 'Read the cookies of other websites', no: 'The browser keeps the sites apart.' },
      ],
      hint: 'Who adds the cookie to a request?',
      why: 'The browser sends the cookie with every request to your site, also with those of the attacker’s script. It does not have to read it.',
      like: 'A stranger in your car. They cannot copy the key, but the motor is running.',
      spoils: ['httponly', 'xss'], source: src.cookies,
    },
    {
      id: 're-sa-csrf', topic: 'react', kind: 'scenario', level: 3, know: 'new',
      prompt: 'Another website sends a hidden form by POST to your /transfer page, while your user is logged in. Which cookie setting keeps the login cookie out of this request?',
      options: [
        { text: 'HttpOnly', no: 'It hides the cookie from scripts, but the browser still sends it.' },
        { text: 'Secure', no: 'It only demands HTTPS.' },
        { text: 'SameSite=Lax', ok: true },
        { text: 'SameSite=None', no: 'That allows cookies in requests from everywhere.' },
      ],
      hint: 'Which setting asks where the request comes from?',
      why: 'With Lax, the browser sends the cookie from another site only when the user follows a link or opens the page by GET. It is an extra layer, so also check a CSRF token on the server.',
      like: 'A doorman who asks “who sent you?”. The others only look at your shoes.',
      spoils: ['samesite', 'csrf', 'httponly'], source: src.csrf,
    },
    {
      id: 're-sa-csp', topic: 'react', kind: 'blank', level: 3, know: 'new',
      prompt: 'The server puts a fresh random value in this header and in its own script tags. Which word is missing?',
      code: 'Content-Security-Policy:\n  script-src \'____-8IBTHwOdqNKAWeKl7plt8g\'',
      tiles: ['nonce', 'sha256', 'unsafe', 'strict'], answer: 'nonce',
      hint: 'It is used once and then never again.',
      why: 'The browser runs only scripts with the same value. A hash such as sha256 also works, but it is made from the script’s content and is not random.',
      like: 'A ticket with today’s stamp. The one from yesterday does not get you in.',
      spoils: ['nonce', 'csp'], source: src.csp,
    },
    {
      id: 're-sa-rich', topic: 'react', kind: 'scenario', level: 3, know: 'new',
      prompt: 'Users write comments in an editor that produces HTML with bold text and links. How do you show them?',
      options: [
        { text: 'Remove every <script> tag with a regular expression', no: '<img onerror=…> runs code without a script tag.' },
        { text: 'Clean the HTML with a tested library, then insert it', ok: true },
        { text: 'Insert it as it is, since the CSP blocks bad scripts', no: 'The CSP is the second wall. One gap in it, and nothing is left.' },
        { text: 'Show it in curly braces, so that React escapes it', no: 'That is safe, but readers see the tags and no bold text.' },
      ],
      hint: 'You want to keep some tags and lose the dangerous ones.',
      why: 'A sanitizer such as DOMPurify reads the HTML like a browser does and keeps only what is allowed. Filters written by hand always miss a case.',
      like: 'Tap water. You do not filter it with a coffee filter, and you do not stop drinking either.',
      spoils: ['sanitize', 'xss', 'csp', 'escape'], source: src.xssAttack,
    },
  ],
  facts: [
    { id: 'f-re-name', topic: 'react', title: 'A name that warns you', text: 'dangerouslySetInnerHTML is long and ugly on purpose. Search your project for it, and you have a list of places to check.', like: 'The red cover over an emergency button.', source: src.domCommon },
    { id: 'f-re-site', topic: 'react', title: 'Same site is bigger than you think', text: 'For SameSite, blog.example.com and shop.example.com are one site. A hole in the blog can reach the shop.', like: 'Two flats behind one front door. It is enough if one neighbour leaves it open.', source: src.csrf },
  ],
}
