import bcrypt from 'bcrypt';
console.log(await bcrypt.hash('12345678',10));