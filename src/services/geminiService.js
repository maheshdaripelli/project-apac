import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

const genAI = new GoogleGenerativeAI(API_KEY);

export const generateCommunitySolution = async (data) => {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    const prompt = `
You are an expert Smart City AI Assistant.

Analyze the following community issue and provide a professional response.

Issue Title:
${data.title}

Category:
${data.category}

Location:
${data.location}

Description:
${data.description}

Return the response in this format only:

Issue Summary:
...

Priority:
Low / Medium / High

Possible Causes:
- ...

Recommended Actions:
- ...
- ...
- ...

Estimated Resolution Time:
...

Departments Responsible:
...

Preventive Measures:
- ...
- ...
- ...

Citizen Advice:
...
`;

    const result = await model.generateContent(prompt);

    return result.response.text();
  } catch (error) {
    console.error(error);

    return "Unable to generate AI response.";
  }
};
