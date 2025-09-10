import { GoogleGenAI, Type } from "@google/genai";
import { Movie, AiRecommendation } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const getMovieVibeCheck = async (movie: Movie): Promise<string> => {
  try {
    const prompt = `Give me a fun, short 'vibe check' summary (no more than 50 words) for a movie called '${movie.title}' which is a ${movie.genres.join(', ')} film. Describe it in a catchy and modern tone, like you're recommending it to a friend.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        temperature: 0.8,
        maxOutputTokens: 100,
        thinkingConfig: { thinkingBudget: 50 },
      }
    });
    
    return response.text.trim();
  } catch (error) {
    console.error("Error generating movie vibe check:", error);
    return "Could not generate a vibe check at this time. Please try again later.";
  }
};

export const getAiMovieSuggestion = async (movies: Movie[]): Promise<AiRecommendation> => {
  try {
    const movieList = movies.map(m => `${m.title} (${m.genres.join('/')})`).join(', ');
    const prompt = `From the following list of movies: ${movieList}. Please recommend just one movie for someone who loves exciting and visually stunning films. Provide the movie title and a short, compelling reason (under 25 words) why they should watch it.`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: {
              type: Type.STRING,
              description: 'The exact title of the recommended movie from the list provided.'
            },
            reason: {
              type: Type.STRING,
              description: 'A short, compelling reason to watch the movie.'
            }
          },
          required: ['title', 'reason']
        },
        temperature: 0.9,
      }
    });

    const jsonText = response.text.trim();
    const parsed = JSON.parse(jsonText);
    
    if (movies.some(m => m.title === parsed.title)) {
      return parsed as AiRecommendation;
    } else {
      return { title: movies[0].title, reason: "Our AI is feeling creative! It recommended something not on our list, but we think you'll love this blockbuster." };
    }

  } catch (error) {
    console.error("Error generating AI movie suggestion:", error);
    const fallbackMovie = movies[Math.floor(Math.random() * movies.length)];
    return {
      title: fallbackMovie.title,
      reason: "Our AI is taking a short break. In the meantime, why not check out this fantastic film? It's a crowd-pleaser!"
    };
  }
};
