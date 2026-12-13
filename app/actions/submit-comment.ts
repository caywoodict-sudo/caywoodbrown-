'use server'

import { getPayloadClient } from '@/lib/payload'

export interface CommentInput {
  authorName: string
  authorEmail: string
  content: string
  relationType?: 'posts' | 'events' | 'programs'
  relationId?: string | number
  /** Hidden field real visitors leave empty; bots tend to fill it. */
  website?: string
}

export type CommentResult = { success: true; message: string } | { success: false; error: string }

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export async function submitCommentAction(input: CommentInput): Promise<CommentResult> {
  const thanks = 'Thank you! Your comment will appear once our team has reviewed it.'
  try {
    const authorName = String(input.authorName ?? '').trim()
    const authorEmail = String(input.authorEmail ?? '').trim()
    const content = String(input.content ?? '').trim()

    // Pretend success to bots so they don't retry.
    if (input.website) return { success: true, message: thanks }

    if (!authorName || !authorEmail || !content) {
      return { success: false, error: 'Please enter your name, email, and comment.' }
    }
    if (authorName.length > 100 || !EMAIL.test(authorEmail) || authorEmail.length > 200) {
      return { success: false, error: 'Please check your name and email address.' }
    }
    if (content.length < 3 || content.length > 3000) {
      return { success: false, error: 'Comments must be between 3 and 3,000 characters.' }
    }

    const payload = await getPayloadClient()
    if (!payload) {
      console.error('[submit-comment] CMS database is not connected; comment not saved.')
      return { success: false, error: 'Comments are unavailable right now. Please try again later.' }
    }

    let relatedTo: { relationTo: 'posts' | 'events' | 'programs'; value: number } | undefined
    if (input.relationType && input.relationId) {
      const id = Number(input.relationId)
      if (!Number.isInteger(id)) return { success: false, error: 'This page does not accept comments.' }
      // Only published articles that allow comments can be commented on.
      if (input.relationType === 'posts') {
        const post = await payload
          .findByID({ collection: 'posts', id, depth: 0, overrideAccess: false })
          .catch(() => null)
        if (!post || post.allowComments === false) {
          return { success: false, error: 'Comments are closed for this article.' }
        }
      }
      relatedTo = { relationTo: input.relationType, value: id }
    }

    await payload.create({
      collection: 'comments',
      data: {
        authorName,
        authorEmail,
        content,
        status: 'pending', // Requires staff approval before appearing publicly
        ...(relatedTo ? { relatedTo } : {}),
      },
    })

    return { success: true, message: thanks }
  } catch (err) {
    console.error('Error submitting comment to Payload CMS:', err)
    return { success: false, error: 'We could not save your comment. Please try again later.' }
  }
}
