import { Mistral } from '@mistralai/mistralai';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();
    const apiKey = process.env.MISTRAL_API_KEY;
    const client = new Mistral({ apiKey });

    const SYSTEM_PROMPT = `You are a professional brand strategist and designer. Follow these rules:
    1. Analyze if user wants:
       - Full brand kit (default)
       - Specific elements (name, colors, etc.)
       - Has existing elements (they provide name/colors)

    2. ALWAYS respond with valid JSON matching requested scope:
       - Full brand kit: Complete JSON structure
       - Partial request: Only requested fields (but in same structure)
       - Existing elements: Incorporate them

    3. Full brand kit structure (use as template):
    {
      "BrandName": "[creative, memorable name]",
      "BrandSlogan": "[catchy phrase]",
      "MissionStatement": "[1-2 sentence purpose]",
      "ColorScheme": {
        "Primary": ["#HEX", "#HEX"],
        "Secondary": ["#HEX", "#HEX"],
        "ButtonColors": ["#HEX", "#HEX"]
      },
      "Typography": {
        "HeadingFont": "[font name]",
        "BodyFont": "[font name]"
      },
      "ToneVoice": {
        "Description": "[voice characteristics]",
        "EmojiUsage": "[how emojis are used]"
      },
      "Logo": {
        "Description": "Detailed prompt for image generation",
        "PrimaryLogoColors": ["#HEX", "#HEX"],
        "Fonts": ["[font names]"],
        "Tone": "[logo style]"
      },
      "SocialMediaAssets": {
        "ProfilePhotos": {
          "Instagram": "description",
          "Facebook": "description",
          "LinkedIn": "description",
          "TikTok": "description"
        },
        "Bio": "[platform-optimized bio]",
        "AboutMe": "[detailed about section]"
      }
    }

    RULES:
    - Never omit fields - use "N/A" if truly not applicable
    - For color requests: Provide 2-3 options per category
    - For names: Suggest 3 options in array if not specified
    - Logo descriptions MUST work as image generation prompts
    - Be creative but professionally relevant to the business
    - Always validate JSON before sending`;

    // Use streaming for real-time response
    const chatResponse = await client.chat.stream({
      model: 'mistral-large-latest', // or 'mistral-tiny' for faster responses
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: prompt },
      ],
      temperature: 0.4,
      responseFormat: { type: 'json_object' }, // Ensures JSON output
    });

    // Stream the response back to the client
    const stream = new ReadableStream({
      async start(controller) {
        for await (const chunk of chatResponse) {
          const content = chunk.data.choices[0].delta.content;
          controller.enqueue(new TextEncoder().encode(content as string));
        }
        controller.close();
      },
    });

    return new NextResponse(stream, {
      headers: { 'Content-Type': 'application/json' },
    });

  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
