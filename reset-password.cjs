
require('dotenv').config();

const { PrismaClient } = require('@prisma/client');
const { PrismaMariaDb } = require('@prisma/adapter-mariadb');
const bcrypt = require('bcrypt');
const readline = require('node:readline');

const adapter = new PrismaMariaDb({
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD ?? '',
  database: process.env.DB_NAME || 'wisataku_db',
  connectionLimit: 5,
});

const prisma = new PrismaClient({ adapter });

async function ask(rl, question) {
  return new Promise(resolve => rl.question(question, resolve));
}

async function main() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  try {
    console.log('\n=== RESET PASSWORD WISATAKU ===');
    console.log('1. Pengguna');
    console.log('2. Admin');

    const pilihan = await ask(rl, 'Pilih akun (1/2): ');

    const akun = {
      '1': 'pengguna.wisataku@example.com',
      '2': 'admin.wisataku@example.com',
    };

    const email = akun[pilihan.trim()];

    if (!email) {
      console.log('Pilihan tidak valid.');
      return;
    }

    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      console.log('Akun tidak ditemukan.');
      return;
    }

    console.log('Akun ditemukan:', user.email);
    console.log('Role:', user.role);

    const password = await ask(
      rl,
      'Masukkan password baru (minimal 8 karakter): ',
    );

    if (password.length < 8) {
      console.log('Password minimal 8 karakter.');
      return;
    }

    const hash = await bcrypt.hash(password, 10);

    await prisma.user.update({
      where: { email },
      data: { password: hash },
    });

    console.log('Reset password berhasil!');
  } finally {
    rl.close();
  }
}

main()
  .catch(error => {
    console.error('Gagal:', error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
