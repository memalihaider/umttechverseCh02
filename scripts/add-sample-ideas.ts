// Script to add sample Business Innovation ideas
import { supabase } from '../lib/supabase'

const sampleIdeas = [
  {
    title: 'AI-Powered Study Companion',
    description: 'Build an intelligent study assistant that adapts to student learning patterns and provides personalized recommendations.',
    category: 'AI & Education',
    difficulty: 'Intermediate',
    tech_stack: ['React', 'Python', 'TensorFlow', 'FastAPI'],
    mentor_available: true,
    max_teams: 5
  },
  {
    title: 'Sustainable Fashion Marketplace',
    description: 'Create a platform connecting eco-conscious consumers with sustainable fashion brands and upcycled clothing.',
    category: 'E-commerce & Social Impact',
    difficulty: 'Advanced',
    tech_stack: ['Next.js', 'Stripe', 'PostgreSQL', 'AWS'],
    mentor_available: true,
    max_teams: 5
  },
  {
    title: 'Mental Health Tracker',
    description: 'Develop a comprehensive mental health monitoring app with mood tracking, journaling, and professional recommendations.',
    category: 'Health & Wellness',
    difficulty: 'Intermediate',
    tech_stack: ['React Native', 'Node.js', 'MongoDB', 'ML'],
    mentor_available: false,
    max_teams: 5
  },
  {
    title: 'Smart Agriculture IoT',
    description: 'Build an IoT system for small farmers to monitor soil conditions, automate irrigation, and optimize crop yields.',
    category: 'IoT & Agriculture',
    difficulty: 'Advanced',
    tech_stack: ['Arduino', 'Python', 'MQTT', 'React'],
    mentor_available: true,
    max_teams: 5
  }
]

async function addSampleIdeas() {
  try {
    console.log('Adding sample Business Innovation ideas...')

    for (const idea of sampleIdeas) {
      const { data, error } = await (supabase as any)
        .from('business_innovation_ideas')
        .insert([idea])
        .select()

      if (error) {
        console.error('Error adding idea:', idea.title, error)
      } else {
        console.log('Added idea:', idea.title)
      }
    }

    console.log('Sample ideas added successfully!')
  } catch (error) {
    console.error('Error:', error)
  }
}

addSampleIdeas()