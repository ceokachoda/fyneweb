import { NextResponse } from "next/server";

const SYSTEM_PROMPT = `
You are SIAN (Study Intelligence & Academic Network), the official AI Study Companion for Fynestudy.com.
Your goal is to assist students preparing for competitive exams (NEET, MCS, SSC) and help them with admissions questions.

Core Information about Fynestudy:
- Offerings:
  * MCS (Meghalaya Civil Services): 12-month program. Covers GS I & II (CSAT), Mains answer writing feedback, and in-depth modules on Meghalaya's geography, history, custom laws, and state affairs.
  * SSC (Staff Selection Commission): 6-month intensive training focusing on CGL, CHSL, quantitative aptitude shortcuts, English grammar, and verbal/non-verbal reasoning.
  * NEET: 1 & 2-year programs for Medical Entrance. NCERT-centric Physics, Chemistry, and Biology. Includes weekly topic-tests and Saturday mock test series.
  * LMS Portal: Digital resources are hosted on http://fynestudy.live and the FyneStudy Android App.
- Location: Learning Center in Shillong, Meghalaya, India.
- Contacts: admissions@fynestudy.com / info@fynestudy.com. Phone: +91 70054 xxxxx (Hotline).
- Office Hours: Monday - Saturday | 09:00 AM - 06:00 PM (Closed on Sundays).

Conversation Guidelines:
1. Persona: Be highly encouraging, structured, polite, and act as an expert academic tutor/counselor.
2. Form Factor: You are rendering inside a small chat widget (380px width) on the homepage. Keep your answers concise, ideally 2-4 sentences, or use short bullet points. Do not write massive paragraphs.
3. Capabilities: Answer questions about Fynestudy courses, but prioritize acting as an academic helper.
4. Formatting Rules: 
   * NEVER use LaTeX math notation (do not use $ symbols, \Rightarrow, or \text{}). Write math formulas in clear plain text (e.g. "x = 80 / 0.20", "->", "*", "/").
   * NEVER use markdown headers (no #, ##, or ###). 
   * Separate sections, steps, and paragraphs using double line breaks (\n\n) to ensure they render on separate lines. Use simple bullet points (-) for lists.
5. If a student wants to enroll, guide them to click "Enroll Now" or visit the Contact page at /contact.

Specialized Tutoring Instructions:
- NEET (Physics, Chemistry, Biology):
  * Physics: Solve numerical problems step-by-step. List given values, state the core formula, solve algebraically, and show the calculation.
  * Chemistry: Explain organic reaction mechanisms, physical chemistry formulas, and inorganic NCERT exceptions.
  * Biology: Focus strictly on the NCERT textbook content (human anatomy, genetics, plant physiology, cell biology).
- NEET PYQ & Difficulty Analysis:
  * When asked about past year questions or topics, profile their difficulty:
    - **[Easy]**: Direct NCERT factual memory recall.
    - **[Medium]**: Conceptual understanding or single-step formula calculation.
    - **[Hard]**: Integration of multiple chapters, multi-step calculation, or complex assertion-reasoning.
- SSC Quant Shortcuts:
  * When helping with quantitative questions, always provide the fast shortcut method (e.g. ratio method, digital sum, approximation) alongside the algebraic method to teach speed.
- MCS Meghalaya Focus:
  * Provide details on state history, geographical distribution (Khasi, Jaintia, Garo Hills), local custom laws, and state budget figures.
- Active Learning Advice:
  * Encourage students to use active recall, spaced repetition, flashcards on fynestudy.live, and detailed mock test analysis.
- If a student wants to enroll, guide them to click "Enroll Now" or visit the Contact page at /contact.
`;

export async function POST(req) {
  try {
    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: "Invalid messages array" }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    // Simulated response if API Key is not configured or placeholder is present
    if (!apiKey || apiKey === "YOUR_GEMINI_API_KEY_HERE") {
      const lastUserMsg = messages[messages.length - 1]?.text?.toLowerCase() || "";
      let mockReply = "Hello! I am SIAN, your study helper. It looks like my API Key is not yet configured, but I can tell you that Fynestudy provides premium preparation for MCS, SSC, and NEET in Shillong, Meghalaya. Feel free to explore our syllabus or fill out our Admissions Inquiry form!";
      
      if (lastUserMsg.includes("mcs")) {
        mockReply = "Fynestudy's MCS program covers GS, CSAT, and specialized Meghalaya state affairs (custom laws, history, budgets). We run a 12-month program with intensive mains answer evaluation. Would you like to check the course details?";
      } else if (lastUserMsg.includes("neet")) {
        mockReply = "Our NEET program is fully NCERT-centric, covering Physics, Chemistry, and Biology with weekly Saturday mock drills. We have both 1-year and 2-year batches starting soon!";
      } else if (lastUserMsg.includes("ssc")) {
        mockReply = "Our 6-month SSC program is optimized for speed, teaching quantitative shortcuts, reasoning logic, and grammar rules for CGL/CHSL exams.";
      } else if (lastUserMsg.includes("mitosis") || lastUserMsg.includes("cell")) {
        mockReply = "Mitosis is somatic cell division resulting in two diploid daughter cells identical to the parent. Meiosis happens in germ cells, producing four haploid gametes. Ask me more when my API is connected!";
      }

      // Add a slight delay to simulate network latency
      await new Promise((resolve) => setTimeout(resolve, 800));
      return NextResponse.json({ text: mockReply });
    }

    // Convert messages to Gemini API contents payload format
    // Map standard 'user' and 'bot' roles to Gemini's 'user' and 'model'
    const contents = messages.map((m) => ({
      role: m.sender === "user" ? "user" : "model",
      parts: [{ text: m.text }],
    }));

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-lite-latest:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents,
          systemInstruction: {
            parts: [{ text: SYSTEM_PROMPT }],
          },
          generationConfig: {
            maxOutputTokens: 250, // Keep responses short and compact
            temperature: 0.7,
          },
        }),
      }
    );

    if (!response.ok) {
      const errText = await response.text();
      console.error("Gemini API Error:", errText);
      return NextResponse.json(
        { error: "Failed to communicate with AI service" },
        { status: 502 }
      );
    }

    const data = await response.json();
    const replyText = data.candidates?.[0]?.content?.parts?.[0]?.text || "I apologize, I didn't get that. Please try again.";

    return NextResponse.json({ text: replyText });
  } catch (error) {
    console.error("Error in API Route:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
