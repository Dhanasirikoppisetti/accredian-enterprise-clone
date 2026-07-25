import { NextResponse } from "next/server";

export interface LeadSubmission {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  company: string;
  designation: string;
  teamSize: string;
  programInterest: string;
  message?: string;
  createdAt: string;
}

// In-memory lead store for demonstration / local API operation
const leadsStore: LeadSubmission[] = [
  {
    id: "lead-demo-1",
    fullName: "Rohan Verma",
    email: "rohan.verma@techcorp.com",
    phone: "+91 98765 43210",
    company: "TechCorp Global",
    designation: "VP of Engineering",
    teamSize: "50-100",
    programInterest: "Generative AI & LLMs Enterprise Program",
    message: "Looking to upskill 40 software architects in LLM fine-tuning.",
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
  },
  {
    id: "lead-demo-2",
    fullName: "Ananya Sharma",
    email: "ananya.sharma@fintech.io",
    phone: "+91 98123 98765",
    company: "Fintech Innovations",
    designation: "Head of Learning & Development",
    teamSize: "100+",
    programInterest: "Data Science & AI Leadership",
    message: "Interested in custom capstone projects for risk analytics.",
    createdAt: new Date(Date.now() - 3600000 * 12).toISOString(),
  },
];

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { fullName, email, phone, company, designation, teamSize, programInterest, message } = body;

    // Field validation
    if (!fullName || !email || !phone || !company) {
      return NextResponse.json(
        { error: "Required fields missing: Full Name, Email, Phone, and Company are required." },
        { status: 400 }
      );
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format. Please provide a valid work email address." },
        { status: 400 }
      );
    }

    const newLead: LeadSubmission = {
      id: `lead-${Date.now()}`,
      fullName: String(fullName).trim(),
      email: String(email).trim().toLowerCase(),
      phone: String(phone).trim(),
      company: String(company).trim(),
      designation: designation ? String(designation).trim() : "L&D / Leadership",
      teamSize: teamSize ? String(teamSize) : "10-50",
      programInterest: programInterest ? String(programInterest) : "Enterprise Consultation",
      message: message ? String(message).trim() : "",
      createdAt: new Date().toISOString(),
    };

    leadsStore.unshift(newLead);

    // Simulate minor network delay for realistic UI feedback
    await new Promise((resolve) => setTimeout(resolve, 600));

    return NextResponse.json(
      {
        success: true,
        message: "Thank you for reaching out! An Accredian Enterprise Advisor will contact you within 24 hours.",
        leadId: newLead.id,
        lead: newLead,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating lead:", error);
    return NextResponse.json(
      { error: "An error occurred while processing your request. Please try again." },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    totalLeads: leadsStore.length,
    leads: leadsStore,
  });
}
