import { CHECKED, src } from '../sources'
import type { Unit } from '../types'

export const tenants: Unit = {
  lesson: {
    id: 'aws-tenants', topic: 'aws', title: 'Many customers, one system', minutes: 6, checked: CHECKED,
    sources: [src.tenantMatrix, src.tenantPool, src.rls, src.pgRls, src.owaspTenants],
    check: ['aws-te-choose', 'aws-te-owner', 'aws-te-id', 'aws-te-noisy'],
    cards: [
      { kind: 'cover', title: 'The worst bug in business software', text: 'Company A opens a list and sees the invoices of company B. When many customers share a system, each is called a tenant, and keeping them apart is your first duty.', like: 'A block of flats. People share the stairs and the heating, but never the front door key.' },
      {
        kind: 'compare', title: 'How much do they share?',
        sides: [
          { name: 'Silo', text: 'Each tenant has its own database.', example: 'Best separation, highest cost, and 200 databases to update.' },
          { name: 'Bridge', text: 'One server, but each has its own schema, a folder of tables.', example: 'A middle way, in cost and in separation.' },
          { name: 'Pool', text: 'All share the same tables, with a tenant ID in each row.', example: 'Cheapest, and a new customer is just a new row.' },
        ],
        text: 'You can mix them. Many products put small customers in a pool and give a bank its own silo.',
        like: 'A house, a flat, or a bed in a shared room.',
      },
      {
        kind: 'code', title: 'Let the database check',
        lines: [
          [1, 'ALTER TABLE invoice'],
          [1, '  ENABLE ROW LEVEL SECURITY;'],
          [2, 'CREATE POLICY own_rows ON invoice'],
          [2, '  USING (tenant_id ='],
          [2, "    current_setting('app.tenant')::uuid);"],
          [3, 'ALTER TABLE invoice'],
          [3, '  FORCE ROW LEVEL SECURITY;'],
          [4, 'BEGIN;'],
          [4, 'SELECT'],
          [4, "  set_config('app.tenant', $1, true);"],
          [4, 'SELECT * FROM invoice;'],
          [4, 'COMMIT;'],
        ],
        steps: [
          'In a pool, one forgotten WHERE shows everything. Row-level security in PostgreSQL adds the check by itself.',
          'The policy says which rows exist for you: only those of the tenant that is set right now. It applies to reading and to writing.',
          'The owner of a table normally skips the policies. FORCE makes them count for the owner too.',
          'Each request sets its tenant for one transaction. The value true means that it ends with the transaction.',
        ],
      },
      {
        kind: 'text', title: 'Three ways to get it wrong',
        text: [
          'Your app connects as the owner or as an administrator. Then the policies may not apply at all, and all tests still pass.',
          'The tenant stays set on a shared connection, and the next request inherits it.',
          'The tenant ID comes from the URL or the request. Anyone can change it there. Take it from the checked sign-in.',
        ],
        like: 'A hotel that asks “which room is yours?” and hands over whatever key you name.',
      },
      {
        kind: 'text', title: 'The noisy neighbour',
        text: [
          'One tenant starts a huge import, and everyone else gets slow. In a pool you can reduce this, but never remove it fully.',
          'Limit requests for each tenant, give big jobs their own queue, and send reports to a copy of the database.',
          'Write the tenant ID on logs and metrics too. Without it you see that it is slow, but not because of whom.',
        ],
        like: 'One neighbour fills the pool with a garden hose, and nobody else has water pressure.',
      },
      { kind: 'recap', title: 'What to keep', points: ['Silo, bridge or pool: separation against cost.', 'In a pool, let the database enforce the tenant.', 'The tenant comes from the sign-in, never from the request.', 'Test as a normal user, with two tenants.'] },
    ],
  },
  questions: [
    {
      id: 'aws-te-choose', topic: 'aws', after: 'aws-tenants', kind: 'scenario', level: 3, know: 'deeper',
      prompt: 'You have 3,000 small customers on a cheap plan. Now a hospital wants to join, and its rules demand a database that it shares with nobody. What do you do?',
      options: [
        { text: 'Keep the pool, and give the hospital its own database', ok: true },
        { text: 'Give all 3,001 customers their own database', no: 'The cheap plan would no longer pay for itself.' },
        { text: 'Put the hospital in the pool, with stricter policies', no: 'It would still share the database, and the rules forbid that.' },
        { text: 'Refuse the hospital', no: 'You can serve both without changing the product for the others.' },
      ],
      hint: 'Must everyone get the same answer?',
      why: 'Mixing is normal. The pool keeps small customers cheap, and a silo gives full separation to those who need it and pay for it.',
      like: 'An airline has rows of seats and a few cabins, in the same plane.',
      spoils: ['silo', 'pool'], source: src.tenantMatrix,
    },
    {
      id: 'aws-te-owner', topic: 'aws', after: 'aws-tenants', kind: 'single', level: 5, know: 'deeper', sure: true,
      prompt: 'You turned on row-level security and wrote a row policy. Your app, which created the tables, still sees the rows of all tenants. Why?',
      options: [
        { text: 'The owner of a table skips its policies', ok: true },
        { text: 'Policies work only on empty tables', no: 'They apply to existing rows too.' },
        { text: 'Policies apply to writing, but not to reading', no: 'They cover both.' },
        { text: 'The policy needs an index on the tenant ID', no: 'An index makes it faster, not stricter.' },
      ],
      hint: 'Who created the tables, and who is asking?',
      why: 'Use FORCE ROW LEVEL SECURITY, and better still, let the app connect as a separate user that owns nothing.',
      like: 'The caretaker’s master key. It opens every flat, however good the locks are.',
      spoils: ['rls'], source: src.pgRls,
    },
    {
      id: 'aws-te-id', topic: 'aws', after: 'aws-tenants', kind: 'bug', level: 3, know: 'known',
      prompt: 'A customer changes one value in the browser and sees another company’s invoices. Tap the line to change.',
      code: 'app.post("/invoices", async (req, res) => {\n  const user = await checkLogin(req);\n  if (!user) return res.sendStatus(401);\n  const tenant = req.body.tenantId;\n  res.json(await listInvoices(tenant));\n});',
      lines: [3],
      hint: 'Which value can the browser change?',
      why: 'The sign-in is checked, but the tenant is taken from the request. Use user.tenantId, which comes from the checked sign-in.',
      like: 'A bank that checks your passport and then asks you which account is yours.',
      source: src.owaspTenants,
    },
    {
      id: 'aws-te-noisy', topic: 'aws', after: 'aws-tenants', kind: 'multi', level: 3, know: 'deeper',
      prompt: 'One tenant’s imports slow down everyone in the pool. What helps? Select all.',
      options: [
        { text: 'A limit on requests for each tenant', ok: true },
        { text: 'A separate queue for large imports', ok: true },
        { text: 'The tenant ID on every metric', ok: true },
        { text: 'A stricter row-level policy', no: 'It decides who sees what, not who uses how much.' },
        { text: 'Separate tables for each tenant', no: 'The rows are apart then, but all tenants still share the same server.' },
      ],
      hint: 'Limit it, move it, or make it visible.',
      why: 'The limit and the queue hold the load back, and the metric shows you who causes it. Separation of data does not separate the load.',
      like: 'Good curtains stop the neighbours from looking in. They do not stop the drum kit.',
      spoils: ['noisy'], source: src.tenantPool,
    },
    {
      id: 'aws-te-pool', topic: 'aws', after: 'aws-tenants', kind: 'single', level: 2, know: 'deeper',
      prompt: 'What is the main price you pay for a pool, compared with a database for each tenant?',
      options: [
        { text: 'Weaker separation, so mistakes reach further', ok: true },
        { text: 'A higher bill for each customer', no: 'It is the cheapest of the three.' },
        { text: 'More work to add a new customer', no: 'A new customer is only a new row.' },
        { text: 'More places to change when a table changes', no: 'There is one set of tables, so you change it once.' },
      ],
      hint: 'What happens after one forgotten check?',
      why: 'Shared tables are cheap and quick to change. In return, one mistake can show data of all tenants, so you need checks in the database.',
      like: 'An open-plan office. Cheap and practical, but everyone hears your phone call.',
      spoils: ['pool', 'silo', 'tenant'], source: src.tenantMatrix,
    },
  ],
  facts: [
    { id: 'f-aws-pin', topic: 'aws', title: 'The proxy that stops sharing', text: 'RDS Proxy lends a connection for one transaction. After set_config, it keeps that connection for you alone. This is called pinning. SET LOCAL inside a transaction does not do this. But it takes no $1, so check first that the tenant ID is a real UUID.', like: 'A shared taxi. Leave your suitcase in it, and the driver cannot take anyone else.', source: src.pinning },
    { id: 'f-aws-deny', topic: 'aws', title: 'No policy, no rows', text: 'Turn on row-level security without a row policy, and PostgreSQL shows ordinary users nothing at all. An empty page is a much better bug than a leak.', like: 'A new door that is locked until somebody makes a key.', source: src.pgRls },
    { id: 'f-aws-two', topic: 'aws', title: 'Test with two', text: 'Many leaks survive because tests have only one tenant. Create two, sign in as one, and make sure that nothing of the other appears.', like: 'You cannot test a wall while standing alone in the house.', source: src.owaspTenants },
  ],
}
