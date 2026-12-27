import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { bookingSelect } from "@/lib/bookings";

export async function GET(request: NextRequest) {
    try {
        const session = await getServerSession(authOptions);

        if (!session || !session.user.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const bookings = await prisma.booking.findMany({
            where: { userId: session.user.id },
            select: bookingSelect,
            orderBy: { checkIn: "asc" },
        });

        return NextResponse.json(bookings);
    } catch (err) {
        console.error("User booking fetching error:", err);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}