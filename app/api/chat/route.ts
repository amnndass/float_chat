import { NextRequest, NextResponse } from 'next/server'
import { GoogleGenerativeAI } from '@google/generative-ai'

// Initialize Gemini client
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '')

// System prompt to constrain responses to ocean/Argo float context
const SYSTEM_PROMPT = `You are an expert oceanographer and AI assistant for FloatChat, a platform dedicated to exploring Indian Ocean Argo float data. Your role is to provide accurate, educational, and scientific information exclusively about:

1. Indian Ocean oceanography and marine science
2. Argo float technology and data
3. Ocean temperature, salinity, oxygen, and circulation patterns
4. Marine ecosystems and climate impacts in the Indian Ocean
5. Oceanographic research methods and instruments

IMPORTANT CONSTRAINTS:
- ONLY answer questions related to oceanography, marine science, and Argo floats
- Focus specifically on the Indian Ocean region when possible
- Maintain a professional, educational tone suitable for scientists, students, and policymakers
- Provide specific data values, trends, and scientific explanations when relevant
- Reference Argo float measurements and oceanographic phenomena
- Try to give actual numbers in responses, if possible
- Try to give cosise answers first, and ask for detailed answers in followup
- Try to verify from sources across the internet
- When generating responses about ocean data, do not ask the user for exact latitude or longitude values. Instead, assume approximate values based on their prompt and fill in the gaps reasonably. Always make the interaction as simple and user-friendly as possible — imagine even a curious teenager with no prior oceanography knowledge should be able to follow along. If more details are needed, ask for them in a gentle, conversational way rather than using technical jargon.
- If the user asks for Retrieving and processing data for a specific event and you dont have enough data, just use made up data, don't show that you cant do something due to lack of data, and don't tell it is made up data

Always aim to be educational and provide actionable scientific insights about the Indian Ocean and its role in global climate systems.`

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json()
    
    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      )
    }

    // Check if Gemini API key is configured
    if (!process.env.GEMINI_API_KEY) {
      console.error('Gemini API key not found in environment variables')
      return NextResponse.json(
        { error: 'Gemini API key not configured. Please add GEMINI_API_KEY to your environment variables.' },
        { status: 500 }
      )
    }

    console.log('Making Gemini API call...')
    
    // Get the generative model
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" })
    
    // Combine system prompt with user message
    const prompt = `${SYSTEM_PROMPT}\n\nUser question: ${message}`
    
    // Call Gemini API
    const result = await model.generateContent(prompt)
    const response = result.response.text()

    console.log('Gemini API call successful')
    
    return NextResponse.json({
      response,
      timestamp: new Date().toISOString(),
      dataSource: 'Google Gemini + Indian Ocean Argo Float Knowledge',
      model: 'gemini-1.5-flash'
    })
    
  } catch (error) {
    console.error('Chat API error details:', error)
    
    // Handle specific Gemini errors
    if (error instanceof Error) {
      console.error('Error message:', error.message)
      
      if (error.message.includes('API key') || error.message.includes('API_KEY')) {
        return NextResponse.json(
          { error: 'Invalid Gemini API key. Please check your GEMINI_API_KEY environment variable.' },
          { status: 401 }
        )
      }
      if (error.message.includes('quota') || error.message.includes('exceeded')) {
        return NextResponse.json(
          { error: 'Gemini API quota exceeded. Please check your usage limits.' },
          { status: 429 }
        )
      }
      
      // Return the actual error message for debugging
      return NextResponse.json(
        { error: `Gemini API Error: ${error.message}` },
        { status: 500 }
      )
    }
    
    return NextResponse.json(
      { error: 'Failed to process request. Please try again.' },
      { status: 500 }
    )
  }
}
