import { faker } from '@faker-js/faker';
import bcrypt from 'bcrypt';

// Generador de Usuarios
export const generateMockUsers = async (quantity) => {
    const users = [];
    const hashedPassword = await bcrypt.hash("coder123", 10);

    for (let i = 0; i < quantity; i++) {
        users.push({
            first_name: faker.person.firstName(),
            last_name: faker.person.lastName(),
            email: faker.internet.email(),
            password: hashedPassword,
            role: faker.helpers.arrayElement(['user', 'admin']),
            pets: []
        });
    }
    return users;
};

// Generador de Mascotas (para el POST /generateData)
export const generateMockPets = (quantity) => {
    const pets = [];
    for (let i = 0; i < quantity; i++) {
        pets.push({
            name: faker.animal.dog(),
            type: faker.helpers.arrayElement(['dog', 'cat', 'bird']),
            adopted: false
        });
    }
    return pets;
};