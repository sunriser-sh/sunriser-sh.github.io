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
Sunriser: track and block the commands your AI agent runs

## description
Sunriser keeps a log of every shell command and MCP call your AI agent makes, and lets you allow or block each one.

# 1. What it does

## epigraph (the thought above the headline)
The unexamined command is not worth running.

## hero (fits 40)
Track every command your AI agent runs

## hero-text
Sunriser keeps a log of every shell command and MCP call your AI agent makes. You can allow or block each one. It is for people who care about security and want to know what their agent has run.

## hero-works
Works with Claude Code, Cursor, pi, Claude Desktop, Windsurf and VS Code.

## soon
The source code will be public soon.

# The painting beside the headline. A click on it turns the page to night or day.

## scene-credit
A pixel version of Claude Monet's *Impression, Sunrise* (1872).

## scene-set (shows by day)
Click it to switch the page to night.

## scene-rise (shows by night)
Click it to switch the page to day.

# The whole idea in one real run

## demo
How it works

## demo-1
Add a rule: stop the agent from merging pull requests.

## demo-2
The agent works as usual until a command matches a Sunriser rule. Then the unwanted command is blocked.

## demo-3
This is what the agent sees. It stops and tells you.

# 2. Use cases

## get
Use cases

## q-1 (what the user wants, in their own voice)
I don't want my agent to run dangerous commands.

## get-1
Block dangerous commands

## get-1-text
Install the hook once. From then on, Sunriser blocks commands like `rm -rf`, `sudo` and `git push --force`. You don't have to write any rules.

## q-2
I want to know which risky commands my agent still runs.

## get-2
Find risky commands that are still allowed

## get-2-text
Run `sunriser status`. It lists the risky commands that no rule blocks, and how many times your agent ran each one. Then you decide which ones to block.

## q-3
I want to see what my agent did while I was away.

## get-3
Read the log of every command

## get-3-text
Run `sunriser audit list`. You see every command, when it ran, which agent ran it, and whether it was allowed or blocked. You also see every rule change, who made it, and why.

## q-4
I need to prove that nobody changed the log.

## get-4
Check that the log is complete

## get-4-text
Run `sunriser audit verify`. It tells you if anyone changed or deleted a line. Every line is linked to the one before it, so any change shows up.

# 3. How to start

## start
Set it up in three steps

## start-sub (fits 60)
Install it, connect your agent, then choose a rule set.

## step1
Install

## step1-text
You need Go 1.26 or newer.

## step2
Connect your agent

## step2-text
Restart your agent after this. It works the same as before, and Sunriser now checks every command.

## step2-pi
For pi, add the agent name.

## step2-mcp-1
List the MCP servers your agents already use.

## step2-mcp-2
Put Sunriser in front of one of them.

## step3
Choose a preset

## step3-text
A preset is a ready-made set of rules for an MCP server. They range from `open` to `strict`. Start with `balanced`, which blocks deleting, secrets, and access changes. Shell commands already got their starting rules in step 2.

## step3-list
List the presets and what each one blocks.

## step3-set
Use the balanced preset on this server.

## step3-get
See what the preset allows and blocks on this server.

## step4
Add your own rules

## step4-text
Block a shell command by pattern, or an MCP tool by name. Your rules are added on top of the preset, and they stay when you change the preset. `--why` is optional. The agent sees it when a command is blocked.

## step4-check
Check what ran, what was blocked, and what is still risky.

# Limits

## limits
Limits

## limit-hook
Sunriser reads the text of each shell command. A command hidden inside `eval` or a script can get past it. Use Sunriser to warn you and to keep a log. It is not a sandbox.

# Staryard page

## title-staryard
Staryard: deploy your apps to any Kubernetes cluster

## description-staryard
Staryard deploys your apps to your own Kubernetes cluster. You do not need a Dockerfile or YAML.

## staryard-epigraph (the thought above the headline)
We are all in the gutter, but some of us are looking at the stars.

## staryard-sub (fits 60)
PaaS solution for Kubernetes

## staryard-deploy
Deploy your app to your Kubernetes cluster. You do not need a Dockerfile or YAML.

## staryard-scale
Choose how many copies of each process run.

## staryard-logs
Read your app's logs and see its incidents.

## ns-step1-title
Install the CLI

## ns-step1-note
The installer will work once the first release is out.

## ns-step2-title
Create a cluster in your cloud

## ns-step2-note
Works with DigitalOcean, AWS, GCP, Azure, Linode, Hetzner and others.

## ns-cluster-1
First create an API token in your DigitalOcean account.

## ns-cluster-2
This creates the cluster and installs Staryard on it.

## ns-step3-title
Deploy your first app

## ns-deploy-1
Run this in an app folder that has a Procfile. It detects the stack and writes the config.

## ns-deploy-2
This builds your app and deploys it to your new cluster.

## ns-deploy-3
Open the app in your browser.

# Every page: bottom

## kant-1 (the last thought. The two phrases after it link to Staryard and to Sunriser)
Two things fill the mind with ever new and increasing admiration and awe:

## kant-stars
the starry heavens above me

## kant-and
and

## kant-law
the moral law within me

## footer
Open source soon
