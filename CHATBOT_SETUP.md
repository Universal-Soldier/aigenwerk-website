# Chatbot Setup Guide

The Aigenwerk website now includes an AI-powered chatbot that helps visitors with questions about KI, your services, and how KI can help their business.

## Features

✅ **Claude API Integration** - Powered by Claude 3.5 Sonnet for high-quality, helpful responses
✅ **Conversational Interface** - Users can have natural conversations with the chatbot
✅ **Message History** - Maintains conversation context across multiple messages
✅ **Mobile Responsive** - Works perfectly on desktop and mobile devices
✅ **Beautiful UI** - Minimalist design matching Aigenwerk's aesthetic
✅ **Always Helpful** - Pre-trained with knowledge about Aigenwerk's services and KI concepts
✅ **Easy to Close** - Can be minimized to a floating button

## How to Enable the Chatbot

### Step 1: Get an Anthropic API Key

1. Go to https://console.anthropic.com/
2. Sign up or log in to your account
3. Navigate to "API Keys" in the left sidebar
4. Click "Create Key"
5. Copy your API key (it starts with `sk-ant-`)

### Step 2: Add API Key to Your Environment

1. Open `.env.local` in the root of the project:
   ```
   ANTHROPIC_API_KEY=sk-ant-YOUR_API_KEY_HERE
   ```

2. Replace `YOUR_API_KEY_HERE` with your actual API key

### Step 3: Restart the Development Server

The chatbot will automatically work once the environment variable is set.

```bash
# Kill current server
pkill -f "next dev"

# Restart
npm run dev
```

Visit http://localhost:3001 and you'll see the chatbot in the bottom-right corner!

## How the Chatbot Works

### What It Does

- **Answers Questions** - Responds to questions about KI, Aigenwerk's services, and implementation
- **Provides Guidance** - Helps visitors understand how KI can help their business
- **Maintains Context** - Remembers the conversation history for natural, flowing dialogue
- **Invites Next Steps** - Encourages visitors to fill out the contact form for deeper engagement

### System Instructions

The chatbot is pre-trained with:
- Information about Aigenwerk's 4 core services
- KI basics and practical applications for SMEs
- ROI and business value information
- Professional yet friendly tone
- Practical, actionable guidance

### Conversation Starters

Users can ask about:
- "Was ist KI?"
- "Wie kann KI meinem Unternehmen helfen?"
- "Was kostet KI-Implementierung?"
- "Erzähl mir von der KI-Bereitschafts-Analyse"
- "Wie funktioniert euer KI-Strategie-Sprint?"
- "Ist KI sicher?"
- "Brauche ich technisches Wissen, um KI zu nutzen?"

## Technical Details

### API Endpoint

**Route**: `/api/chat`
**Method**: POST
**Request Body**:
```json
{
  "messages": [
    { "role": "user", "content": "..." },
    { "role": "assistant", "content": "..." }
  ]
}
```

**Response**:
```json
{
  "message": "Assistant's response here..."
}
```

### Model Used

- **Model**: Claude 3.5 Sonnet (claude-3-5-sonnet-20241022)
- **Max Tokens**: 1024 (per response)
- **Language**: German (Deutsch) with English support

### File Structure

```
components/Chatbot.tsx          # Chatbot UI component
app/api/chat/route.ts           # API endpoint for chat
.env.local                       # Environment variables (add API key here)
.env.example                     # Example environment setup
```

## Customization

### Change the System Prompt

Edit `app/api/chat/route.ts` and modify the `systemPrompt` variable to change how the chatbot behaves:

```typescript
const systemPrompt = `Du bist ein hilfreicher KI-Assistent für Aigenwerk...`
```

### Customize Welcome Message

Edit `components/Chatbot.tsx` and modify the initial message:

```typescript
const [messages, setMessages] = useState<Message[]>([
  {
    role: 'assistant',
    content: 'Your custom welcome message here...',
    timestamp: new Date(),
  },
])
```

### Adjust Chatbot Position

The chatbot appears in the bottom-right corner. To change:
- Edit the `fixed bottom-6 right-6` classes in `components/Chatbot.tsx`
- Options: `bottom-6`, `top-6`, `left-6`, `right-6` (adjust as needed)

### Change Colors

The chatbot uses your existing color scheme. To customize:
- User messages: `bg-accent` (currently Sky Blue)
- Assistant messages: `bg-white border-gray-200`
- Header: `from-primary to-primary-light`

## Testing

### Quick Test

1. With the dev server running, go to http://localhost:3001
2. Look for the floating chat button in the bottom-right
3. Click to open the chatbot
4. Ask: "Was ist KI?" (What is AI?)
5. You should get a helpful response

### Troubleshooting

**Chatbot doesn't respond:**
- Check if `ANTHROPIC_API_KEY` is set in `.env.local`
- Check browser console for errors (F12 → Console)
- Verify the API key is correct
- Check that the key has access to Claude 3.5 Sonnet model

**"API key not configured" error:**
- Make sure `.env.local` has `ANTHROPIC_API_KEY=sk-ant-...`
- Restart the dev server after adding the key
- Check that there are no typos in the API key

**Slow responses:**
- This is normal - Claude takes a moment to think
- Add a loading indicator (already implemented - 3 bouncing dots)
- Consider adding a "thinking..." message to set expectations

## Pricing

Claude API is pay-as-you-go:
- Pricing varies based on input/output tokens
- Check Anthropic's pricing page: https://www.anthropic.com/pricing
- For a small website, costs are typically very low

## Best Practices

1. **Monitor API Usage** - Check your Anthropic console to track usage
2. **Set Rate Limits** - If needed, you can add rate limiting to prevent abuse
3. **Log Conversations** - Consider logging important conversations for training
4. **Update System Prompt** - Regularly refresh the chatbot's knowledge
5. **Gather Feedback** - Ask users how helpful the chatbot was

## Next Steps

After enabling the chatbot:

1. ✅ Test thoroughly with different questions
2. ✅ Gather user feedback
3. ✅ Monitor API costs
4. ✅ Consider adding analytics tracking
5. ✅ Plan for scaling if usage grows

## Support

For issues:
- Check Anthropic documentation: https://docs.anthropic.com/
- Review Claude's capabilities: https://www.anthropic.com/claude
- Contact Aigenwerk support for implementation help

---

**Status**: Chatbot is ready to deploy! ✅
**Last Updated**: October 21, 2025
