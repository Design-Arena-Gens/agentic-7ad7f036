# SAP MM Ticket Solver

AI-powered solution for analyzing and solving SAP MM (Materials Management) tickets. Upload a screenshot of your SAP ticket and receive instant step-by-step solutions.

## Live Demo

🚀 **[https://agentic-7ad7f036.vercel.app](https://agentic-7ad7f036.vercel.app)**

## Features

- **Image Upload**: Upload SAP MM ticket screenshots (PNG, JPG, JPEG)
- **AI Analysis**: Powered by Claude 3.5 Sonnet for accurate ticket analysis
- **Step-by-Step Solutions**: Detailed instructions with SAP transaction codes
- **Beautiful UI**: Modern, responsive interface built with Next.js and Tailwind CSS
- **Real-time Processing**: Instant analysis and solution generation

## SAP MM Areas Covered

- Purchase Orders (ME21N, ME22N, ME23N)
- Material Master (MM01, MM02, MM03)
- Goods Receipt (MIGO)
- Invoice Verification (MIRO)
- Vendor Master (XK01, XK02, XK03)
- Inventory Management
- Physical Inventory (MI01, MI02, MI03)
- Stock Overview (MMBE)
- Reservation (MB21, MB22, MB23)
- Source List (ME01, ME02, ME03)

## Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd sap-mm-ticket-solver
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   Create a `.env.local` file:
   ```
   ANTHROPIC_API_KEY=your_anthropic_api_key_here
   ```

4. **Run locally**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000)

## Deployment

Deployed on Vercel with automatic builds and deployments.

```bash
vercel deploy --prod
```

## How It Works

1. Upload a screenshot of your SAP MM ticket
2. The image is sent to Claude AI for analysis
3. Claude identifies the issue type and provides:
   - Ticket classification
   - Problem summary
   - Step-by-step solution with transaction codes
   - Additional notes and best practices

## Technology Stack

- **Framework**: Next.js 14
- **UI**: React, Tailwind CSS
- **AI**: Anthropic Claude 3.5 Sonnet
- **Deployment**: Vercel
- **Language**: TypeScript

## License

MIT
