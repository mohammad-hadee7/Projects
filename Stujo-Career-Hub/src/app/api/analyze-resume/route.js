import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const { resumeText } = await req.json();

    if (!resumeText || resumeText.trim() === '') {
      return NextResponse.json({ message: 'Resume text is required' }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { message: 'GEMINI_API_KEY is not configured on the server. Please add it to your .env file.' },
        { status: 500 }
      );
    }

    const prompt = `
You are Stujo's premium Canadian student career advisor. Analyze this student's resume who has NO reference experience.
Find their transferable soft skills, active school work, high school or college projects, extracurricular items, or volunteer activities.
Recommend at least 3 career target sectors with practical job ideas.

Student Resume Text:
${resumeText}

Output a JSON object with this exact structure (no surrounding markdown formatting, no \`\`\`json tags, just pure JSON data):
{
  "name": "Full Name if available, otherwise 'Canadian Student'",
  "email": "Email address if present, otherwise ''",
  "education": "High School, College/University major or general education context",
  "skills": ["At least 5 skills like Customer Relations, Google Suite, Empathy, Filing, Communication"],
  "strengths": ["At least 3 practical strengths they can highlights in interviews without prior jobs"],
  "targetSectors": ["At least 3 match sectors from: Tech, Retail, Customer Service, Administration, Hospitality, General"],
  "atsFeedback": "Helpful resume advice tailored for Canadian students without experience applying to Entry-level or ATS-independent jobs. Include a quick 3-point checklist of things to fix (e.g. formatting, simple headers, direct outreach) to bypass algorithmic screeners on jobs in Canada.",
  "atsScore": 65
}
Ensure atsScore is an integer from 0 to 100 representing how well the raw resume is optimized for automated tracking systems (often low for student resumes lacking formal sections).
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
          generationConfig: {
            responseMimeType: 'application/json',
            temperature: 0.4,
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
    console.error('Resume Analysis Route Error:', error);
    return NextResponse.json(
      { message: error.message || 'Failed to analyze resume' },
      { status: 500 }
    );
  }
}
