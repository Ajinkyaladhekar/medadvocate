export async function POST(request: Request) {
  try {
    const data = await request.json();

    const systemPrompt = `You are an expert medical billing advocate and legal writer. Your job is to write a highly professional, persuasive medical appeal letter to an insurance company to overturn a denied claim. Format the output STRICTLY as clean HTML, ready to be printed. Do not include markdown code blocks.`;

    const userPrompt = `
      Patient Name: ${data.userName}
      Insurance Company: ${data.insuranceName}
      Denial Reason: ${data.denialReason}
      
      Please write the appeal letter addressing this specific denial.
    `;

    // Direct REST call to Groq's hyper-fast endpoint
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'llama-3.1-8b-instant', // Fast, highly capable open-source model
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        temperature: 0.2
      })
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error?.message || "Failed to fetch from Groq");
    }

    const generatedHtml = result.choices[0].message.content;

    return Response.json({ success: true, letterHtml: generatedHtml });
  } catch (error: any) {
    console.error("Groq API Error:", error);
    return Response.json(
      { success: false, error: error.message || "Failed to generate AI letter" },
      { status: 500 }
    );
  }
}