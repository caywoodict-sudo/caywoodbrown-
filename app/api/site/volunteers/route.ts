import { NextResponse } from 'next/server'
import { getPayloadClient } from '@/lib/payload'
import { cloudinary } from '@/lib/cloudinary'
import { requireStaff } from '@/lib/staff-auth'

export const dynamic = 'force-dynamic'

// The form's labels differ from the stored option values; unknown values would
// make the database reject the whole application, so map them here.
const QUALIFICATIONS: Record<string, 'SSCE' | 'OND' | 'HND' | 'BSc' | 'MSc' | 'PhD' | 'Vocational' | 'Other'> = {
  'secondary school': 'SSCE', ssce: 'SSCE', diploma: 'OND', ond: 'OND', hnd: 'HND',
  "bachelor's degree": 'BSc', bsc: 'BSc', "master's degree": 'MSc', msc: 'MSc', phd: 'PhD',
  vocational: 'Vocational', other: 'Other',
}
const pick = <const T extends string>(value: unknown, allowed: readonly T[], fallback: T): T => {
  const v = String(value ?? '').trim().toLowerCase()
  return allowed.find((a) => a.toLowerCase() === v) ?? fallback
}

function unauthorized() {
  return NextResponse.json(
    { success: false, error: 'Sign in at /admin with an administrator or coordinator account to view volunteer records.' },
    { status: 401 }
  )
}

export async function POST(req: Request) {
  try {
    const body = await req.json()

    const {
      fullName,
      email,
      phone,
      passportPhoto, // can be base64 data URI or existing URL
      dateOfBirth,
      gender,
      nationality,
      stateOfOrigin,
      lga,
      residentialAddress,
      city,
      state,
      alternativePhone,
      occupation,
      organization,
      emergencyName,
      emergencyRelationship,
      emergencyPhone,
      emergencyAddress,
      availableDays,
      preferredTime,
      areasOfInterest,
      otherAreaOfInterest,
      highestQualification,
      courseOfStudy,
      institution,
      hasVolunteerExperience,
      previousOrganization,
      previousRole,
      previousDuration,
      skills,
      otherSkills,
      whyVolunteer,
      hopeToGain,
      specialSkills,
      knowledgeBrought,
      hasMedicalCondition,
      medicalDetails,
      refereeName,
      refereeRelationship,
      refereePhone,
      refereeEmail,
      declarationAgreed,
      applicantSignature,
    } = body

    if (!fullName || !email || !phone) {
      return NextResponse.json(
        { success: false, error: 'Full name, email address, and phone number are required.' },
        { status: 400 }
      )
    }

    // Process passport photo upload to Cloudinary if base64 provided
    let uploadedPassportUrl = passportPhoto || ''
    if (passportPhoto && passportPhoto.startsWith('data:image/')) {
      try {
        const uploadRes = await cloudinary.uploader.upload(passportPhoto, {
          folder: 'caywood-brown/volunteers/passports',
          public_id: `passport_${Date.now()}_${fullName.replace(/[^a-zA-Z0-9]/g, '_').toLowerCase()}`,
          transformation: [{ width: 600, height: 600, crop: 'fill', gravity: 'face' }],
        })
        uploadedPassportUrl = uploadRes.secure_url
      } catch (uploadErr) {
        console.warn('Cloudinary upload warning (using fallback storage):', uploadErr)
      }
    }

    const volunteerId = `CBF-VOL-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`
    const submissionDate = new Date().toISOString()

    // Store in Payload CMS
    let savedInPayload = false
    try {
      const payload = await getPayloadClient()
      if (payload) {
        await payload.create({
          collection: 'volunteers',
          data: {
            fullName,
            email,
            phone,
            passportPhoto: uploadedPassportUrl,
            dateOfBirth: dateOfBirth || '',
            gender: pick(gender, ['male', 'female', 'unspecified'], 'unspecified'),
            nationality: nationality || 'Nigerian',
            stateOfOrigin: stateOfOrigin || '',
            lga: lga || '',
            residentialAddress: residentialAddress || '',
            city: city || '',
            state: state || '',
            alternativePhone: alternativePhone || '',
            occupation: occupation || '',
            organization: organization || '',
            emergencyName: emergencyName || '',
            emergencyRelationship: emergencyRelationship || '',
            emergencyPhone: emergencyPhone || '',
            emergencyAddress: emergencyAddress || '',
            availableDays: availableDays || [],
            preferredTime: pick(preferredTime, ['morning', 'afternoon', 'fullday', 'flexible'], 'flexible'),
            areasOfInterest: areasOfInterest || [],
            otherAreaOfInterest: otherAreaOfInterest || '',
            highestQualification: QUALIFICATIONS[String(highestQualification ?? '').trim().toLowerCase()] ?? 'Other',
            courseOfStudy: courseOfStudy || '',
            institution: institution || '',
            hasVolunteerExperience: pick(hasVolunteerExperience, ['yes', 'no'], 'no'),
            previousOrganization: previousOrganization || '',
            previousRole: previousRole || '',
            previousDuration: previousDuration || '',
            skills: skills || [],
            otherSkills: otherSkills || '',
            whyVolunteer: whyVolunteer || '',
            hopeToGain: hopeToGain || '',
            specialSkills: specialSkills || '',
            knowledgeBrought: knowledgeBrought || '',
            hasMedicalCondition: pick(hasMedicalCondition, ['yes', 'no'], 'no'),
            medicalDetails: medicalDetails || '',
            refereeName: refereeName || '',
            refereeRelationship: refereeRelationship || '',
            refereePhone: refereePhone || '',
            refereeEmail: refereeEmail || '',
            declarationAgreed: Boolean(declarationAgreed),
            applicantSignature: applicantSignature || fullName,
            submissionDate,
            status: 'pending',
            volunteerId,
          },
        })
        savedInPayload = true
      }
    } catch (payloadErr) {
      console.error('Volunteer application could not be saved:', payloadErr)
    }
    if (!savedInPayload) {
      // Never tell an applicant they're registered when nothing was stored.
      return NextResponse.json(
        { success: false, error: 'We could not save your application just now. Please try again in a few minutes, or email us if it keeps happening.' },
        { status: 503 }
      )
    }

    // Also notify/record submission details
    console.log(`[CBF VOLUNTEER SUBMISSION] ID: ${volunteerId} | Name: ${fullName} | Email: ${email} | Phone: ${phone} | Interests: ${JSON.stringify(areasOfInterest)}`)

    return NextResponse.json({
      success: true,
      volunteerId,
      message: 'Volunteer application submitted successfully! Your application has been received by the Caywood Brown Foundation team.',
      passportUrl: uploadedPassportUrl,
      savedInPayload,
      destinationEmail: 'caywoodbrowndocs@gmail.com',
      officeAddress: '883 Olu Awotesu Street, Jabi, Abuja, Nigeria',
    })
  } catch (error) {
    console.error('Error submitting volunteer application:', error)
    return NextResponse.json(
      { success: false, error: 'An unexpected error occurred while submitting your application. Please try again.' },
      { status: 500 }
    )
  }
}

export async function GET(req: Request) {
  try {
    const payload = await getPayloadClient()
    if (!payload) {
      return NextResponse.json({ success: false, error: 'The CMS database is not connected.' }, { status: 503 })
    }
    if (!(await requireStaff(payload, req))) return unauthorized()

    const results = await payload.find({
      collection: 'volunteers',
      limit: 250,
      sort: '-createdAt',
    })
    return NextResponse.json({ success: true, count: results.totalDocs, docs: results.docs })
  } catch (error) {
    console.error('Error fetching volunteer records:', error)
    return NextResponse.json({ success: false, error: 'Failed to retrieve volunteer records' }, { status: 500 })
  }
}

export async function PATCH(req: Request) {
  try {
    const payload = await getPayloadClient()
    if (!payload) {
      return NextResponse.json({ success: false, error: 'The CMS database is not connected.' }, { status: 503 })
    }
    if (!(await requireStaff(payload, req))) return unauthorized()

    const body = await req.json()
    const { id, status, assignedDepartment, supervisor, interviewDate, adminRemarks } = body

    if (!id) {
      return NextResponse.json({ success: false, error: 'Volunteer document ID is required' }, { status: 400 })
    }

    const updated = await payload.update({
      collection: 'volunteers',
      id,
      data: {
        ...(status ? { status } : {}),
        ...(assignedDepartment ? { assignedDepartment } : {}),
        ...(supervisor ? { supervisor } : {}),
        ...(interviewDate ? { interviewDate } : {}),
        ...(adminRemarks ? { adminRemarks } : {}),
      },
    })
    return NextResponse.json({ success: true, doc: updated })
  } catch (error) {
    console.error('Error updating volunteer record:', error)
    return NextResponse.json({ success: false, error: 'Failed to update record' }, { status: 500 })
  }
}
