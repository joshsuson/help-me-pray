'use server'

import openai from "@/config/openai";

type ActionState = {
    prayer: string | null;
    error: string | null;
}

export const getResponse = async (_: ActionState | null, formData: FormData): Promise<ActionState> => {
    const prayerRequest = formData.get('prayerRequest') as string;
    const inspiration = formData.get('inspiration') as string;
    const denomination = formData.get('denomination') as string;
    const churchFather = formData.get('churchFather') as string;
    const prayerLength = formData.get('prayerLength') as string;

    if (!prayerRequest?.trim()) {
        return {prayer: null, error: 'Prayer request is required'};
    }

    if (!denomination && !churchFather) {
        return {prayer: null, error: 'Please select a denomination or church father'};
    }
    let input = "I'm wanting to pray but I don't know what to say. Could you write a prayer for me regarding: " + prayerRequest + "."

    if (inspiration === 'denomination') {
        input += " Write in the style of an " + denomination + " prayer."
    }

    if (inspiration === 'churchFather') {
        input += " Write the prayer in the style of " + churchFather + "'s prayer."
    }

    if (prayerLength === 'short') {
        input += " Make the prayer short and sweet. Between 3 and 5 sentences."
    }

    try {
        const response = await openai.responses.create({
            model: 'gpt-5-nano-2025-08-07',
            instructions: 'You are a Christian Bible Scholar. You believe everything the Christian Bible says is true. Every response should make sense within a Christian worldview. Do not include any prequalifer or follow up questions in your response. Response should just be the prayer.',
            input,
        })

        return {prayer: response.output_text, error: null};
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
        console.error('OpenAI API Error:', error);

        if (error?.status === 401) {
            return {prayer: null, error: 'Authentication error. Please check API key configuration.'};
        } else if (error?.status === 429) {
            return {prayer: null, error: 'Rate limit exceeded. Please try again in a moment.'};
        } else if (error?.status === 500 || error?.status === 503) {
            return {prayer: null, error: 'OpenAI service is temporarily unavailable. Please try again later.'};
        } else {
            return {prayer: null, error: 'An error occurred while generating your prayer. Please try again.'};
        }
    }
}