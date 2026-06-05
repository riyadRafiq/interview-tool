import OpenAI from "openai";

const client = new OpenAI({

apiKey: process.env.OPENAI_API_KEY

});

export async function POST(
req: Request
){

const body = await req.json();

const prompt = `

You are an ML interview coach.

Use BOTH:

JOB DESCRIPTION:

${body.jobDescription}

CANDIDATE EXPERIENCE:

${body.resume}

Return STRICT JSON.

Format:

{

"skillGaps":[

"item"

],

"technicalQuestions":[

"item"

],

"codingQuestions":[

"item"

]

}

Requirements:

- skill gaps should compare candidate vs job

- technical questions should be personalized

- coding questions should match role


Return JSON only.

`;

const completion =

await client.chat.completions.create({

model:"gpt-4.1-mini",

messages:[

{

role:"user",

content:prompt

}

],

response_format:{

type:"json_object"

}

});

const output = JSON.parse(

completion

.choices[0]

.message

.content!

);

return Response.json(
output
);

}