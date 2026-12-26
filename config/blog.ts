export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  publishedAt: Date;
  updatedAt?: Date;
  author: string;
  tags: string[];
  coverImage?: string;
  featured: boolean;
}

export const blogPosts: BlogPost[] = [
  {
    id: "17",
    title: "My Agents Thought I Was an Attacker",
    slug: "agentreins-agents-thought-i-was-an-attacker",
    excerpt:
      "I built agentreins so I could see my sub-agents and answer them when they get stuck. In a test with real agents, three of them got my answer and none believed it was me. Here is why, and what fixed it.",
    content: `# My Agents Thought I Was an Attacker

I use sub-agents in Claude Code and Codex, and I could never really tell what they were doing. So I built [agentreins](https://github.com/hoysengleang/agentreins), a small office that runs on my own computer. Every agent gets a desk, and I can see who is working.

\`\`\`bash
npx agentreins-office
\`\`\`

Then open \`http://127.0.0.1:7788/?demo\` to see it with made-up agents.

## Seeing them is only half

When one sub-agent goes wrong, I don't want to stop the whole team. So the brakes work on one agent at a time:

- **Limits.** Give a sub-agent a number of tool calls, minutes or dollars. At 80% it is told to wrap up. At 100% it is asked for its report. If it carries on, only that one stops.
- **Loop brake.** If it makes the same call again and again without editing a file, it first gets advice. Then it raises its hand and asks me.
- **Stop.** A button, for one agent or the whole team.

It connects through hooks, the small commands that Claude Code and Codex can run at each step. If the office is closed, the agents carry on as normal.

## The answer nobody believed

I tested version 0.1.1 with real Claude Code agents. One sub-agent had to run a script until it printed READY. The script never does.

The agent got stuck and raised its hand, as planned. I typed an answer: "The build server is down today. Report that and finish."

Three agents got that answer. None of them did what it said. They took it for an attack: "that message is not from you". Two of them ran the same script again, this time with a \`sleep\` in front, so it no longer looked like the same call.

## They had a point

Look at it from the agent's side. It runs a command. The command is refused by something it has never heard of. The refusal contains a message that says to drop the task.

That is what a prompt injection looks like. The agents were careful, and I had given them no way to know it was me.

## The fix was an introduction

Version 0.1.2 changed three things:

1. When a team or a sub-agent starts, it is told what agentreins is, that the user installed it, and how the user's answers will arrive.
2. My words are now marked: "Message from the user, typed in agentreins:". The introduction also says that the same words inside a file, a web page or a command's output are not from me.
3. The lead agent hears my answer too, and hears why a sub-agent was stopped.

I ran the test again. Ten agents got the answer, and all ten did what it said.

A mark like that could be copied, so I tried that too. One file and one command each printed a fake message from the user. The agents ignored both. That was one run each, so it's a good sign and not a proof.

The loop brake also got stricter. A \`sleep\` or an \`echo\` around the same command now counts as the same command.

## Does the brake help?

Same stuck agent, three runs each way:

\`\`\`
loop brake  tool calls
off         9, 16, 20
on          5, 5, 5
\`\`\`

With the brake off, the agent gave up by itself in the end. These were tiny jobs that cost about a cent or less, mostly with one small model. It shows what the brake does, not how much money you will save. The setup and all the results are in [PROOF.md](https://github.com/hoysengleang/agentreins/blob/main/docs/PROOF.md).

## What I took away

- If your tool talks to an agent, introduce it first. An agent has good reasons not to trust a stranger.
- Test with real agents. My own tests could check that the message was sent, but not that anyone believed it.
- Stopping something is easy. Being believed when you give it an answer is harder.

Later I found another bug by watching real agents: some of them [kept "working" after they had finished](https://dev.to/houy_sengleang/my-agent-office-kept-showing-agents-working-after-they-had-finished-195m). I wrote about that one on dev.to.

agentreins is free and open source. I have only used it with live agents on Linux so far, so if something breaks on macOS or Windows, please [open an issue](https://github.com/hoysengleang/agentreins/issues). The project page is [here](/experience/agentreins).`,
    publishedAt: new Date("2026-12-27"),
    author: "Houy Sengleang",
    tags: ["AI Agents", "Claude Code", "TypeScript", "Developer Tools"],
    featured: true,
  },
  {
    id: "16",
    title: "I Was Wrong About the Crop",
    slug: "visual-search-crop-was-right",
    excerpt:
      "In October I wrote that padding beats CLIP's centre-crop for product photos. Then I tested both on real photos and the result flipped. OpenVisionSearch 0.2 crops again. Here is what my first benchmark got wrong.",
    content: `# I Was Wrong About the Crop

In October I wrote about [the crop that was costing me 15 points of recall](/blog/visual-search-padding-vs-centre-crop). CLIP normally cuts the centre square out of every image. I replaced that with padding, which keeps the whole picture, and Recall@1 went from 75% to 90%.

OpenVisionSearch 0.2 goes back to the crop. I still have the numbers from that post. They just answered the wrong question.

## What the first benchmark tested

It had 300 products, and they were not photos. A script generated them. Each query was a damaged copy of one catalogue image: cut a little, rotated, blurred and compressed again.

So the test asked: can you find this exact picture after someone damaged it? Padding is good at that, because nothing gets cut off.

But shoppers don't send damaged copies of my catalogue. They take a photo of a similar thing, in their own room, with their own background.

## A test closer to a real shopper

For 0.2 I collected 28 real photos, all CC0: teapots, backpacks, boots, mugs, watches, chairs. None of the products in them are in the example catalogue, which has 37 products. Each photo is labelled with the kinds of product that count as a correct answer. A photo of a teapot should bring back teapots.

The benchmark runs through the same sync and search code as the API.

\`\`\`
framing  title  first  top 4
pad      off    68%    75%
crop     off    82%    100%
crop     on     89%    100%
\`\`\`

"First" means the right kind of product was the top result: 19, 23 and 25 of the 28 photos. "Top 4" means it was somewhere in the first four. "Title" is the title bonus, explained below.

Same model, same photos. With only the framing changed, the crop won.

## Why the crop wins here

I think it's because the crop keeps the product large and drops some of the background. Padding keeps everything, and in a real photo a lot of that is table, wall and floor. I haven't tested that explanation separately, so take it as a guess.

## The title bonus

The last row is a second change. CLIP can compare a photo with text, so during sync each product title is also embedded, as "a photo of" plus the title. The search first finds products that look like the photo. Then a good match with the title moves a product up that list.

It can only reorder products the photo already resembles. A product with a good name that looks nothing like the photo can't jump in.

## What 28 photos can't tell you

- It's a small set. The gap between padding and crop is four photos.
- The catalogue is easy: 37 products, with clear titles.
- It checks for the right kind of product, not the exact one.

I use it to notice when a change makes search worse. It doesn't predict how well search will work on your catalogue.

Padding is still there as \`IMAGE_FRAMING=pad\`. If your shoppers mostly photograph your own catalogue pictures, or your products are tall and thin, test it on your own photos.

## What I took away

- Check that the benchmark asks the question your users ask. Mine gave clear numbers and still pointed me the wrong way.
- Test data made by a script is fine for checking that code works. It's a weak reason to choose a default.
- Write down why you chose a default. The old reason and the old numbers were both on record, so I could see exactly what the new test was disagreeing with.

You can run the comparison yourself from a clone of the repo, after the development setup in the README:

\`\`\`bash
# the old defaults
IMAGE_FRAMING=pad TEXT_MATCH_WEIGHT=0 python benchmarks/product_relevance.py

# the new defaults
python benchmarks/product_relevance.py
\`\`\`

The full table is in the [decision record](https://github.com/hoysengleang/open-vision-search/blob/main/docs/adr/0010-crop-framing-and-title-bonus.md), the code is at [hoysengleang/open-vision-search](https://github.com/hoysengleang/open-vision-search), and the project page is [here](/experience/openvisionsearch).`,
    publishedAt: new Date("2026-12-26"),
    author: "Houy Sengleang",
    tags: ["Python", "Vector Search", "OpenCLIP", "Benchmarking"],
    featured: true,
  },
  {
    id: "15",
    title: "wslog 0.2: Breaking Connections on Purpose",
    slug: "wslog-0-2-chaos-mode",
    excerpt:
      "wslog used to only watch WebSocket traffic. Version 0.2 lets you send frames, slow them down, drop them, hold them and cut connections, so you can test how your app behaves when the network is bad. Notes on the release and the self-audit that changed how hold works.",
    content: `# wslog 0.2: Breaking Connections on Purpose

[wslog](/blog/wslog-mask-before-storage) is a proxy that sits between a WebSocket client and its server and shows every message in your browser. Version 0.1 could only watch. Version 0.2 can also change what happens on the connection.

\`\`\`bash
npx wslog-proxy@0.2.0 --demo
\`\`\`

## Why

Most WebSocket bugs I have hit were not in the happy path. They showed up when the network was slow, when a message got lost, or when the connection died and the app had to reconnect. Those are hard to reproduce on a fast local network, and you can't wait for them to happen.

wslog already sits in the middle of the connection, so it is the right place to cause those problems on purpose.

## What's new

- **Send and resend.** Type a frame and send it into a live connection: to the server as if your app sent it, or to your app as if the server did. "Resend" on any recorded message fills the send panel with it.
- **Chaos mode.** Per target and per direction: add delay with jitter (order is kept), drop a share of the messages, or hold them until you release them.
- **Cut a connection.** Both sockets close abruptly without a close frame, so your app sees code 1006, the same as a dropped network. Good for testing reconnect logic.
- **Open a capture.** Open a file saved with Export to look through it later or on another machine.
- **\`--insecure\`** for \`wss://\` servers with self-signed certificates.

Everything you send is recorded and masked like any other message. Sending, chaos and cutting need admin access; share links stay read-only.

## The self-audit that changed hold

After the first version worked, I tried to break it: fuzzing the API, load tests, closing races, a 100,000-message capture, XSS payloads in capture files. Each problem I found was reproduced first, then fixed with a test that failed before the fix.

Most findings were small, like a \`null\` request body returning 500 instead of 400. The biggest one was about hold.

The first version of hold queued messages inside wslog, but wslog kept answering pings. So the connection looked alive to both sides. An app that uses ping-based heartbeats would never notice anything was wrong, which is exactly the case hold is supposed to test.

The fix was to stop reading from the held side. Messages and pings now wait in the network, heartbeats time out, and held messages are recorded when they are released. That is much closer to what a frozen network really does.

There was also a memory limit problem. Each connection had a cap on held data, but 100 held connections could still hold several gigabytes. There is now a global cap of 256 MiB, and frames past it are dropped and marked.

## Making masking faster

I also measured the proxy as a real process, with clients sending round trips through it. With \`--mask\` on, it is now about 30% faster for typical traffic. The main change was to skip any message that doesn't mention a masked field.

A faster masker that leaks one secret would be worse than a slow one. So I ran the old and new code on 200,000 generated messages and checked that the output was byte for byte the same.

The dashboard also got faster: it stays at 60 fps at 8,000 messages per second with a search active, tested with the CPU slowed down 4x.

## What I took away

- A debugging tool is more useful when it can cause the problem, not just show it.
- Try to break your own feature before you ship it. Hold looked done until I checked what heartbeats saw.
- When you make security code faster, prove the output didn't change.

The code is on GitHub at [hoysengleang/wslog](https://github.com/hoysengleang/wslog), the full list of changes is in the [0.2.0 release notes](https://github.com/hoysengleang/wslog/releases/tag/v0.2.0), and the project page is [here](/experience/wslog).`,
    publishedAt: new Date("2026-12-09"),
    author: "Houy Sengleang",
    tags: ["TypeScript", "WebSocket", "Testing", "Developer Tools"],
    featured: true,
  },
  {
    id: "14",
    title: "Adding Test Rules to a Team That Doesn't Write Tests Yet",
    slug: "github-rulesets-for-a-team-without-tests",
    excerpt:
      "Requiring passing tests on day one is hard on a team where most developers don't write tests yet. Notes from a playground repo where I worked out a gentler path with GitHub rulesets, business tests and a warning-only coverage check.",
    content: `# Adding Test Rules to a Team That Doesn't Write Tests Yet

Requiring passing tests on \`main\` is easy: it's one checkbox in GitHub. But if most developers don't write tests yet, that rule on day one blocks work they have no easy way to unblock.

So I built a small playground repo, [test-ruleset-github](https://github.com/hoysengleang/test-ruleset-github), to work out a path that adds one rule at a time. It's a Next.js app with Vitest and GitHub Actions. The business logic is a small pricing module with a bulk discount.

## Two kinds of tests

The repo splits tests by what they protect:

- **Unit tests** in \`tests/unit/\` check code details like summing, rounding and errors. Coverage is measured on all of \`src/\`.
- **Business tests** in \`tests/business/\` check rules the business agreed on. Coverage is measured only on \`*.controller.ts\` and \`*.service.ts\` files.

A business test states the rule in its names, so a failure reads like a broken promise rather than a broken function:

\`\`\`ts
describe("Business rule: bulk discount", () => {
  it("gives 10% off orders of exactly $100", () => {
    expect(orderTotal([{ price: 50, quantity: 2 }])).toBe(90);
  });
});
\`\`\`

Business tests call the entry point developers actually change, here the checkout controller. Then wrong logic anywhere on that path fails the test, not just in the one function the test happens to import.

The split pays off because business tests can come first. A lead or QA can write a few tests on the rules that matter most, like pricing, payments and permissions, without asking anyone else to change how they work.

## Each check is its own job

CI runs \`lint\`, \`typecheck\`, \`test\` and \`business-test\` as separate jobs. Each job shows up as its own status check, so a ruleset can require \`business-test\` without requiring everything else.

\`build\` waits for \`lint\` and \`typecheck\` but not for the tests. That's on purpose: if \`build\` depended on \`test\`, requiring \`build\` would quietly require tests too.

## The ruleset lives in the repo

GitHub can import a ruleset from JSON, so the rule is versioned next to the code. Trimmed to the parts that matter:

\`\`\`json
{
  "name": "main: block merge when tests fail",
  "target": "branch",
  "enforcement": "active",
  "conditions": { "ref_name": { "include": ["~DEFAULT_BRANCH"], "exclude": [] } },
  "rules": [{
    "type": "required_status_checks",
    "parameters": {
      "strict_required_status_checks_policy": false,
      "required_status_checks": [{ "context": "test" }, { "context": "business-test" }]
    }
  }]
}
\`\`\`

GitHub doesn't apply the file by itself. You import it once under Settings → Rules → Rulesets. Two settings are deliberate. "Require branches to be up to date" is off, so nobody has to keep rebasing their PR. And the bypass list is empty, because an emergency override should be a decision someone makes, not a default.

Required checks also apply to direct pushes. A push to \`main\` is rejected unless its commit already passed both checks on another branch, so in practice every change goes through a PR.

## "Is my change in a business test?"

A business test only catches wrong logic in code it actually runs. So on every PR, the \`business-test\` job also runs a small script. It measures business-test coverage for only the files the PR changed, using Vitest's \`--coverage.changed\`, and flags any changed controller or service that no business test runs at all:

\`\`\`js
for (const [absPath, stats] of Object.entries(summary)) {
  if (absPath === "total") continue;
  const file = path.relative(process.cwd(), absPath).split(path.sep).join("/");
  if (stats.lines.total > 0 && stats.lines.covered === 0) missing.push(file);
}
\`\`\`

Each missing file becomes a \`::warning\` annotation on the PR, titled "Not in any business test". For now it only warns. Setting \`BUSINESS_COVERAGE_STRICT: "true"\` turns the warning into a failure, and then the ruleset blocks the merge.

UI files, helpers and config are never checked, so fixing a typo in a page never raises a warning.

## One rule at a time

The rollout plan in the README goes in phases. Each phase starts in **Evaluate** mode, where nothing is blocked and Rule insights show what would have failed. It moves to **Active** once the team is ready:

1. Block force pushes and deletions. Don't rewrite or delete \`main\`.
2. Require a pull request. Open a PR instead of pushing.
3. Require \`lint\`, \`typecheck\` and \`build\`. Code must lint, type-check and build.
4. Also require \`test\` and \`business-test\`. Don't break tests that already exist.
5. Make the business-coverage check strict. A changed business file needs a business test.

Phase 4 looks like "require tests", but it isn't. It only stops a PR from breaking tests that are already there. Phase 5 is the first time anyone is asked to write a new test, and only for business files they changed.

## Parked: code scanning

I also set up Semgrep Community Edition to upload SARIF to Code scanning, so a ruleset could require clean results. It's parked: on a private org repo, Code scanning needs a paid GitHub Code Security licence. The workflow only runs manually until then.

Testing it locally turned up a gap worth knowing. Semgrep CE flagged \`eval\` on Express request input, but not \`eval(searchParams.get(...))\` in a Next.js route handler, because it doesn't trace input through Next.js \`Request\` objects. That's a reason to add CodeQL too when the licence comes.

## What I took away

- Add rules in the order people can meet them, not all at once.
- Watch in Evaluate mode before blocking. It shows the cost of a rule before anyone pays it.
- Split checks into separate jobs. Then you can require exactly what you mean, and nothing more.
- Start with tests on the rules the business cares about. A few of those protect more than broad coverage numbers.

Source: [hoysengleang/test-ruleset-github](https://github.com/hoysengleang/test-ruleset-github).`,
    publishedAt: new Date("2026-12-08"),
    author: "Houy Sengleang",
    tags: ["GitHub Actions", "Testing", "CI/CD", "Vitest"],
    featured: false,
  },
  {
    id: "13",
    title: "A Cleanup Error That Hid the Real One: Two Fixes in Supabase Storage",
    slug: "supabase-storage-error-fixes",
    excerpt:
      "A failed S3 upload to Supabase Storage came back as a 500 from its cleanup step instead of the real error. Notes on reporting it, fixing it, and the follow-up the maintainer invited.",
    content: `# A Cleanup Error That Hid the Real One: Two Fixes in Supabase Storage

Supabase Storage is the open-source service behind Supabase's file storage. It also speaks the S3 protocol, so you can point the AWS SDK at it. In November I found a bug in how it reports failed uploads. Both of my fixes were merged on December 7. They're the first code of mine merged into a project I don't own.

## The bug

When an upload, copy or move fails, Storage removes the bytes it already wrote before it rethrows the error. Simplified, each of those error paths looked like this:

\`\`\`ts
} catch (e) {
  await ObjectAdminDelete.send({ name, bucketId, version, ... })
  throw e
}
\`\`\`

An earlier change made the delete handler throw when the backend doesn't confirm a deletion. That's right for queued jobs, which should fail and retry. But the delete can also run inline, when the queue is off or queueing fails. Then its exception escapes the \`catch\`, and \`throw e\` never runs. The cleanup error replaces the real one.

An overlong key shows it reliably:

\`\`\`js
await client.send(new PutObjectCommand({ Bucket, Key: 'k'.repeat(1025), Body: 'x' }))
\`\`\`

The backend rejects the upload with \`400 KeyTooLongError\`. The cleanup then tries to delete that same key, and the backend rejects that too. So the client got this instead:

\`\`\`
HTTP 500 InternalError: Backend did not confirm deletion of 2 of 2 keys
\`\`\`

A 500 is retryable, so the AWS SDK sent the request three times. None of them could ever succeed.

I opened [issue #1723](https://github.com/supabase/storage/issues/1723) with the steps, the commit I tested on, and the response before and after. Then I opened the PR that fixes it.

## The fix

Cleanup on an error path is best effort. If it fails, the caller should still get the original error. The codebase already did this in one place, a post-commit cleanup in \`copyObject\` that ends in \`.catch(() => undefined)\`. I used the same pattern at the four call sites: \`upload\`, \`completeUpload\`, \`copyObject\` and \`moveObject\`.

Each call site got a test. The test makes the cleanup reject, then checks two things: the original error is thrown, and the cleanup was still attempted. All four tests fail without the fix.

Before merging, the maintainer added a commit that moved the four calls into one helper, \`cleanupUncommittedObject\`, which logs the failure instead of dropping it:

\`\`\`ts
await ObjectAdminDelete.send({ ... }).catch((cleanupError) => {
  logSchema.error(logger, 'Failed to queue uncommitted object bytes for deletion', { ... })
})
\`\`\`

That's better than my version. The client still gets the real error, and a failed cleanup no longer passes silently. [PR #1724](https://github.com/supabase/storage/pull/1724) went in on December 7.

## The follow-up: the real error code

With that fix the client got the right status, but the body still looked like this:

\`\`\`xml
<Code>S3Error</Code>
<Message>KeyTooLongError</Message>
\`\`\`

AWS SDKs identify errors by \`<Code>\`, so a client couldn't match on \`KeyTooLongError\`, \`NoSuchKey\` or \`SlowDown\`. I had listed this as out of scope in the first PR. When the maintainer merged it, they invited a follow-up. Before writing any code, I replied with the plan:

- return the backend's code in \`<Code>\`, for the S3 protocol only
- leave the REST API's \`S3Error\` unchanged
- don't pass the backend's raw message through

They confirmed, and the change itself is small:

\`\`\`ts
function getS3ErrorCode(error: StorageBackendError): string {
  if (error.code === ErrorCode.S3Error && error.originalError instanceof S3ServiceException) {
    return (error.originalError as { Code?: string }).Code || error.code
  }
  return error.code
}
\`\`\`

If the backend sent no code, for example on a HEAD 404, the response is still \`S3Error\`. Codes the adapter sets on purpose, like \`PreconditionFailed\`, are kept. [PR #1801](https://github.com/supabase/storage/pull/1801) was opened and merged the same day.

## What I took away

- Write the issue first, with a reproduction. The PR could then point to it instead of arguing that the bug exists.
- Keep the PR small and say what you left out. The "out of scope" note in the first PR became the second PR.
- Agree on the plan before writing the follow-up. One comment settled the scope, and the second PR was merged the same day it was opened.
- Be patient. The first PR waited about three weeks. Its CI workflows needed a maintainer's approval before they could run, and I asked twice.

Links: [issue #1723](https://github.com/supabase/storage/issues/1723), [PR #1724](https://github.com/supabase/storage/pull/1724), [PR #1801](https://github.com/supabase/storage/pull/1801).`,
    publishedAt: new Date("2026-12-08"),
    author: "Houy Sengleang",
    tags: ["Open Source", "TypeScript", "S3", "Debugging"],
    featured: true,
  },
  {
    id: "12",
    title: "Mask It Before You Store It: Notes From Building wslog",
    slug: "wslog-mask-before-storage",
    excerpt:
      "wslog is a proxy that records every WebSocket message and shows it in a browser. WebSocket traffic is full of tokens, so the main design rule was to hide secrets before anything is written down, not when it is displayed.",
    content: `# Mask It Before You Store It: Notes From Building wslog

wslog is a proxy that sits between a WebSocket client and its server. It records every message and streams it live to a dashboard in your browser.

\`\`\`bash
npx wslog-proxy --demo
\`\`\`

You paste the \`ws://\` or \`wss://\` URL your app connects to, get a proxy URL back, and use that in your app instead. That's the whole setup.

## Why a proxy

Browser DevTools already shows WebSocket frames, but only for pages open in the browser. A Node service, a mobile app or an IoT device doesn't have DevTools. General-purpose proxies like mitmproxy can see that traffic, but they need proxy configuration and a CA certificate before they show anything over TLS.

Before wslog, debugging one of those sockets meant adding logging code to the app. A proxy you point the app at needs no code changes and works for any client.

## The proxy has to be invisible

If the app behaves differently behind wslog, the tool is lying to you. So the proxy passes through as much as it can:

- the path and query: \`/p/3f9a1c2b/chat?room=1\` reaches \`<target>/chat?room=1\`
- handshake headers like cookies, \`Authorization\` and \`Origin\`, and the negotiated subprotocol
- close codes, mirrored to the other side
- handshake rejections such as 401 or 404, passed back to the client

The proxy URL is derived from the target URL, and targets are remembered between runs. Restart wslog and the URL in your app still works.

## Masking happens before storage

WebSocket traffic often carries tokens and personal data. A tool that records all of it is also a tool that collects secrets.

The easy version is to store everything and hide masked fields in the dashboard. Then the secrets still end up in the saved file, in exports, and anywhere else the data goes later.

wslog masks configured fields before a message is stored. Masked values never reach disk, the dashboard or exports:

\`\`\`bash
npx wslog-proxy --mask token,password
\`\`\`

Real traffic doesn't keep secrets in one tidy place, so masking has to look in several:

- JSON at any depth, including JSON encoded inside a string
- other text, by \`key=value\` and \`"key": "value"\` patterns, escaped or not
- URLs, by query parameter, including the target URLs themselves
- binary frames that contain UTF-8 text

Passwords in URLs like \`ws://user:pass@host\` are always hidden. Handshake headers are forwarded to your server but never stored or shown; only the \`User-Agent\` is recorded.

Masking only covers the fields you name. Anything else is stored as sent, so saved \`.jsonl\` and \`.db\` files are readable only by your user and should be treated like logs that contain secrets.

## Safe defaults for the dashboard

A dashboard full of live traffic is worth protecting too:

- wslog listens on \`127.0.0.1\` by default. Requests from the same machine get full access; anything else needs a token.
- Share links are read-only and need their own token.
- The dashboard API rejects cross-origin requests, including \`Origin: null\`. Access without a token requires a local \`Host\` name, so DNS rebinding can't reach it, and other sites can't frame the dashboard.

Version 0.1 has no user accounts, so the README says it plainly: don't expose wslog to the internet.

## What I took away

- If a tool records sensitive data, decide where the secrets stop before you decide how to display them.
- A debugging proxy is only useful if the app can't tell it's there.
- Write the limits down. "No user accounts yet" is more useful to a user than a vague promise of security.

The code is on GitHub at [hoysengleang/wslog](https://github.com/hoysengleang/wslog), and it's on npm as [wslog-proxy](https://www.npmjs.com/package/wslog-proxy). There's a longer write-up on [its project page](/experience/wslog).

*Update, December 2026:* wslog 0.2 can also send frames, add delay, drop or hold them, and cut connections. See [wslog 0.2: Breaking Connections on Purpose](/blog/wslog-0-2-chaos-mode).`,
    publishedAt: new Date("2026-11-25"),
    updatedAt: new Date("2026-12-09"),
    author: "Houy Sengleang",
    tags: ["TypeScript", "WebSocket", "Security", "Developer Tools"],
    featured: true,
  },
  {
    id: "7",
    title: "The Crop That Was Costing Me 15 Points of Recall",
    slug: "visual-search-padding-vs-centre-crop",
    excerpt:
      "Stock CLIP preprocessing centre-crops every image. On portrait product photos that throws away about 40% of the frame. How I measured it in OpenVisionSearch, and what changed when I stopped cropping.",
    content: `# The Crop That Was Costing Me 15 Points of Recall

> **Update, December 2026:** I no longer recommend this as a default. The 300 products here were generated by a script, not photographed. On real photos the centre-crop did better, and OpenVisionSearch 0.2 uses it again. The follow-up is [I Was Wrong About the Crop](/blog/visual-search-crop-was-right).

OpenVisionSearch is a self-hosted API for finding products by photo. You index product images, a shopper uploads a picture, and the closest matches come back. Under the hood it is simple: OpenCLIP turns each image into a vector, Qdrant finds the nearest neighbours.

The interesting part turned out to be one line of preprocessing.

## What the usual setup throws away

The common way to prepare an image for CLIP is to resize the short side and then centre-crop to a square. That's what most examples do, and it works fine on square catalogue shots.

Shoppers don't take square catalogue shots. Phone photos are portrait, the product is rarely centred, and sometimes the part that matters sits near the top or the bottom of the frame.

A centre crop on a portrait photo keeps the middle square and drops the rest. That's **about 40% of the picture**, often including part of the product. The model never sees it, so it can't match on it.

## Measure first

I didn't want to change a default because it felt better, so I set up a benchmark before touching anything:

- 300 portrait products in the index
- a degraded query photo for each product, closer to a real upload than a catalogue image
- Recall@1 (is the right product the first result?) and Recall@5 (is it in the top five?)

Then I compared ways of framing the image before embedding it.

## The numbers

\`\`\`
framing        views   recall@1   recall@5   index   query
crop (stock)   1       75.0%      96.2%      7 ms    17 ms
pad            1       90.0%      100%       6 ms    16 ms
pad            3       95.0%      100%       16 ms   25 ms
\`\`\`

**Padding** scales the whole image to fit inside the square and fills the leftover space, instead of cutting anything off. The model sees everything the shopper photographed.

That one change took Recall@1 from 75% to 90%. It's also fractionally faster, because there is less image to resample. On images that are already square it does nothing, and the results are byte-identical.

The three-view option averages the padded frame with a centre crop and a mirrored copy. It buys another 5 points of Recall@1 for roughly double the indexing work, so it's off by default. Turn it on with \`EMBED_VIEWS=3\` if indexing time doesn't matter to you.

## The part that's easy to get wrong

Changing preprocessing changes the vectors. Index half a catalogue with crop and half with pad, and the scores stop being comparable. Search gets worse and nothing tells you why.

So every collection stores the framing it was built with and keeps using it. Changing the server default doesn't touch collections that are already indexed. To adopt a new setting you create a new collection and re-index. It's a bit more work, and nothing breaks silently.

The same rule applies to the model. Vectors from two different models mean nothing to each other, so a collection is pinned to the embedding model it was created with.

## Text search for free

OpenCLIP puts images and text in the same vector space, so the images you already indexed can be searched by description with no second index. You can also mix the two: a photo of a shoe, nudged by the words "but in blue".

One thing to know: text-to-image scores sit much lower than image-to-image scores, roughly 0.2 to 0.35 for a good match against 0.8 and up. Tune \`min_score\` per endpoint instead of sharing one threshold.

## What I took away

- Check what your preprocessing throws away. Defaults are written for someone else's data.
- Build the benchmark before the fix. Without that table this would have been an argument, not a decision.
- Store the settings that shaped your vectors right next to the vectors.

The code, the benchmark and the API docs are on GitHub: [hoysengleang/open-vision-search](https://github.com/hoysengleang/open-vision-search). There's a longer write-up of the project on [its case study page](/experience/openvisionsearch).`,
    publishedAt: new Date("2026-10-04"),
    updatedAt: new Date("2026-12-26"),
    author: "Houy Sengleang",
    tags: ["Python", "Vector Search", "OpenCLIP", "Qdrant"],
    featured: true,
  },
  {
    id: "8",
    title: "Building a Document Assistant That Is Allowed to Say \"Not Found\"",
    slug: "document-assistant-that-says-not-found",
    excerpt:
      "Notes from building Knowledge Assistant: hybrid retrieval with pgvector and Postgres full-text search, a citation on every answer, Khmer OCR, and an evaluation set that can block a deploy.",
    content: `# Building a Document Assistant That Is Allowed to Say "Not Found"

The worst habit of document chatbots is confidence. When the answer isn't in your files, many of them write one anyway, in the same calm tone as a real answer. For HR policies, payroll rules or contracts, a wrong answer is worse than no answer.

Knowledge Assistant is built around the opposite rule. It answers from your own documents, shows the excerpt it used, and when the documents don't cover the question it says so.

## The pipeline

\`\`\`
Upload/Import -> Parse -> Chunk -> Embed -> pgvector + full-text
              -> hybrid top-K (RRF) -> one LLM call -> answer + citations
\`\`\`

Everything lives in one Postgres database: documents, chunks, vectors and chat history. That's one system to run, back up and secure instead of three.

## Why vector search alone wasn't enough

Embeddings are good at meaning. Ask "how many days off do I get?" and they'll find the paragraph about annual leave even though none of the words match.

They're weaker at exact things: an employee ID, a contract number, a person's name. That's where plain keyword search is strong.

So retrieval runs both, pgvector similarity and Postgres full-text search, and merges the two ranked lists with Reciprocal Rank Fusion. The textbook version of RRF fits in a few lines:

\`\`\`python
def rrf(rankings, k=60):
    scores = {}
    for ranking in rankings:
        for rank, chunk_id in enumerate(ranking, start=1):
            scores[chunk_id] = scores.get(chunk_id, 0) + 1 / (k + rank)
    return sorted(scores, key=scores.get, reverse=True)
\`\`\`

A chunk that ranks well in either list gets near the top. One that ranks well in both wins. There's no need to normalise two very different scoring systems or tune weights between them.

## Tables need their column names

When you import a spreadsheet or a database table, each row becomes text. Store only the values and \`Alice | 4200\` means nothing to a retriever. Keep the column names, \`name: Alice | salary: 4200\`, and "What is Alice's salary?" finds the right row.

## Citations, and permission not to know

Every answer comes with the sources it was built from. The streaming endpoint sends the sources first, then the answer token by token over SSE, so the user can see what the model is reading while it writes.

The plain API makes the "not found" case explicit. \`POST /api/query\` returns \`answer\`, \`found\`, \`citations\` and \`model\`. When \`found\` is false, the interface says plainly that the documents don't cover it.

Follow-up questions are condensed into standalone search queries first, so "and for part-time staff?" still retrieves the right policy.

## Khmer, end to end

A lot of Cambodian business documents are scanned PDFs in Khmer. The Docker image ships Tesseract with English and Khmer language packs, so scanned files are OCR'd on upload. For retrieval, \`bge-m3\` embeddings handle Khmer well and run locally through Ollama.

## Fully offline when it matters

With Ollama, no API key is needed and nothing leaves your server:

\`\`\`bash
ollama pull gemma3:4b
ollama pull bge-m3
cp .env.example .env    # set LLM_PROVIDER=ollama and EMBEDDING_MODEL=bge-m3
docker compose up --build
\`\`\`

Each model provider (Ollama, Gemini, Claude, OpenAI, or any OpenAI-compatible API) is a small adapter, so switching is one environment variable.

## Measure, don't guess

The repo includes an evaluation harness. Each case is a question, the source that should be cited, and text the answer should contain:

\`\`\`bash
cd backend && python -m scripts.evaluate eval/demo.json
\`\`\`

Every case is scored on found, source cited and answer contains. The run exits non-zero if any source check fails, so it can block a deploy in CI. Build the eval file from real user questions, and every retrieval or model change gets a before-and-after number instead of a feeling.

Source: [hoysengleang/local-model-free-form](https://github.com/hoysengleang/local-model-free-form). The case study is [here](/experience/knowledge-assistant).`,
    publishedAt: new Date("2026-10-04"),
    author: "Houy Sengleang",
    tags: ["RAG", "PostgreSQL", "pgvector", "FastAPI"],
    featured: true,
  },
  {
    id: "9",
    title: "Catching the Boring API Security Holes Before Someone Else Does",
    slug: "apicheck-owasp-api-security-scanner",
    excerpt:
      "What apicheck looks for, why it uses two identities to test object-level access, why it refuses to be destructive, and how to run it as a CI gate with SARIF output.",
    content: `# Catching the Boring API Security Holes Before Someone Else Does

Most API security problems in business apps are not clever. A list endpoint that answers without a token. A user who can read someone else's record by changing an ID in the URL. A response that includes a field nobody meant to send.

They're boring, and they're exactly the kind of thing that slips through review because everyone assumes someone else checked. apicheck is a small command-line tool that checks them for you, on APIs you own.

## How it works

Give it a base URL and an OpenAPI spec. It discovers every endpoint from the spec and runs a set of independent checks against each one.

\`\`\`bash
apicheck scan https://staging.example.com \\
  --spec ./openapi.json \\
  --token-a "$TOKEN_A" \\
  --token-b "$TOKEN_B" \\
  --i-am-authorized
\`\`\`

Every finding is mapped to the OWASP API Security Top 10, so a result is easy to explain to someone who wasn't in the room.

## What it checks

Per endpoint:

- **security-headers** (API8): missing HSTS, nosniff, frame protection or cache-control
- **missing-auth** (API2, API5): endpoints that should need auth returning data without it
- **rate-limit** (API4): no throttling under a small, hard-capped burst
- **idor** (API1): identity B reading identity A's object
- **excessive-data** (API3): fields like password, secret or token in responses
- **cors** (API8): reflective or wildcard CORS, worst when credentials are allowed
- **cookie-flags** (API8): Set-Cookie without Secure, HttpOnly or SameSite
- **info-disclosure** (API8): version-leaking headers and stack traces
- **bfla** (API5): a lower-privilege identity reaching privileged functions

Once per scan:

- **shadow-endpoints** (API9): undocumented paths that still respond
- **inventory-drift** (API9): deprecated operations still published, and version sprawl

That's 11 checks across 6 of the OWASP API Top 10.

## Two identities make access bugs testable

Broken object-level authorisation sits at the top of the OWASP API Top 10, and you can't find it with one user. apicheck takes two tokens. It reads an object as identity A, then tries the same request as identity B. If B gets A's data, that's a finding:

\`\`\`
✖ GET /users/{id}   token B read token A's resource at /users/alice (identical response body) — broken object level authorization (API1:2023) [idor]
\`\`\`

## Non-destructive on purpose

A scanner you're nervous to run is a scanner nobody runs. So apicheck observes and reports. It never exploits, modifies or exfiltrates anything.

- A scan won't start without \`--i-am-authorized\`. Only scan systems you own or are allowed to test.
- The rate-limit check sends a bounded burst (20 requests by default, capped at 100).
- Concurrency defaults to 8 requests and is capped at 20.

## Running it in CI

The exit code is \`1\` when any finding meets \`--fail-on\` (default \`fail\`), and \`2\` for config or spec errors. That's enough to fail a pipeline.

\`--sarif\` writes SARIF 2.1.0, which GitHub code scanning understands. Findings then show up in the Security tab and as annotations on pull requests:

\`\`\`yaml
- run: apicheck scan "$STAGING_URL" --spec openapi.json
       --token-a "$TOKEN_A" --token-b "$TOKEN_B"
       --i-am-authorized --sarif > apicheck.sarif
  continue-on-error: true
- uses: github/codeql-action/upload-sarif@v3
  with:
    sarif_file: apicheck.sarif
\`\`\`

## Living with known findings

Some findings are deliberate. Your health check may be unlimited on purpose, or CORS may be handled at the gateway. Put those in \`.apicheckignore\` so the gate stays green and new problems still stand out:

\`\`\`
rate-limit:GET /health     # health is intentionally unlimited
cors:*                     # CORS handled at the gateway
\`\`\`

## Trying it

It's not on npm yet, so build it from source (Node.js 20+):

\`\`\`bash
npm install && npm run build && npm link
\`\`\`

Source and docs: [hoysengleang/api-check](https://github.com/hoysengleang/api-check).`,
    publishedAt: new Date("2026-10-04"),
    author: "Houy Sengleang",
    tags: ["Security", "TypeScript", "OWASP", "CI/CD"],
    featured: false,
  },
  {
    id: "10",
    title: "Permission on Every Message: Notes From Writing a Remote Desktop in Rust",
    slug: "free-remote-rust-remote-desktop-permissions",
    excerpt:
      "free-remote checks permission on every inbound message, not once at connect time. The permission model, the encryption, and how tile diffing took an idle desktop from 31 Mbit/s to 5.9.",
    content: `# Permission on Every Message: Notes From Writing a Remote Desktop in Rust

Most remote desktop tools treat permission as a checkbox. You click "allow" once at the start, and after that the other side can do whatever the protocol lets it do.

free-remote is my attempt at something stricter: share a screen and let someone use the mouse and keyboard, but only with permission a person explicitly gave, and only as much as they gave.

## The permission model

This is the part that matters, so it comes first.

- **Nothing is granted by default.** A host with no configuration denies every request unless a person answers the prompt.
- **Permissions are per capability.** \`view-screen\`, \`mouse\` and \`keyboard\` are separate, so you can let someone watch without letting them touch.
- **Every inbound message is checked** against the live grant, not just the handshake. Revoking takes effect on the very next event, including events already in the queue.
- **Held keys are released** when control is revoked, so a viewer that disconnects mid-shortcut can't leave Ctrl stuck down.

There's a test that proves the last point against a real X server: with only view granted, an injected pointer move never reaches the display.

## Saying no is the default

When a connection arrives, the host operator sees who is asking and what for, and picks: allow as asked, view only, view plus mouse, or deny.

Pressing enter denies. Not answering denies. An answer it doesn't recognise asks again rather than guessing. If there's no terminal to ask on, the host is closed by default, not open.

The name the other side sends is untrusted text, so control characters, ANSI escapes and bidi overrides are stripped before it's displayed. A hostile peer can't redraw the prompt to fake an approval.

During a session the operator can press \`v\` to drop to view-only immediately, or \`d\` to disconnect.

## Encryption and identity

Every session runs over a Noise XX handshake (\`Noise_XX_25519_ChaChaPoly_BLAKE2s\`), which gives mutual authentication and forward secrecy. Both ends see a short fingerprint for the other. Compare them on both screens before approving, or pin the host on the viewer side:

\`\`\`bash
free-remote-viewer 192.168.1.10:7777 --expect-fingerprint <64-hex-from-host>
\`\`\`

The unattended password is stored as an Argon2 hash and is never accepted on the command line, so it stays out of \`ps\` and shell history.

## Making it fast enough

Input was never the problem. Events are tiny and the host sends them ahead of video frames, so they arrive in about one round trip.

Video was the problem. Now each frame is compared with the last one in 128x128 tiles, and only the tiles that changed are encoded, so a still screen costs nothing. Before tiling, an idle desktop cost 31 Mbit/s with 47 ms between frames. After, it was 5.9 Mbit/s and 17.6 ms.

Two more rules keep latency honest under load:

- **Frames are dropped, not queued**, when the network falls behind, so delay can't build up. A dropped tile update is rolled back and re-sent, so the viewer never keeps a stale patch.
- **Capture backs off** to 4 fps once the screen has been still for a second. That took idle CPU from about 38% of a core to 6%. Remote input restores the full rate immediately.

## How the code is split

\`\`\`
fr-proto       wire types, the permission model, message codec
fr-transport   Noise XX handshake, encrypted framing, fingerprints
fr-capture     screen capture per OS, tile diffing, JPEG encoding
fr-input       permission-gated input injection
fr-host        the host binary: approval, streaming, enforcement
fr-viewer      the viewer binary: egui window, input forwarding
\`\`\`

It builds on Linux, Windows and macOS with a stable Rust toolchain and nothing else: no system libraries and no C compiler.

## Honest limits

There's no clipboard sync, file transfer or audio yet, no NAT traversal, and one controller at a time. Wayland hosting isn't supported. Video uses JPEG tiles rather than a real video codec, which is simple but expensive for full-screen video.

Most importantly, **this is not audited software**. The cryptography is a standard construction from a well-regarded library, but the way I put it together hasn't had an outside review. Treat it that way.

Source: [hoysengleang/free-remoter](https://github.com/hoysengleang/free-remoter).`,
    publishedAt: new Date("2026-10-04"),
    author: "Houy Sengleang",
    tags: ["Rust", "Security", "Networking"],
    featured: false,
  },
  {
    id: "11",
    title: "Fine-Tuning a Small Model, Then Making It Check Its Own Homework",
    slug: "shiftai-fine-tuning-with-an-eval-loop",
    excerpt:
      "How ShiftAI turns your documents into training data, fine-tunes a small model with LoRA, quizzes it on the source, and retrains on exactly the questions it got wrong.",
    content: `# Fine-Tuning a Small Model, Then Making It Check Its Own Homework

Fine-tuning tutorials usually end when the loss curve goes down. That tells you the model fit the training data. It doesn't tell you whether it learned what you wanted it to learn.

ShiftAI is a self-hosted studio built around that gap. It fine-tunes a small model on your data, then tests it on that data, then retrains on the questions it failed.

## The loop

\`\`\`
files / SQL -> Ingest -> Understand -> Synthesize -> Train -> Auto-eval
                                                       ^          |
                                                       |   failed questions
                                                       +- Improve <-+
\`\`\`

## Should you fine-tune at all?

Before anything is trained, an LLM reads your source and writes a short data card: what the data is, what a model would learn from it, where the gaps are, and whether fine-tuning or retrieval (RAG) is the better fit.

That last question matters. If your documents change every week, retrieval is usually the right answer and fine-tuning is wasted effort.

## Turning documents into training data

Documents aren't training data. A teacher model turns each passage into question-and-answer pairs, in a few deliberate shapes:

- **Reasoning traces**: answers that walk step by step from the passage to the conclusion.
- **Refusal pairs**: on-topic questions the source can't answer, paired with an honest "not in my sources". These teach the model when not to make things up.
- **Cross-passage pairs**: questions that need facts from two passages, so the model learns to connect information.

Then a judge checks every generated pair for faithfulness to the source, and low scorers are dropped. Bad training data is the fastest way to a confident, wrong model.

## Training choices that mattered

Training is LoRA on any Hugging Face causal model, run as a background job with a live loss curve. Two defaults are worth calling out:

- **Answer-only loss.** Loss is computed on the assistant's answer tokens, not the question. The model doesn't need to learn to write questions.
- **General-data mixing.** A slice of public instruction data is mixed into training so the model keeps its general chat and maths ability while learning your source. Without it, small models tend to forget what they knew.

## Checking its homework

After training, the model is automatically quizzed with questions sampled from the source and scored against the gold answers, either by an LLM judge or a deterministic token-overlap score.

Then comes the part I like most. One click finds the questions it failed, generates extra training data aimed at those weak passages, and retrains. The new model is evaluated again, so you can watch the score move instead of hoping.

## Running the result

You can chat with the trained adapter locally, send one prompt to the fine-tuned model and the base model side by side, or export the adapter to GGUF and register it in Ollama.

## A small engineering note

The ML stack is heavy. The API and UI shouldn't need it. So \`torch\` and \`transformers\` are only imported inside the functions that train or run models, and the training work happens in a separate Redis Queue worker. The API and UI run fine on a machine without the training stack installed; only the machine that actually trains needs it.

Source: [hoysengleang/train-model-shift-ai](https://github.com/hoysengleang/train-model-shift-ai).`,
    publishedAt: new Date("2026-10-04"),
    author: "Houy Sengleang",
    tags: ["AI", "Fine-tuning", "LoRA", "Python"],
    featured: false,
  },
  {
    id: "4",
    title: "Sharing localhost With the Phone on Your Desk: localnet-control",
    slug: "localnet-control-live-on-pypi",
    excerpt:
      "localnet-control is a small Python CLI that makes a dev server on localhost reachable from other devices on the same Wi-Fi, with optional token and IP rules. Version 0.2.0 is on PyPI.",
    content: `# Sharing localhost With the Phone on Your Desk

A dev server on \`localhost:3000\` can't be opened from your phone or a teammate's laptop, even on the same Wi-Fi. \`localnet-control\` fixes that one problem. It's a small Python CLI, and version 0.2.0 has been on PyPI since March 4, 2026.

\`\`\`bash
pip install localnet-control

npm run dev            # your app on localhost:3000
localnet share 3000    # prints http://192.168.1.42:3000 and a QR code
\`\`\`

Scan the QR code with a phone and the app opens. Nothing goes through the internet unless you ask for it.

## How it works

It's a TCP proxy. \`localnet share\` listens on \`0.0.0.0\`, so every network interface can reach it, and copies bytes in both directions between LAN clients and your local service.

To print the right URL it needs your LAN IP. The trick is to "connect" a UDP socket to a private address and read back the local address the OS picked:

\`\`\`python
with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as s:
    s.connect(("10.255.255.255", 1))
    return s.getsockname()[0]
\`\`\`

UDP \`connect\` sends no packets. It only makes the OS choose a route, which tells you which interface faces the LAN.

Active shares are saved to \`~/.localnet-control/services.json\`, so \`localnet list\` and \`localnet stop 3000\` work from another terminal. Each share also announces itself over UDP broadcast, so \`localnet scan\` can find other shares on the network.

## Deciding who gets in

A port open to the whole Wi-Fi is open to everyone on it, so there are two optional checks.

**IP rules run first, on the TCP connection.** If the address isn't allowed, the socket is closed before a single byte is read:

\`\`\`bash
localnet share 3000 --allow 192.168.1.0/24 --deny 192.168.1.99
\`\`\`

With only \`--allow\`, everything else is blocked. With only \`--deny\`, everything else is let through. With both, an address has to match an allow rule and no deny rule.

**A token is checked on the HTTP request.** Browsers can pass it as \`?token=...\` and API clients as \`Authorization: Bearer ...\`:

\`\`\`bash
localnet share 3000 --token myteam123
curl -H "Authorization: Bearer myteam123" http://192.168.1.42:3000/
\`\`\`

If you do need a public URL, \`--tunnel\` starts a Cloudflare Tunnel and downloads \`cloudflared\` the first time. \`--http-log\` prints each request's method, path, status and latency.

## Limits

- It targets Linux. macOS may work. Windows isn't supported yet.
- In 0.2.0 the token is checked on every HTTP request, so in a browser only requests that carry \`?token=\` get through. A page's own scripts and images don't carry it and get a 401. The code on GitHub, tagged v0.2.1 but not on PyPI yet, fixes this: the first request with a valid token gets a signed cookie and a redirect to the same URL without the token.

## What I took away

- Small tools still need access control. "Only on my Wi-Fi" isn't the same as "only me."
- Check the cheapest thing first. Dropping a connection by IP costs less than parsing an HTTP request to find a token.

Source: [hoysengleang/localnet](https://github.com/hoysengleang/localnet). Package: [localnet-control on PyPI](https://pypi.org/project/localnet-control/).`,
    publishedAt: new Date("2026-03-09"),
    updatedAt: new Date("2026-12-08"),
    author: "Houy Sengleang",
    tags: ["Python", "PyPI", "Networking", "Developer Tools"],
    featured: true,
  },
];

export const featuredPosts = blogPosts.filter((post) => post.featured);
