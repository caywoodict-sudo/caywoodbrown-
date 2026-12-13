'use server'

import { getPayloadClient } from '@/lib/payload'

export interface SubmissionPayload {
  formType: 'volunteer' | 'enrollment' | 'partner' | 'contact'
  fullName: string
  email: string
  phone?: string
  programInterest?: string
  message: string
}

export type SubmissionResult = { success: true; message: string } | { success: false; error: string }

const FALLBACK_ERROR =
  'We could not save your message right now. Please try again, or email caywoodbrowndocs@gmail.com.'

export async function submitApplicationAction(data: SubmissionPayload): Promise<SubmissionResult> {
  const fullName = data.fullName?.trim()
  const email = data.email?.trim()
  const message = data.message?.trim()

  if (!fullName || !email || !message) {
    return { success: false, error: 'Please fill in all required fields.' }
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { success: false, error: 'Please enter a valid email address.' }
  }
  if (fullName.length > 200 || message.length > 5000) {
    return { success: false, error: 'Your message is too long. Please shorten it and try again.' }
  }

  try {
    const payload = await getPayloadClient()
    if (!payload) {
      console.error('[submit-form] CMS database is not connected; submission not saved.')
      return { success: false, error: FALLBACK_ERROR }
    }

    await payload.create({
      collection: 'submissions',
      data: {
        formType: data.formType,
        fullName,
        email,
        phone: data.phone?.trim() || '',
        programInterest: data.programInterest?.trim() || '',
        message,
        status: 'new',
      },
    })

    return {
      success: true,
      message: 'Thank you! Your submission has been received by the Caywood Brown Foundation team.',
    }
  } catch (error) {
    console.error('Error recording submission in Payload CMS:', error)
    return { success: false, error: FALLBACK_ERROR }
  }
}
