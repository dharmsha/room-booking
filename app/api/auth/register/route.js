import { NextResponse } from "next/server"
import bcrypt from "bcryptjs"

// Temporary database (Replace with actual DB)
let users = []

export async function POST(request) {
  try {
    const { name, email, phone, password, role } = await request.json()

    // Validate
    if (!name || !email || !password || !role) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      )
    }

    // Check if user exists
    const existingUser = users.find(u => u.email === email)
    if (existingUser) {
      return NextResponse.json(
        { message: "User already exists" },
        { status: 400 }
      )
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10)

    // Create user
    const newUser = {
      id: users.length + 1,
      name,
      email,
      phone,
      password: hashedPassword,
      role,
      createdAt: new Date().toISOString()
    }

    users.push(newUser)

    // Return user (without password)
    const { password: _, ...userWithoutPassword } = newUser

    return NextResponse.json({
      message: "User registered successfully",
      user: userWithoutPassword
    })

  } catch (error) {
    console.error("Register error:", error)
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    )
  }
}