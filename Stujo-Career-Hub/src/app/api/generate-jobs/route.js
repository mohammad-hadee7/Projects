import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const { profile } = await req.json();

    if (!profile) {
      return NextResponse.json({ message: 'Profile is required' }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { message: 'GEMINI_API_KEY is not configured on the server. Please add it to your .env file.' },
        { status: 500 }
      );
    }

    const prompt = `
You are Stujo's recruitment matching system for Canada. Given this student's parsed skills and target sectors, search Google to find 4 real, active, currently open entry-level or student job postings in Canada (remote, hybrid, or on-site). At least 2 should be in their preferred sector: ${profile.interestSector || 'General'}.
Every single job generated must represent a real, live vacancy posted by a real employer on the web in 2026. Do NOT return fictional or simulated companies under any circumstances.
None of these jobs should require previous experience. They should be realistic entry-level roles (such as local administrative assistants, customer support, retail helpers, event ambassadors, or junior QA positions).
Each job must describe a clear ATS-free path (such as emailing the manager directly, small business direct chat, in-person walk-ins, or simple contact forms), and represent Canada.

Student Profile:
- Name: ${profile.name}
  Education: ${profile.education}
  Skills: ${profile.parsedSkills}
  Interests: ${profile.interestSector}

Output a JSON object with this exact structure (no surrounding markdown formatting, no \`\`\`json tags, just pure JSON data):
{
  "jobs": [
    {
      "title": "Clear job title",
      "company": "Real-world company or local institution in Canada with active opening",
      "location": "A Canadian city, e.g., Toronto, ON or Calgary, AB or Remote (Canada)",
      "type": "Remote" or "Hybrid" or "On-site",
      "sector": "Tech" or "Retail" or "Customer Service" or "Administration" or "Hospitality" or "General",
      "description": "Engaging description explaining the day-to-day duties focused on learning.",
      "requirements": ["Requirement 1 (soft skills or willingness to learn)", "Requirement 2"],
      "isAtsFree": true,
      "atsFreeReason": "Detail on how to apply directly to bypass automated screeners (e.g. Email recruitment leader or walk-in with resume)",
      "applicationLink": "real email address or direct application URL found via search",
      "salary": "Plausible hourly rate in CAD, e.g. $18.50 / hr or $21.00 / hr",
      "searchMatchReason": "Explaining why this specifically matches their skills: ${profile.parsedSkills}"
    }
  ]
}
`.trim();

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          tools: [{ googleSearch: {} }],
          generationConfig: {
            responseMimeType: 'application/json',
            temperature: 0.7,
          },
        }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Gemini API Error Response:', errorText);
      return NextResponse.json(
        { message: `Gemini API returned status ${response.status}` },
        { status: response.status }
      );
    }

    const resData = await response.json();
    const candidateText = resData.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!candidateText) {
      throw new Error('Empty response from Gemini API');
    }

    // Clean JSON response (remove markdown code blocks if any)
    let cleanJson = candidateText.trim();
    if (cleanJson.startsWith('```json')) {
      cleanJson = cleanJson.substring(7);
    } else if (cleanJson.startsWith('```')) {
      cleanJson = cleanJson.substring(3);
    }
    if (cleanJson.endsWith('```')) {
      cleanJson = cleanJson.substring(0, cleanJson.length - 3);
    }
    cleanJson = cleanJson.trim();

    const result = JSON.parse(cleanJson);
    return NextResponse.json(result);

  } catch (error) {
    console.error('Job Generation Route Error:', error);
    return NextResponse.json(
      { message: error.message || 'Failed to generate jobs' },
      { status: 500 }
    );
  }
}
