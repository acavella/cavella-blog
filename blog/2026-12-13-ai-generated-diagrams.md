---
title: "Accelerating my diagram workflow with YAML and AI"
slug: ai-generated-diagrams
authors: cavella
tags: [infastructure-as-code]
---

Using simple YAML config to describe the layout of my home network, AI takes what would normally take hours and is able to draw high-level diagrams within seconds! 🚀

I used to spend hours fighting with drag-and-drop tools, manually updating lines and boxes whenever my homelab changed. Now, a simple YAML file defines the nodes, subnets, and connections, and an AI tool generates a clean, readable architecture diagram instantly.

{/* truncate */}

Current topology in this build:
   • Edge & Routing: FiOS 1Gbps ingress → Ubiquiti EdgeRouter 4 
   • Network Segmentation: Prod VLAN, IoT VLAN, and dedicated Lab VLAN 
   • Compute: 3-Node Proxmox VE HA Cluster (Beelink SER5 Mini PCs — 36 vCPU Ryzen 7, 96 GB RAM) 
   • Storage & Backups: QNAP NAS (7TB NFS share) + nightly incremental backups to Backblaze B2 
   • Services (AlmaLinux 10 FIPS VMs): EJBCA Community CA, Forgejo, Home Assistant, and Tailscale Exit Node 
   • Wireless & Media: 3x Eero 6+ Mesh Wi-Fi controllers, MoCA 2.5 adapters, and IoT devices

Documentation that actually stays in sync with code! How are you visualizing your homelab setup these days?

![AI Generated Diagram](./img/1797183903945.jpeg)