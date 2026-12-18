# Retro

## 1. The hardest bug I hit, and how I found it

The hardest issue I faced was getting the AI intake feature to work in the deployed application. Initially, the application used the Anthropic API. When I tested the feature, it displayed the message that AI intake was switched off. I checked the API route and found that the application required an `ANTHROPIC_API_KEY` environment variable.

I discovered that using the Anthropic API would require credits. I decided to switch the integration to Groq instead. I updated the server-side API route to use Groq's OpenAI-compatible Chat Completions endpoint and changed the response parsing to match its response format.

Another challenge was pushing my changes to GitHub. The first push was rejected because the remote repository contained newer commits. I used `git pull --rebase origin main` and then successfully pushed my changes.

After deployment, I tested the AI intake using a customer support chatbot example and confirmed that the workload fields were generated.

## 2. A decision I reversed during the week

My initial implementation used the Anthropic API for plain-English workload intake. However, I discovered that API usage required credits. Since the assignment had a strict daily budget, I reconsidered the integration.

I chose Groq as an alternative because it provides an OpenAI-compatible API and offers a free usage tier subject to limits. I changed the API endpoint, authentication header, model configuration and response parsing.

This decision helped me continue testing the AI intake without depending on the original Anthropic integration. I also learned that changing an AI provider requires checking model availability, response formats, usage limits and pricing rather than simply changing an API URL.

## 3. How my intake prompt evolved

The intake prompt is designed to convert natural-language workload descriptions into structured JSON. For example, I tested this description:

"I run a customer support chatbot with 10000 requests per month, 1000 input tokens and 500 output tokens per request."

The application extracted the workload name, request volume, input tokens, output tokens and chat task type. It also identified missing values as AI guesses so that users could review them before calculating costs.

I used schema validation to check the generated response before passing it to the deterministic cost engine.

I still need to complete a systematic test set of 5–10 messy descriptions and document actual failures and prompt improvements.

## 4. How I used AI coding tools

I used ChatGPT and AI coding tools to generate most of the initial project scaffold and help implement features. I used them for code generation, debugging, API integration, documentation guidance and understanding deployment errors.

I did not assume that generated code was automatically correct. I tested the application, reviewed API responses and checked the cost calculation output.

One important example was the Anthropic integration. The deployed application reported that AI intake was switched off. I investigated the API route and identified the missing API key requirement. I then worked through the migration to Groq, committed the changes and deployed them.

I also used AI assistance to understand Git errors. I checked the actual terminal output before running the suggested commands.

## 5. Self-rating (1 to 10)

- Discipline: 7/10 – I worked through implementation and deployment issues and kept testing the application.
- Code quality: 6/10 – The project has structured API routes, validation and automated tests, but more review is needed.
- Design sense: 7/10 – I focused on making workload input and cost savings understandable.
- Problem-solving: 8/10 – I investigated API configuration and Git issues and found practical solutions.
- Product thinking: 7/10 – I considered user workload entry, model optimization, savings reports and shareable results.

