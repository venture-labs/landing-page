---
slug: "ki-agenten-freigabe-regeln"
language: "en"
seoTitle: "AI agents: control and approval for emails – Venture Labs"
seoDescription: "May AI agents send emails on their own? Draft first, human approval and stages of autonomy: approval rules for AI agents in mid-sized companies."
order: 31
title: "May AI agents send emails on their own? Approval rules for mid-sized companies"
excerpt: "May AI agents send emails on their own? Draft first, human approval and three stages of autonomy: rules for control and approval in mid-sized companies."
topicSlug: "ai-automation"
topic: "AI Automation"
readTime: "6 min read"
featured: false
publishedDate: "December 7, 2026"  # prüfen: publication date is set by Christian at go-live; follows the SEO plan's weekly schedule
author: "VentureLabs Team"
image: "/uploads/blog/ki-agenten-freigabe-regeln.svg"  # Grafik: Venture Labs, reduziert, Linien weiß auf dunkel
imageAlt: "Minimal graphic: a letter before an approval gate"
draft: true
kind: "blog"
plannedUrl: "/en/blog/ki-agenten-freigabe-regeln/"
week: "Woche 4 · 07.12."
keyword: "ki agenten kontrolle freigabe"
# video: the plan names no finished video; planned are the reels "My mail agent can't send anything" (04.11., #2) and "My agent may only reply on its own after ten drafts" (04.11., #3), neither shot yet
content:
  - type: "paragraph"
    text: "AI agents may send emails on their own once control and approval have been settled beforehand, and for most emails it makes sense not to start there. A staged approach has proven useful: the agent first writes drafts only, a person reads and sends. Only when a narrow kind of email has proven itself over many cases does automatic sending come into question, and for money, contracts and complaints it stays excluded permanently."
  - type: "heading"
    text: "Draft instead of sending: the basic rule"
  - type: "paragraph"
    text: "An agent can read a lot without doing harm. It becomes critical when writing to the outside, because a sent email cannot be taken back. So the basic rule is: reading yes, effect on the outside only with approval. Wherever an agent would send something, a draft is created and a person approves it."  # prüfen: matches the vetted landing page text ki-agenten-unternehmen ("an agent may read a lot, write only with approval"); compare against the running cluster
  - type: "paragraph"
    text: "Approval is not a gesture here. It is the point where a person checks tone, content and commitments. A draft is a proposal, not a finished result, and that holds for well-running agents too."
  - type: "heading"
    text: "Two agents instead of one: separate reading and writing"
  - type: "paragraph"
    text: "An effective safeguard is to split the tasks between two agents. One sorts the mailbox and recognises which email needs a reply and which matter it belongs to. The other writes only the draft for exactly that one email. Whoever reads needs no write permission. Whoever writes needs no access to the whole mailbox, only to what that one reply requires."  # prüfen: concept "a second agent writes drafts only" per the idea "Email replies: a second agent writes drafts only" (04.11., #2, content-ki-cluster/ideen.md); Christian confirms the description matches his concept
  - type: "paragraph"
    text: "In our own operation, such a drafting agent puts its replies into the drafts folder as drafts and never sends itself. Running examples are rejections of unsolicited applications and replies to enquiries about one specific offer. The email is read like any other and sent by hand."  # prüfen: story from our own operation, status 09.11.2026 per idea #2. Christian confirms: flow described correctly, drafts today only for these kinds of email (application rejections, honey enquiries), no customer names. Christian approves the story
  - type: "heading"
    text: "Three stages of autonomy"
  - type: "paragraph"
    text: "Stage 1 is the draft: the agent writes, the person reads, edits and sends. Every edit and every unchanged approval shows how reliably the agent works for this kind of email."
  - type: "paragraph"
    text: "Stage 2 is automatic sending for exactly one narrow kind of email, such as the reply to enquiries that always follow the same course. The threshold is a number, not a feeling: in our own case, the agent may only reply automatically after ten of its drafts have been sent by hand. Ten is the threshold for this one case and not a standard for all."  # prüfen: idea "When may the agent send on its own? After ten manual sends" (04.11., #3). Status per idea: nine drafts are waiting for review, auto-send is NOT on, only after ten successful manual sends. Re-check status on the go-live day; Christian approves the story
  - type: "paragraph"
    text: "Stage 3 is the fallback. If drafts often need changes, the agent stays in stage 1 or drops back to it. Autonomy is not a permanent state, it is earned continuously."  # prüfen: fallback rule per idea #3 ("if I edit often, it stays in stage 1"); check before go-live whether it is built in technically
  - type: "heading"
    text: "What should never be sent automatically"
  - type: "paragraph"
    text: "For money, contracts, complaints and legal questions, a person writes themselves or checks every sentence. This holds even when the agent has long worked reliably in stage 2 for other emails. The reason is simple: the possible damage of a wrong email is greater there than the time saved."
  - type: "paragraph"
    text: "A second limit concerns recipients. Emails to prospects who never had contact are legally a terrain of their own. For advertising by email, strict rules on consent apply, which must be settled before any automation."  # prüfen: legal statement (consent for advertising emails, §7 UWG) verify via WebSearch against an official source before go-live or delete
  - type: "heading"
    text: "What else control depends on"
  - type: "paragraph"
    text: "Approval alone is not enough. It takes a traceable log showing which email arose on what basis, a cost cap per agent and ongoing monitoring."  # prüfen: log, cost cap and monitoring match the FAQ on the landing page ki-agenten-unternehmen (marked prüfen there); compare against the cluster
  - type: "paragraph"
    text: "A clear responsibility is needed as well. Someone must be named to check drafts, also during holidays and sick leave. An agent whose drafts sit for days is worse than none, because customers wait for answers."
  - type: "heading"
    text: "Starting in one's own business"
  - type: "paragraph"
    text: "It makes sense to begin with an email that is written almost identically every week. A drafting agent at stage 1 is built for it. After a number of approvals without major changes, fixed in advance, it is decided whether stage 2 applies to exactly this kind of email. The Pulse Check finds out in one to two days which task suits this start."  # prüfen: duration "1 to 2 days" per landing page ki-potenzialanalyse
  - type: "link"
    text: "AI agents for companies: approval, costs, data protection"
    href: "/leistungen/ki-agenten-unternehmen"
  - type: "link"
    text: "Knowledge hub: terms around AI agents"
    href: "/wissen"
  - type: "link"
    text: "Further reading: What does an AI agent really cost?"
    href: "/blog/was-kostet-ein-ki-agent"
  - type: "heading"
    text: "Frequently asked questions"
  - type: "paragraph"
    text: "May AI agents send emails on their own? Technically yes, recommended in stages. First drafts with human approval, then at most automatic sending for a narrow, always identical kind of email that has proven itself over many cases."
  - type: "paragraph"
    text: "How many approvals are needed before automatic sending? There is no fixed number for everyone. What matters is that the threshold is set beforehand and that frequent edits to the draft keep the agent in stage 1. In our own case it is ten."  # prüfen: number ten from idea #3, applies to one case only
  - type: "paragraph"
    text: "Who is liable for a wrong email from the agent? Legally the company remains the sender. Approval therefore belongs at the point where a person takes responsibility."  # prüfen: liability statement is general and not legally reviewed; have it read by a lawyer before go-live or delete
---
