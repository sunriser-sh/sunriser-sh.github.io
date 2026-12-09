# The words on the sunriser page

Every text on the page has a `##` line with its name. The text sits under it.
Change the text. Leave the `##` lines as they are.

Then commit and push. GitHub builds the page from this file and publishes it.
To look before you push, run `python3 build.py`, then `python3 -m http.server`.
Open http://localhost:8000. The pages in the repo may show older text. The build fills in the new text.

- `` `word` `` shows as code. `*word*` shows as highlighted. No other markdown works.
- A line that starts with one `#` is only a divider, like this title.
- "(fits 60)" after a name means about 60 characters fit before the line wraps.

# Sunriser page: browser tab and search result

## title
Sunriser: stop your AI agent before it does something risky

## description
Sunriser checks every shell command and MCP call your AI agent makes. Risky ones are blocked, the agent is told why, and every call is logged.

# 1. What it does

## epigraph (the thought above the headline)
The unexamined command is not worth running.

## epigraph-by
after Socrates

## hero (fits 40)
Stop your AI agent before it does something risky

## hero-text
Sunriser sits between your AI agent and your tools. It checks every shell command and MCP call before it runs. Risky ones are blocked, and the agent is told why. Every call is written to a log you can check.

## hero-works
Works with Claude Code, Cursor, pi, Claude Desktop, Windsurf and VS Code.

## soon
The source will be public soon.

# The painting beside the headline. A click on it turns the page to night or day.

## scene-credit
After Claude Monet, *Impression, Sunrise*, 1872. Someone is already at work on the water.

## scene-set (shows by day)
Click the painting to set the sun.

## scene-rise (shows by night)
Click the painting to raise the sun.

# The whole idea in one real run

## demo
Here is what happens

## demo-sub (fits 60)
Real output. Nothing on this page is a mockup.

## demo-1
You say merges need a person.

## demo-2
Your agent works as usual. Sunriser checks each call.

## demo-3
What the agent reads back. It stops and asks you.

# 2. What you get

## get
What you get

## get-sub (fits 60)
Each box shows what its command prints.

## q-1 (the question above it)
What should never happen?

## get-1
Safe rules from the first minute

## get-1-text
Installing the hook turns on a starting list. Deleting files, `sudo`, force pushes and wiping disks are refused.

## q-2
What do you not know yet?

## get-2
It shows the risks you have not blocked yet

## get-2-text
Sunriser spots risky commands that still run, and tells you how often. You choose which ones to block.

## q-3
What happened while you were away?

## get-3
A record of every call

## get-3-text
Each call is logged, allowed or blocked, with the agent that made it. So is each rule change, with who made it and why.

## q-4
Who guards the guard?

## get-4
Proof that nobody edited the record

## get-4-text
Every line holds a hash of the line before. If anyone changes or deletes a line, `verify` shows it.

# 3. How to start

## start
Start in three steps

## start-sub (fits 60)
Install it, guard your agent, then pick how strict to be.

## step1
Install

## step1-text
You need Go 1.26 or newer.

## step2
Guard your agent

## step2-text
Restart the agent afterwards. It works as before, and every call now goes through sunriser.

## step2-pi
The same for pi.

## step2-mcp-1
Find the MCP servers your agents already use.

## step2-mcp-2
Put one behind sunriser.

## step3
Pick a preset

## step3-text
A preset sets ready-made rules on an MCP server, from `open` to `strict`. Most people start with `balanced`: deleting, secrets and access changes are blocked. Shell commands already got their starting list in step 2.

## step3-list
See the presets and what each one blocks.

## step3-set
Start from balanced.

## step3-get
Check which tools each band covers on that server.

## step4
Add your own rules

## step4-text
Block one more shell command by pattern, or one MCP tool by name. Your rules sit on top of the preset and stay when you change it. `--why` is optional. The agent reads it when it is blocked.

## step4-check
See what ran, what was blocked, and what is still risky.

# Know the limits

## limits
Know the limits

## limit-hook
Sunriser reads the text of a shell command. Tricks like `eval` or a script can slip past it. Treat it as a tripwire and a log, not a sandbox.

# Staryard page

## title-staryard
Staryard: ship your apps on any Kubernetes cluster

## description-staryard
PaaS solution for Kubernetes

## staryard-epigraph (the thought above the headline)
We are all in the gutter, but some of us are looking at the stars.

## staryard-epigraph-by
Oscar Wilde, 1892

## staryard-sub (fits 60)
PaaS solution for Kubernetes

## staryard-deploy
Ship your app to your Kubernetes cluster without a Dockerfile or YAML.

## staryard-scale
Scale each process of your app.

## staryard-logs
Monitor your app with logs and incidents.

## ns-step1-title
Install the CLI

## ns-step1-note
The installer opens with the first release.

## ns-step2-title
Create a cluster in your cloud

## ns-step2-note
DigitalOcean, AWS, GCP, Azure, Linode, Hetzner and more.

## ns-cluster-1
Create an API token in your DigitalOcean account first.

## ns-cluster-2
Creates the cluster and installs staryard on it.

## ns-step3-title
Deploy your first app

## ns-deploy-1
In any app folder with a Procfile. Detects the stack and writes the config.

## ns-deploy-2
Builds your app and deploys it to the cluster you just made.

## ns-deploy-3
See it in the browser.

# Every page: bottom

## kant-1 (the last thought. The two phrases after it link to Staryard and to Sunriser)
Two things fill the mind with ever new and increasing admiration and awe:

## kant-stars
the starry heavens above me

## kant-and
and

## kant-law
the moral law within me

## kant-by
Immanuel Kant, 1788

## footer
Open source soon
