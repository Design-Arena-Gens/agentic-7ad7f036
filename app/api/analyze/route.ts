import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
});

interface Step {
  step: number;
  title: string;
  description: string;
  transaction?: string;
}

interface Solution {
  ticketType: string;
  summary: string;
  steps: Step[];
  additionalNotes?: string;
}

export async function POST(request: NextRequest) {
  try {
    const { image } = await request.json();

    if (!image) {
      return NextResponse.json(
        { error: 'No image provided' },
        { status: 400 }
      );
    }

    // Extract base64 data and media type
    const matches = image.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
    if (!matches || matches.length !== 3) {
      return NextResponse.json(
        { error: 'Invalid image format' },
        { status: 400 }
      );
    }

    const mediaType = matches[1];
    const base64Data = matches[2];

    const message = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 4096,
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'image',
              source: {
                type: 'base64',
                media_type: mediaType as 'image/jpeg' | 'image/png' | 'image/gif' | 'image/webp',
                data: base64Data,
              },
            },
            {
              type: 'text',
              text: `You are an expert SAP MM (Materials Management) consultant. Analyze this ticket image and provide a comprehensive step-by-step solution.

Please analyze the ticket and provide your response in the following JSON format:

{
  "ticketType": "Brief description of the issue type (e.g., 'Purchase Order Error', 'Material Master Issue', 'Goods Receipt Problem')",
  "summary": "A clear summary of the problem identified in the ticket",
  "steps": [
    {
      "step": 1,
      "title": "Step title",
      "description": "Detailed description of what to do",
      "transaction": "SAP transaction code if applicable (e.g., ME21N, MM01)"
    }
  ],
  "additionalNotes": "Any important notes, warnings, or best practices"
}

Common SAP MM areas to consider:
- Purchase Orders (ME21N, ME22N, ME23N)
- Material Master (MM01, MM02, MM03)
- Goods Receipt (MIGO)
- Invoice Verification (MIRO)
- Vendor Master (XK01, XK02, XK03)
- Inventory Management (MI01-MI09)
- Physical Inventory (MI01, MI02, MI03)
- Stock Overview (MMBE)
- Reservation (MB21, MB22, MB23)
- Source List (ME01, ME02, ME03)

Provide clear, actionable steps that an SAP user can follow. Be specific about which fields to check, what values to enter, and any authorizations needed.

Return ONLY the JSON response, no additional text.`,
            },
          ],
        },
      ],
    });

    const responseText = message.content[0].type === 'text' ? message.content[0].text : '';

    // Extract JSON from the response
    let jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      // If no JSON found, create a structured response
      const solution: Solution = {
        ticketType: 'SAP MM Ticket',
        summary: 'Unable to parse the ticket image. Please ensure the image is clear and contains ticket information.',
        steps: [
          {
            step: 1,
            title: 'Verify Ticket Details',
            description: 'Please upload a clearer image of the ticket or provide more details about the issue.',
          },
        ],
        additionalNotes: 'If the issue persists, please contact your SAP administrator.',
      };
      return NextResponse.json({ solution });
    }

    const solution: Solution = JSON.parse(jsonMatch[0]);

    return NextResponse.json({ solution });
  } catch (error) {
    console.error('Error analyzing ticket:', error);
    return NextResponse.json(
      { error: 'Failed to analyze ticket. Please try again.' },
      { status: 500 }
    );
  }
}
