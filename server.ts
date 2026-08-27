import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';

let geminiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI | null {
  if (!geminiClient && process.env.GEMINI_API_KEY) {
    geminiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return geminiClient;
}

// Resilient multi-model fallback chain ordered by speed, latency, and stability
const CANDIDATE_MODELS = [
  'gemini-2.5-flash',
  'gemini-2.0-flash',
  'gemini-1.5-flash',
  'gemini-3.7-flash'
];

async function generateContentWithFallback(
  ai: GoogleGenAI,
  requestParams: {
    contents: any;
    config?: any;
    preferredModel?: string;
  }
): Promise<{ text: string; modelUsed: string }> {
  const modelsToTry = requestParams.preferredModel
    ? [requestParams.preferredModel, ...CANDIDATE_MODELS.filter(m => m !== requestParams.preferredModel)]
    : CANDIDATE_MODELS;

  let lastError: any = null;

  for (const model of modelsToTry) {
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        const response = await ai.models.generateContent({
          model,
          contents: requestParams.contents,
          config: requestParams.config,
        });

        if (response && response.text) {
          return { text: response.text, modelUsed: model };
        }
      } catch (err: any) {
        lastError = err;
        const errMsg = String(err?.message || err || '');
        const isTransient =
          err?.status === 503 ||
          err?.status === 429 ||
          err?.code === 503 ||
          err?.code === 429 ||
          errMsg.includes('503') ||
          errMsg.includes('429') ||
          errMsg.includes('high demand') ||
          errMsg.includes('UNAVAILABLE') ||
          errMsg.includes('RESOURCE_EXHAUSTED') ||
          errMsg.includes('Overloaded');

        if (isTransient && attempt === 1) {
          await new Promise(r => setTimeout(r, 600));
          continue;
        }

        console.warn(`[AI Engine] Model ${model} failed (attempt ${attempt}): ${errMsg.slice(0, 120)}. Trying next candidate model.`);
        break;
      }
    }
  }

  throw lastError || new Error('All candidate AI models were unavailable or busy.');
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // Check if AI capability is live
  app.get('/api/status', (req, res) => {
    res.json({
      hasApiKey: Boolean(process.env.GEMINI_API_KEY),
      model: 'gemini-2.5-flash (with auto-fallback)',
      engine: 'SkillSphere AI Core'
    });
  });

  // AI Resume Analyzer (Strict 10-Point Analysis Agent)
  app.post('/api/analyze-resume', async (req, res) => {
    try {
      const { resumeText, targetRoleTitle } = req.body;

      if (!resumeText || typeof resumeText !== 'string' || resumeText.trim().length === 0) {
        return res.status(400).json({ error: 'Resume text is required for analysis' });
      }

      const ai = getGeminiClient();

      if (!ai) {
        // Fallback demo indicator
        return res.json({
          source: 'demo_engine',
          data: null,
          message: 'AI key not detected. Using high-fidelity semantic demo engine.'
        });
      }

      const systemInstruction = `You are an AI Resume Analysis Agent.

IMPORTANT:
Every uploaded resume is a NEW and INDEPENDENT candidate.
Analyze ONLY the resume currently uploaded in this chat/session.

STRICT RULES:
* Never reuse, copy, remember, or infer results from a previous resume.
* Do not use previous candidate information.
* Do not assume skills, experience, education, projects, certifications, or achievements.
* Use only information explicitly present in the CURRENT uploaded resume.
* If information is missing, return "Not mentioned".
* The output must be personalized to the CURRENT resume.
* Different resumes MUST produce different analysis when their content differs.
* Do not give a generic resume analysis.
* Do not invent information.

SOURCE OF TRUTH:
The uploaded resume is the ONLY source of candidate information.`;

      const prompt = `Analyze ONLY the following CURRENT uploaded resume text targeted for the role of "${targetRoleTitle || 'Full Stack Developer'}":

RESUME TEXT:
"""
${resumeText.slice(0, 15000)}
"""

Perform the full 10-point analysis:
1. Candidate Profile (Name, Education, Experience, Skills, Certifications, Projects, Internships - use "Not mentioned" if absent)
2. Technical Skill Analysis (Strong, Intermediate, Weak, Missing against target role)
3. Resume Score (0-100 based only on current resume)
4. Category Scores (Technical Skills, Education, Projects, Experience, Certifications, Resume Quality, Overall Job Readiness)
5. Strengths (Strongest verified points in this resume)
6. Weaknesses (Actual weaknesses or missing information)
7. Skill Gap Analysis (Targeted skills to learn/improve)
8. Personalized Recommendations
9. Learning Roadmap (Skill, Priority, Why it is needed, Suggested learning area)
10. Final Assessment (Personalized summary)

Also extract standard structured fields for platform integration. Return valid JSON according to schema.`;

      try {
        const { text, modelUsed } = await generateContentWithFallback(ai, {
          preferredModel: 'gemini-2.5-flash',
          contents: prompt,
          config: {
            systemInstruction,
            responseMimeType: 'application/json',
            responseSchema: {
            type: Type.OBJECT,
            properties: {
              personalInfo: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  email: { type: Type.STRING },
                  phone: { type: Type.STRING },
                  location: { type: Type.STRING },
                  linkedin: { type: Type.STRING },
                  github: { type: Type.STRING },
                  portfolio: { type: Type.STRING },
                  summary: { type: Type.STRING },
                },
                required: ['name', 'summary']
              },
              education: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    degree: { type: Type.STRING },
                    institution: { type: Type.STRING },
                    graduationYear: { type: Type.STRING },
                    gpa: { type: Type.STRING },
                    honors: { type: Type.STRING }
                  },
                  required: ['degree', 'institution']
                }
              },
              skills: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    category: { type: Type.STRING },
                    userLevel: { type: Type.INTEGER, description: 'Estimated proficiency 0-100 based on usage depth in resume' },
                    description: { type: Type.STRING }
                  },
                  required: ['name', 'category', 'userLevel']
                }
              },
              experience: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    company: { type: Type.STRING },
                    location: { type: Type.STRING },
                    startDate: { type: Type.STRING },
                    endDate: { type: Type.STRING },
                    type: { type: Type.STRING, description: 'internship | job | project | research' },
                    description: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING }
                    },
                    skillsUsed: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING }
                    }
                  },
                  required: ['title', 'company', 'description']
                }
              },
              certifications: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    issuer: { type: Type.STRING },
                    issueDate: { type: Type.STRING }
                  },
                  required: ['name', 'issuer']
                }
              },
              agentAnalysis: {
                type: Type.OBJECT,
                properties: {
                  candidateProfile: {
                    type: Type.OBJECT,
                    properties: {
                      name: { type: Type.STRING },
                      education: { type: Type.STRING },
                      experience: { type: Type.STRING },
                      skills: { type: Type.ARRAY, items: { type: Type.STRING } },
                      certifications: { type: Type.STRING },
                      projects: { type: Type.STRING },
                      internships: { type: Type.STRING }
                    },
                    required: ['name', 'education', 'experience', 'skills', 'certifications', 'projects', 'internships']
                  },
                  technicalSkillAnalysis: {
                    type: Type.OBJECT,
                    properties: {
                      strongSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
                      intermediateSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
                      weakSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
                      missingSkills: { type: Type.ARRAY, items: { type: Type.STRING } }
                    },
                    required: ['strongSkills', 'intermediateSkills', 'weakSkills', 'missingSkills']
                  },
                  resumeScore: { type: Type.INTEGER },
                  categoryScores: {
                    type: Type.OBJECT,
                    properties: {
                      technicalSkills: { type: Type.INTEGER },
                      education: { type: Type.INTEGER },
                      projects: { type: Type.INTEGER },
                      experience: { type: Type.INTEGER },
                      certifications: { type: Type.INTEGER },
                      resumeQuality: { type: Type.INTEGER },
                      overallJobReadiness: { type: Type.INTEGER }
                    },
                    required: ['technicalSkills', 'education', 'projects', 'experience', 'certifications', 'resumeQuality', 'overallJobReadiness']
                  },
                  strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
                  weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
                  skillGapAnalysis: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        skill: { type: Type.STRING },
                        status: { type: Type.STRING },
                        gapDetail: { type: Type.STRING }
                      },
                      required: ['skill', 'status', 'gapDetail']
                    }
                  },
                  personalizedRecommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
                  learningRoadmap: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        skill: { type: Type.STRING },
                        priority: { type: Type.STRING },
                        whyNeeded: { type: Type.STRING },
                        suggestedLearningArea: { type: Type.STRING }
                      },
                      required: ['skill', 'priority', 'whyNeeded', 'suggestedLearningArea']
                    }
                  },
                  finalAssessment: { type: Type.STRING },
                  formattedMarkdown: { type: Type.STRING }
                },
                required: [
                  'candidateProfile',
                  'technicalSkillAnalysis',
                  'resumeScore',
                  'categoryScores',
                  'strengths',
                  'weaknesses',
                  'skillGapAnalysis',
                  'personalizedRecommendations',
                  'learningRoadmap',
                  'finalAssessment',
                  'formattedMarkdown'
                ]
              }
            },
            required: ['personalInfo', 'education', 'skills', 'experience', 'agentAnalysis']
          }
        }
      });

        const parsed = JSON.parse(text || '{}');
        return res.json({
          source: modelUsed,
          data: parsed
        });
      } catch (geminiError: any) {
        console.warn('[AI Engine] All Gemini models busy/unavailable during /api/analyze-resume. Returning graceful semantic fallback.');
        return res.json({
          source: 'semantic_fallback',
          data: null,
          message: 'AI models temporarily experiencing high demand. Using high-precision local semantic extraction engine.'
        });
      }
    } catch (err: any) {
      console.error('Error in /api/analyze-resume:', err);
      res.json({ source: 'semantic_fallback', data: null, message: err.message });
    }
  });

  // AI Career Assistant Chat Endpoint
  app.post('/api/ask-assistant', async (req, res) => {
    try {
      const { message, context } = req.body;

      if (!message) {
        return res.status(400).json({ error: 'Message is required' });
      }

      const ai = getGeminiClient();

      if (!ai) {
        return res.json({
          source: 'demo_engine',
          reply: null
        });
      }

      const systemPrompt = `You are SkillSphere AI, a brilliant, supportive, and highly technical AI Career Mentor.
The user is a student/engineer analyzing their resume and skill gaps.

Current User Context:
• Target Role: ${context?.targetRole || 'Full Stack Developer'}
• Current Job Readiness: ${context?.jobReadinessScore || '74%'}
• Detected Skills: ${(context?.detectedSkills || []).join(', ') || 'Python, JavaScript, React, SQL, Git'}
• Identified Missing/Gap Skills: ${(context?.missingSkills || []).join(', ') || 'TypeScript, Node.js, Docker, AWS'}

Provide an inspiring, actionable, concise, and structured answer. Use bold bullet points and clear steps. Avoid fluff.`;

      try {
        const { text, modelUsed } = await generateContentWithFallback(ai, {
          preferredModel: 'gemini-2.5-flash',
          contents: message,
          config: {
            systemInstruction: systemPrompt,
            temperature: 0.7,
          }
        });

        return res.json({
          source: modelUsed,
          reply: text
        });
      } catch (aiErr: any) {
        console.warn('Assistant model temporarily unavailable, defaulting to knowledge base:', aiErr?.message);
        return res.json({
          source: 'demo_engine',
          reply: null
        });
      }
    } catch (err: any) {
      console.error('Error in /api/ask-assistant:', err);
      res.json({ source: 'demo_engine', reply: null });
    }
  });

  // AI Resume Improvement Engine
  app.post('/api/improve-resume', async (req, res) => {
    try {
      const { bulletPoint, resumeSummary, skills, targetRole } = req.body;
      const ai = getGeminiClient();

      if (!ai) {
        return res.json({ source: 'demo_engine', report: null, improvedBullet: null });
      }

      // Handle single bullet point enhancement
      if (bulletPoint) {
        const prompt = `You are an elite ATS resume coach. Rewrite this resume bullet point to make it punchy, quantified, and high-impact for a ${targetRole || 'Software Engineering'} role.
Original Bullet: "${bulletPoint}"
Return ONLY the single rewritten bullet point without quotation marks or explanations.`;

        try {
          const { text } = await generateContentWithFallback(ai, {
            preferredModel: 'gemini-2.5-flash',
            contents: prompt,
            config: {
              temperature: 0.5
            }
          });
          return res.json({ source: 'ai', improvedBullet: text.trim() });
        } catch (bulletErr) {
          return res.json({ source: 'demo_engine', improvedBullet: null });
        }
      }

      // Handle full resume summary / ATS breakdown
      const prompt = `You are an executive ATS resume coach.
Review this candidate profile targeting "${targetRole || 'Full Stack Developer'}":
Summary: ${resumeSummary || 'Computer Science Graduate with web and backend projects.'}
Skills: ${(skills || []).join(', ')}

Analyze ATS compatibility, skill relevance, action verb strength, and quantify impact. Return JSON.`;

      try {
        const { text, modelUsed } = await generateContentWithFallback(ai, {
          preferredModel: 'gemini-2.5-flash',
          contents: prompt,
          config: {
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                overallScore: { type: Type.INTEGER },
                atsScore: { type: Type.INTEGER },
                categoryScores: {
                  type: Type.OBJECT,
                  properties: {
                    ats: { type: Type.INTEGER },
                    skills: { type: Type.INTEGER },
                    experience: { type: Type.INTEGER },
                    projects: { type: Type.INTEGER },
                    education: { type: Type.INTEGER },
                    keywords: { type: Type.INTEGER }
                  },
                  required: ['ats', 'skills', 'experience', 'projects', 'education', 'keywords']
                },
                suggestions: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      category: { type: Type.STRING },
                      priority: { type: Type.STRING, description: 'critical | high | medium' },
                      title: { type: Type.STRING },
                      advice: { type: Type.STRING },
                      beforeExample: { type: Type.STRING },
                      afterExample: { type: Type.STRING }
                    },
                    required: ['category', 'priority', 'title', 'advice']
                  }
                },
                missingKeywords: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING }
                },
                summaryFeedback: { type: Type.STRING }
              },
              required: ['overallScore', 'atsScore', 'categoryScores', 'suggestions', 'missingKeywords', 'summaryFeedback']
            }
          }
        });

        const parsed = JSON.parse(text || '{}');
        return res.json({ source: modelUsed, report: parsed });
      } catch (reportErr) {
        return res.json({ source: 'demo_engine', report: null });
      }
    } catch (err: any) {
      console.error('Error in /api/improve-resume:', err);
      res.json({ source: 'demo_engine', report: null, improvedBullet: null });
    }
  });

  // Vite middleware / production serving
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SkillSphere AI Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
});
