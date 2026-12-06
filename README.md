# Dead Simple Database (DSDB)

*An LLM-friendly HTTP REST API which acts as a key-value database.*

Right now, if you ask **any** LLM to "make me an app", it'll use the same stack almost every time. NextJS, Vercel, Supabase. This is great for experienced developers who are using LLMs as guidance, but what if you're building a simple app which needs a small database and you have absolutely no clue what you're doing?

You probably wouldn't want to deal with Supabase projects, environment secrets, public/private keys, database schemas, migrations, configuration, etc.

The idea is a database service specifically designed to be consumed by LLMs. The entire API fits in a single `DOCS.md` file, which can be given directly to an LLM as context. The documentation should be incredibly easy to understand, minimal, and contain everything an LLM needs to implement persistent storage in an application.

[Read the docs here](DOCS.md)

## Usage with AI (example)

> Create a minimalist and modern blogging website. Read http://localhost:3000/docs and use DSDB as the database.

## Self-hosted Installation

```bash
git clone https://github.com/CodeShady/Dead-Simple-Database.git
cd Dead-Simple-Database
docker compose up -d
```
