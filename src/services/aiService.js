import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENROUTER_API_KEY || '',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export async function generateMoodRadio(mood) {
  try {
    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are a music curator AI. Generate a list of 8 tracks that match the given mood. Return only a JSON array of objects with id, title, artist, album, duration, and genre properties. Make the tracks realistic but can be fictional."
        },
        {
          role: "user",
          content: `Generate 8 tracks for a ${mood} mood radio station. The tracks should perfectly match the ${mood} vibe.`
        }
      ],
    });

    const content = completion.choices[0].message.content;
    const tracks = JSON.parse(content);
    
    return tracks.map((track, index) => ({
      ...track,
      id: Date.now() + index,
      coverArt: `https://picsum.photos/300/300?random=${Date.now() + index}`,
      genre: mood,
    }));
  } catch (error) {
    console.error('AI service error:', error);
    // Fallback to mock data
    return Array.from({ length: 8 }, (_, i) => ({
      id: Date.now() + i,
      title: `${mood.charAt(0).toUpperCase() + mood.slice(1)} Track ${i + 1}`,
      artist: `Artist ${i + 1}`,
      album: `${mood} Album`,
      duration: `${Math.floor(Math.random() * 3) + 2}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}`,
      coverArt: `https://picsum.photos/300/300?random=${Date.now() + i}`,
      genre: mood,
    }));
  }
}