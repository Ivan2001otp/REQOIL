import type { Project } from '../../lib/types'

export const AI_RECEPTIONIST_PROJECT: Project = {
  id: 'ai-voice-agent',
  title: 'AI Receptionist',
  kind: 'Client Project',
  discipline: 'AI Engineering',
  client: 'Medical Clinic (Confidential)',
  description:
    'An AI-powered voice agent that answers patient calls, handles enquiries, and books appointments for a medical clinic—during peak hours and beyond business hours.',
  // Keep only the labels that accurately reflect the delivered project.
  tags: ['AI Voice Agent', 'Conversational AI', 'Voice Automation', 'Healthcare', 'Appointment Booking'],
  // No screenshots for this project, so the pages show the abstract voice visual instead.
  caseStudy: {
    slug: 'ai-receptionist',
    headline: 'A voice agent for patient calls and appointment bookings',
    summary:
      'An AI-powered voice agent that answers patient calls, handles enquiries, and books appointments for a medical clinic—during peak hours and beyond business hours.',
    meta: [
      { label: 'Client', value: 'Medical Clinic (Confidential)' },
      { label: 'Engagement', value: 'Client Project' },
      { label: 'Discipline', value: 'AI Engineering' },
      { label: 'Focus', value: 'AI Voice Agent' },
    ],
    sections: [
      {
        id: 'challenge',
        nav: 'The Challenge',
        title: 'The Challenge',
        blocks: [
          {
            type: 'paragraph',
            text: 'A medical clinic was struggling to keep up with patient calls during peak hours. With receptionists handling one call at a time, many patient queries went unanswered, contributing to a reported patient churn rate of 10–12%. After-hours calls were also missed, resulting in lost appointments and business opportunities.',
          },
        ],
      },
      {
        id: 'solution',
        nav: 'The Solution',
        title: 'The Solution',
        blocks: [
          {
            type: 'paragraph',
            text: 'Engineered an AI-powered voice agent to handle inbound and outbound calls, answer patient queries, and book appointments. It can manage multiple calls simultaneously, assist reception staff during peak hours, and handle patient enquiries beyond business hours—all through natural, human-like conversations.',
          },
        ],
      },
      {
        id: 'engineering',
        nav: 'Engineering',
        title: 'Engineering & Technology',
        blocks: [
          { type: 'paragraph', text: 'Built using:' },
          {
            type: 'list',
            items: [
              { name: 'LiveKit', text: 'Real-time voice infrastructure' },
              { name: 'Vobiz AI', text: 'Voice calling' },
              { name: 'Sarvam AI', text: 'Text-to-speech (TTS)' },
              { name: 'Cartesia', text: 'Speech-to-text (STT)' },
              { name: 'OpenAI', text: 'Large language model (LLM)' },
            ],
          },
        ],
      },
      {
        id: 'outcome',
        nav: 'Outcome',
        title: 'Outcome',
        blocks: [
          {
            type: 'list',
            items: [
              { text: 'Enabled simultaneous handling of multiple patient calls.' },
              { text: 'Extended call coverage beyond regular business hours.' },
              { text: "Reduced the receptionist's workload during peak hours." },
              { text: 'Created an additional channel for patient enquiries and appointment bookings.' },
              { text: 'Helped the clinic capture opportunities that might otherwise have been missed.' },
            ],
          },
        ],
      },
    ],
    gallery: [],
    cta: {
      title: 'Missing Calls at Your Business?',
      paragraphs: ['Tell us about the calls, enquiries, and bookings your team handles today.'],
      button: 'Discuss a Similar Project',
    },
  },
}
