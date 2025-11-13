const { PrismaClient } = require('@prisma/client')
const { hash } = require('bcryptjs')

async function createAdminUser() {
  const prisma = new PrismaClient()

  try {
    // Hardcoded email and password
    const email = 'jtech4855@gmail.com'
    const password = 'jtech1919@gmail.com'

    // Hash the password
    const passwordHash = await hash(password, 10)

    // Create or update admin user
    const user = await prisma.user.upsert({
      where: { email },
      update: {
        role: 'admin'
      },
      create: {
        email,
        name: 'Admin User',
        role: 'admin',
        // Use a separate field for password hash
        accounts: {
          create: {
            type: 'credentials',
            provider: 'credentials',
            providerAccountId: email
          }
        }
      }
    })

    // Separately update the password hash to avoid type issues
    await prisma.user.update({
      where: { id: user.id },
      data: {
        passwordHash: passwordHash
      }
    })

    console.log(`Admin user created/updated: ${user.email}`)
  } catch (error) {
    console.error('Error creating admin user:', error)
  } finally {
    await prisma.$disconnect()
  }
}

createAdminUser()
