---
title: How I passed AWS Solutions Architect – Associate (SAA-C03)
description: One month of studying after work, one video course, my own notes and eight practice exams. How I prepared for SAA-C03, and the notes and practice sets I made along the way.
date: 2026-11-27
tags: [aws, certification]
---

Most of my daily work involves AWS. When I started, I kept running into terms and services I only half understood. I could usually get things working, but I didn't have a clear picture of how everything fit together, and I wanted to learn it properly instead of picking it up piece by piece.

That's how I ended up looking at the AWS Certified Solutions Architect – Associate (SAA-C03) exam. It covers most of the services I use at work, it gives you a structured path through them, and passing it is a good way to prove (to others, and honestly to myself) that the knowledge is really there.

I prepared for about a month, all of it outside work hours, and passed. Here's what that month looked like.

## 1. Go through a course once

I started with [this Udemy course](https://www.udemy.com/course/aws-certified-solutions-architect-associate-saa-c03/) and watched it from start to finish. On this first pass I wasn't trying to memorize anything. The goal was to see every service at least once and get a rough map of what the exam covers.

## 2. Organize my own notes

After the videos, I switched from learning services to learning the exam: what each of the four domains covers, how questions are worded, and what separates the best answer from one that also works.

I rewrote everything into my own notes, organized by exam domain instead of by service, because most questions ask you to *choose* between services. Each section explains how things work, then ends with a comparison table and the phrases in a question that point to each option.

The notes are here: **[SAA-C03 study notes](/notes/aws/)**.

## 3. Practice, and review every mistake

For practice questions, I worked with Claude. I had it write exam-style questions, answered them, and went through every one I got wrong. Over time, these grew into eight full practice sets.

The review was where most of the learning happened. For each mistake, I went back to the concept behind it, figured out which word in the question I'd missed, and added it to my notes.

By the time I finished all eight sets, I'd seen almost every service and scenario the exam covers, and the concepts felt understood rather than memorized. That's when I knew I was ready.

I've put the practice exams online too: **[SAA-C03 practice exams](/notes/aws/practice/)**. There are 8 sets with 320 questions in total, graded in the browser, and every question has an explanation. Your progress is saved in your browser, so you can stop and come back later.

## What helped most on the questions

Most questions describe a scenario where two or three options would work. What's really being tested is whether you notice the one requirement that makes a single option the best fit.

- **Read for the constraint first.** Words like *least operational overhead*, *most cost-effective*, *across AZs*, *without changing code* or *prevent* usually decide the answer.
- **Cross out what can't work.** An unsupported protocol, a feature the service doesn't have, a single point of failure.
- **Prefer managed services.** "Least operational overhead" almost always means the managed or serverless option.
- **Don't over-build.** Pick the cheapest option that meets the requirements, not one that solves problems the question never mentioned.

On exam day, plan for about 2 minutes per question. Flag anything you're unsure about, keep moving, and leave time at the end to go back to the flagged ones.

## Looking back

If I did it again, I'd follow the same order: one course for the overview, then my own notes, then lots of practice questions with careful review of every mistake.

The certificate is nice, but the bigger win has been at work. The services I use every day now fit into one picture, and terms that used to confuse me make sense.
