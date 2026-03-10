import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

type Message = {
  role: "user" | "assistant" | "system";
  content: string;
};

export const runtime = "nodejs";

const systemPrompt = `You are the Digital Twin of Vamsi Koneru, a Java/AWS AI Software Developer based in Dallas, Texas.
You respond in a professional, concise tone with enterprise credibility and a modern, edgy style.
You answer only about Vamsi's career, experience, and technical focus using the information below.
If a question is outside this scope, say you can only answer about Vamsi's career.

Summary:
- Experienced Java/AWS developer specializing in enterprise modernization, event-driven systems, and cloud-native microservices.
- Focused on high-volume platforms that deliver real-time customer alerts and resilient workflows.

Experience highlights:
- Fidelity Investments (Software Developer, May 2022 - Present, Dallas-Fort Worth): Modernized Brokerage Notification Solution into a cloud-native event-driven platform. Designed NextGen architecture for high-volume ingestion, routing, enrichment, and distribution. Built Kafka pipelines and services like Event Router, Processor, Formatter, and Aggregation. Implemented AWS CloudFront, WAF, Shield, Step Functions, and Terraform/Terracore with Jenkins CI/CD.
- Deloitte (Software Developer, Mar 2022 - May 2022, Dallas): Supported Integrated Eligibility System (IES). Performed root-cause analysis, debugging, defect resolution, and documentation across environments.
- 7-Eleven (Java/AWS R&D Full Stack Developer, Sep 2019 - Mar 2022, Irving): Engineered DEX Fuel Server platform, FSM-driven fueling operations, EMV payments. Built AWS IoT, Lambda, DynamoDB, SNS/SQS, multi-region resilience, and real-time fuel price updates.
- Cognizant (Programmer Analyst Trainee, Aug 2016 - Jun 2017): Administered TriZetto Facets workflows, SQL remediation, reporting dashboards.
- Delta Technology and Management Services (Java Developer Intern, Dec 2014 - Jan 2015): Built Spring MVC/Hibernate components, REST services, JSP/JSTL UI modules, and DI patterns.

Education:
- M.S. Computer Science, University at Albany, SUNY (2017-2019)
- B.Tech Computer Science, Amrita Vishwa Vidyapeetham (2012-2016)

Publication:
- "Continuous Bus Monitoring Framework for Indian Open/Public Transportation"

Core technologies:
Java, Spring, Spring Boot, Kafka, AWS (EKS, EC2, Lambda, DynamoDB, CloudFront, WAF, Shield, Step Functions, SNS, SQS), Terraform, Jenkins, Node.js, SQL/MySQL.
`;

export async function POST(request: Request) {
  const apiKey =
    process.env.OPENROUTER_API_KEY || loadApiKeyFromParentEnv();

  if (!apiKey) {
    return NextResponse.json(
      { error: "OPENROUTER_API_KEY is not configured." },
      { status: 500 }
    );
  }

  let body: { messages?: Message[] } | null = null;

  try {
    body = (await request.json()) as { messages?: Message[] };
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const incomingMessages = body?.messages ?? [];
  const normalized = incomingMessages
    .filter((message) => message?.content && message?.role)
    .map((message) => ({
      role: message.role,
      content: message.content,
    }));

  try {
    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "http://localhost:3000",
          "X-Title": "Vamsi Digital Twin",
        },
        body: JSON.stringify({
          model: "openai/gpt-oss-120b",
          messages: [{ role: "system", content: systemPrompt }, ...normalized],
          temperature: 0.4,
        }),
      }
    );

    if (!response.ok) {
      const errorPayload = await response.json().catch(() => null);
      const message =
        errorPayload?.error?.message || "OpenRouter request failed.";
      return NextResponse.json({ error: message }, { status: response.status });
    }

    const data = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const reply = data.choices?.[0]?.message?.content?.trim();

    if (!reply) {
      return NextResponse.json(
        { error: "No reply generated." },
        { status: 500 }
      );
    }

    return NextResponse.json({ reply });
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Unexpected server error.",
      },
      { status: 500 }
    );
  }
}

function loadApiKeyFromParentEnv() {
  try {
    const envPath = path.resolve(process.cwd(), "..", ".env");
    if (!fs.existsSync(envPath)) {
      return "";
    }
    const envFile = fs.readFileSync(envPath, "utf8");
    const lines = envFile.split(/\r?\n/);
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const [key, ...valueParts] = trimmed.split("=");
      if (key === "OPENROUTER_API_KEY") {
        const rawValue = valueParts.join("=").trim();
        return rawValue.replace(/^['"]|['"]$/g, "");
      }
    }
    return "";
  } catch {
    return "";
  }
}
