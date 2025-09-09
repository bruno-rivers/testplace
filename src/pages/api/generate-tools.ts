import type { APIRoute } from "astro";
import { generateText } from "../../lib/gemini";

export const POST: APIRoute = async ({ request }) => {
  const { prompt } = await request.json();

  if (!prompt) {
    return new Response(
      JSON.stringify({
        error: "O prompt é obrigatório",
      }),
      { status: 400 }
    );
  }

  try {
    const generatedText = await generateText(prompt);
    return new Response(
      JSON.stringify({
        text: generatedText,
      }),
      { status: 200 }
    );
  } catch (error) {
    console.error(error);
    return new Response(
      JSON.stringify({
        error: "Falha ao gerar o texto",
      }),
      { status: 500 }
    );
  }
};
