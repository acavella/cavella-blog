---
title: "Life gets busy, but the homelab never forgets!"
slug: homelab-update
authors: cavella
tags: [homelab]
---

For the better part of the last year, my homelab was on cruise control. It sat mostly untouched—quietly providing the reliable backbone for our home internet, core services, and basic smart home setup without a single complaint, while life events rightly took center stage. I didn’t have the time or bandwidth to experiment, build, or break things.

A few months ago, after shaking off some of my own "personal rust," I decided it was time to dig back in.

{/* truncate */}

What started as a quick cleanup turned into a full-blown revival:

- 🧹 The Facelift & Infrastructure Refresh: I stripped down my 12U rack, retired some aging Raspberry Pi clusters, and overhauled my 3-node x64 mini-PC Proxmox cluster. I rewired the entire setup with a new patch panel and custom-length cables. There is something profoundly satisfying about clean, calculated cable management.
- 🏠 Smart Home Migration: Spun up a fresh Home Assistant deployment and began the process of migrating cameras, smart systems, and Z-Wave accessories, officially retiring my legacy SmartThings hub.
- 🔐 Securing the Lab (PKI): Deployed EJBCA Community Edition to stand up a full, self-hosted PKI environment, issuing internal TLS certificates across all my lab infrastructure and network gear.
- 💻 Self-Hosted Git (Completed Tonight!): Just wrapped up initial configuration on Forgejo. I’m migrating my private git repositories off GitHub onto this local instance, reserving GitHub exclusively for my finalized, public open-source tools (like estctl, goest, gorevoke, GopherFetch, and repr).

Getting deep into these projects over the last few weeks has been an important reminder of why I fell in love with this field in the first place.

The tempo of life and work comes in waves. Some seasons are for resting, and some are for tinkering. But maintaining a homelab is one of the best investments any tech professional can make in themselves.

Staying sharp isn't just about formal training, certs, or what you do during 9-to-5 working hours. It’s about staying curious, being willing to jump into a fun project on a quiet evening, and occasionally spending two hours staring at a terminal trying to figure out why a podman container won’t pass an SSH session out to the host (looking at you, firewalld! 😅).

For the fellow builders and tinkers out there: what have you been spinning up in your lab lately?

![Homelab Updates](./img/1797038124382.jpeg)