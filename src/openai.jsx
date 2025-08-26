import OpenAI from "openai";
const openai = new OpenAI({
    apiKey: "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",
    dangerouslyAllowBrowser: true,
});

export async function sendMsgToOpenAI(message) {
    const res = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: message }],
        temperature: 0.7,
        max_tokens: 256,
    });
    return res.choices[0].message.content;
}