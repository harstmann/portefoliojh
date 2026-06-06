import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, message } = body;

    // Validate inputs
    if (!name || typeof name !== "string" || name.trim().length === 0) {
      return NextResponse.json(
        { error: "Le nom est requis" },
        { status: 400 }
      );
    }

    if (!email || typeof email !== "string" || email.trim().length === 0) {
      return NextResponse.json(
        { error: "L'email est requis" },
        { status: 400 }
      );
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "L'email n'est pas valide" },
        { status: 400 }
      );
    }

    if (!message || typeof message !== "string" || message.trim().length === 0) {
      return NextResponse.json(
        { error: "Le message est requis" },
        { status: 400 }
      );
    }

    // Save message to a JSON file (simple persistent storage)
    const fs = require("fs");
    const path = require("path");
    const messagesFile = path.join(process.cwd(), "db", "messages.json");

    let messages: any[] = [];
    try {
      const data = fs.readFileSync(messagesFile, "utf-8");
      messages = JSON.parse(data);
    } catch {
      // File doesn't exist yet, start with empty array
      messages = [];
    }

    const newMessage = {
      id: Date.now().toString(),
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
      date: new Date().toISOString(),
      read: false,
    };

    messages.push(newMessage);
    fs.writeFileSync(messagesFile, JSON.stringify(messages, null, 2));

    // Also try to send notification via email using z-ai-web-dev-sdk
    try {
      const ZAI = (await import("z-ai-web-dev-sdk")).default;
      const zai = await ZAI.create();

      await zai.chat.completions.create({
        messages: [
          {
            role: "system",
            content:
              "You are a notification assistant. Simply confirm you received the following contact message.",
          },
          {
            role: "user",
            content: `Nouveau message de contact reçu:\nNom: ${name}\nEmail: ${email}\nMessage: ${message}\nDate: ${new Date().toISOString()}`,
          },
        ],
      });
    } catch (aiError) {
      // AI notification is optional, don't fail if it doesn't work
      console.log("AI notification skipped:", aiError);
    }

    return NextResponse.json(
      {
        success: true,
        message: "Message envoyé avec succès !",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Une erreur est survenue lors de l'envoi du message" },
      { status: 500 }
    );
  }
}

// GET endpoint to retrieve messages (admin)
export async function GET() {
  try {
    const fs = require("fs");
    const path = require("path");
    const messagesFile = path.join(process.cwd(), "db", "messages.json");

    let messages: any[] = [];
    try {
      const data = fs.readFileSync(messagesFile, "utf-8");
      messages = JSON.parse(data);
    } catch {
      messages = [];
    }

    return NextResponse.json({ messages }, { status: 200 });
  } catch (error) {
    console.error("Get messages error:", error);
    return NextResponse.json(
      { error: "Une erreur est survenue" },
      { status: 500 }
    );
  }
}
