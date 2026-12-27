import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import prisma from "@/lib/prisma";
import { sendPasswordResetEmail } from "@/lib/mail";

const RESET_TOKEN_TTL_MS = 30 * 60 * 1000;

function getBaseUrl() {
  return process.env.APP_BASE_URL || process.env.NEXTAUTH_URL || "http://localhost:3000";
}

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();
    const normalizedEmail = typeof email === "string" ? email.trim().toLowerCase() : "";

    if (!normalizedEmail) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    // Stored emails can contain capitals, so compare in lower case.
    const [user] = await prisma.$queryRaw<{ id: string; email: string }[]>`
      SELECT "id", "email" FROM "User" WHERE lower("email") = ${normalizedEmail} LIMIT 1
    `;

    // Always return the same message to prevent email enumeration.
    const genericMessage = {
      message: "If an account exists for this email, a reset link has been sent.",
    };

    if (!user) {
      console.log("Password reset: no account for the requested email");
      return NextResponse.json(genericMessage, { status: 200 });
    }

    const rawToken = crypto.randomBytes(32).toString("hex");
    const tokenHash = crypto.createHash("sha256").update(rawToken).digest("hex");
    const expiresAt = new Date(Date.now() + RESET_TOKEN_TTL_MS);

    await prisma.user.update({
      where: { id: user.id },
      data: {
        resetPasswordTokenHash: tokenHash,
        resetPasswordExpiresAt: expiresAt,
      },
    });

    const resetLink = `${getBaseUrl()}/reset-password?token=${encodeURIComponent(rawToken)}`;
    await sendPasswordResetEmail(user.email, resetLink);

    return NextResponse.json(genericMessage, { status: 200 });
  } catch (error) {
    console.log("FORGOT PASSWORD ERROR:", error)
    return NextResponse.json(
      { 
        error: 
          error instanceof Error 
          ? error.message 
          : "Internal server error" 
      }, 
      { status: 500 }
    );
  }
}
