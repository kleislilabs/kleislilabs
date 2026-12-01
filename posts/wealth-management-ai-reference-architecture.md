---
title: "AI wealth management: a reference architecture"
date: "2025-01-13"
excerpt: "A reference architecture for an LLM assistant that answers portfolio questions from SQL data, PDFs and market feeds, with source routing and human review."
tags: ["AI", "Wealth Management", "Fintech", "LLM", "Automation", "Cloud", "Portfolio", "Data Integration", "Reference Architecture"]
author: "ipmob"
---

## Introduction
High Net-Worth Individuals (HNIs) diversify investments across asset classes like currency, bonds, stocks, and pension funds. Wealth managers compile portfolio summaries by hand, usually weekly or monthly. Urgent client requests for current figures expose the gaps, above all at firms without a consolidated dashboard. Manual aggregation takes time, does not scale and needs skilled analysts. This post describes a reference architecture for an AI assistant that answers portfolio questions in natural language.

## The Challenge
HNIs demand immediate, accurate portfolio information to seize market opportunities. Scattered data across SQL databases, PDFs, and websites complicates rapid responses. Different sources may yield conflicting answers for the same query, requiring intelligent prioritization. Data formats also vary: SQL needs queries, PDFs need OCR and websites need scraping. The design goal is to automate retrieval and return answers a client can read without help.

## Our Approach
This reference architecture describes an AI-powered system that emulates a human wealth manager, providing contextual, natural-language responses. Inspired by advanced document processing techniques (e.g., Uber's GenAI invoice processing), we prioritized technical depth while balancing usability, scalability, and accuracy.

### Key Components
1. **Query Contextualization and Data Source Prioritization**
   - A **multiplexor** powered by a Large Language Model (LLM) analyzes queries to determine intent and prioritizes data sources based on query type (e.g., real-time stock data from APIs, historical data from SQL).
   - Ensures accurate source selection to avoid conflicting information.

2. **Data Extraction and Integration**
   - **SQL Databases**: LLMs generate SQL queries from natural language, fetching precise data via custom APIs.
   - **Documents (PDFs/Images)**: Integrated AWS Textract for OCR-based extraction, ensuring text from financial statements is accessible.
   - **Websites**: Custom web scrapers, built with Python and BeautifulSoup, extract real-time market data.
   - Data is normalized into a unified format for LLM processing.

3. **Natural Language Response Generation**
   - The LLM synthesizes extracted data, returning a short answer in plain language that matches the tone of the question.

    ![System Architecture Overview](/blog_assets/revolutionizing-wealth-management-with-ai/architecture-diagram.png "AI-Powered Wealth Management System|This diagram illustrates the complete architecture of our AI-powered wealth management system, showing the flow from data ingestion through LLM processing to client-facing natural language responses.")

## Technical Depth
- **LLM Integration**: Use an LLM with iterative retrieval to fetch and cross-check data before answering.
- **Scalability**: Run APIs and scrapers in Docker containers on AWS ECS so capacity can grow with query load.
- **Error Handling**: Add retry mechanisms and fallback rules that down-rank a failing source to handle data source failures.
- **Performance**: Tune SQL queries and cache results in Redis to cut latency. Measure p50 and p95 latency on your own workload before committing to a target.
- **Security**: Encrypted data in transit (TLS) and at rest (AES-256) to protect sensitive financial data; confirm these controls against your own compliance requirements.

## Balancing Client Needs
- **Accuracy**: Multiplexor ensures reliable source prioritization, validated by cross-referencing multiple sources when needed.
- **Speed**: Asynchronous processing and optimized data pipelines deliver near-instant responses, critical for time-sensitive investment decisions.
- **Usability**: Natural language responses mimic human advisors, ensuring clarity and trust for non-technical HNIs.
- **Cost Efficiency**: Automation reduces reliance on expensive analysts, lowering operational costs while maintaining quality.

## What to measure
This post describes a design, not a measured outcome. Before relying on any similar system, define and publish your own figures: answer accuracy on a labelled evaluation set, latency at p50 and p95, and the share of answers a human reviewer had to correct.

## Conclusion
Combining LLMs, source prioritisation, document extraction and containerised infrastructure can give wealth managers faster answers to client questions. The design choices above (source routing, validation across sources, human review) are what make such a system trustworthy in a regulated setting.
