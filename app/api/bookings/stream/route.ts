import { ReadableStreamDefaultController } from "stream/web";

const clients = new Set<ReadableStreamDefaultController>();

// Call this from your POST route after creating a booking
export async function notifyClients() {
    clients.forEach((client) => {
        try {
            client.enqueue("data: refresh\n\n");
        } catch {
            // Connection is gone. The booking is already saved, so don't fail the request.
            clients.delete(client);
        }
    });
}

export async function GET() {
    let client: ReadableStreamDefaultController;

    const stream = new ReadableStream({
        start(controller) {
            client = controller;
            clients.add(client);
        },
        cancel() {
            clients.delete(client);
        },
    });

    return new Response(stream, {
        headers: {
            "Content-Type": "text/event-stream",
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
        },
    });
}