/**
 * What the app shows. Lessons are written in the `content` folder and never become part of the app's
 * code: the build stores each one as a small file of its own, and the app reads them when it opens.
 * Working on the app, its tests and the single-file copy use the folder directly.
 */
import { join, type Content, type FileName } from './files'
import type { TopicId } from '../content/types'

async function read(name: FileName) {
  const res = await fetch(`/lessons/${name}`)
  if (!res.ok) throw new Error(`${name}: ${res.status}`)
  return res.json()
}

const data: Content = import.meta.env.MODE === 'production' ? await join(read) : await import('../content')
export const { topics, focuses, lessons, questions, facts, terms, clips, anims, plays } = data

export const topicName = (id: TopicId) => topics.find((t) => t.id === id)!.name
export const question = (id: string) => questions.find((q) => q.id === id)!
