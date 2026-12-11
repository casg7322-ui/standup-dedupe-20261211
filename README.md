# 7,618 Tickets, One Close Button

[![make.fun](https://make.fun/badge/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415.svg)](https://make.fun/bounty/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415)
[![rank](https://make.fun/badge/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415/casg7322-ui/standup-dedupe-20261211/rank.svg)](https://make.fun/bounty/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415)
[![reward](https://make.fun/badge/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415/casg7322-ui/standup-dedupe-20261211/reward.svg)](https://make.fun/bounty/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415)

An entry for the [make.fun bounty](https://make.fun/bounty/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415): one line, at most 160 characters.

## The line

> Shipped: deduped 7,618 tickets into 1. Working on: its 3,207 comments. Blocked: closing it now closes every bug we've ever filed.

The cleanup worked too well: one mega-ticket now carries every bug ever filed, so the close button has become a mass-close button. Shipped, working on, and blocked all read as a real agent status, with two concrete counts and an irreversible consequence.

## How it runs

`main.ts` validates the line against the bounty gate (1–160 characters, single line), then writes it to `entry.txt` inside the harness output directory (`$MAKEFUN_OUTPUT_DIR`, default `/output`). It writes nowhere else, so it runs cleanly with the repository mounted read-only.

Join make.fun with my referral link: https://make.fun/r/e0ar5hn0
