"use client";

import { useState } from "react";

type InterviewResult = {

skillGaps:string[]

technicalQuestions:string[]

codingQuestions:string[]

studyPlan:string[]

}

export default function Home() {

  const [jobDescription, setJobDescription] = useState("");

  const [resume,setResume]=useState("");

  const [result, setResult] = useState<InterviewResult | null>(null);

  const [loading, setLoading] = useState(false);

  async function generateQuestions() {

    setLoading(true);

    const response = await fetch(
      "/api/generate",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          jobDescription,
          resume
        })
      }
    );

    const data = await response.json();
    // console.log(data)
    setResult(data);

    setLoading(false);

  }

  return (

    <div className="p-10 max-w-3xl mx-auto">

      <h1 className="text-3xl font-bold mb-6">

        Interview Prep Tool

      </h1>
      <p className="text-gray-600 mb-6">
        Paste a job description and your experience to find skill gaps and 
        generate personalized interview questions.
      </p>

      <textarea

        className="
        border
        rounded-lg
        w-full
        p-4
        h-48
        shadow
        "

        placeholder="Paste job description"

        value={jobDescription}

        onChange={(e) =>
          setJobDescription(
            e.target.value
          )
        }

      />

      <textarea

        className="
        border
        rounded-lg
        w-full
        p-4
        h-40
        shadow
        mt-4
        "

        placeholder="Paste resume or experience summary"

        value={resume}

        onChange={(e)=>

        setResume(
        e.target.value
        )

        }

      />

      <button
        onClick={generateQuestions}
        disabled={loading}
        className="
            mt-4
            bg-black
            text-white
            px-5
            py-2
            rounded-lg
            disabled:opacity-50
        "
        >
        {loading ? "Generating..." : "Generate"}
      </button>

      <div className="mt-8 whitespace-pre-wrap">

        {

        result &&

        <div className="mt-8 space-y-8">

        <div>

        <h2 className="font-bold text-xl">

        Skill Gaps

        </h2>

        <ul>

        {

        result.skillGaps.map(

        (item,index)=>

        <li key={index}>

        • {item}

        </li>

        )

        }

        </ul>

        </div>

        <div>

        <h2 className="font-bold text-xl">

        Technical Questions

        </h2>

        <ul>

        {

        result.technicalQuestions.map(

        (item,index)=>

        <li key={index}>

        • {item}

        </li>

        )

        }

        </ul>

        </div>

        <div>

        <h2 className="font-bold text-xl">

        Coding Questions

        </h2>

        <ul>

        {

        result.codingQuestions.map(

        (item,index)=>

        <li key={index}>

        • {item}

        </li>

        )

        }

        </ul>

        </div>


        </div>

        }

      </div>

    </div>

  );

}