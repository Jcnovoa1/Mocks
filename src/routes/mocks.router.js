import { Router } from 'express';
import { generateMockUsers, generateMockPets } from '../utils/mocking.js';
import { userModel } from '../models/User.js';
import { petModel } from '../models/Pet.js';

const router = Router();

// GET /mockingpets - Genera 10 mascotas (Desafío anterior migrado)
router.get('/mockingpets', (req, res) => {
    const pets = generateMockPets(10);
    res.send({ status: "success", payload: pets });
});

// GET /mockingusers - Genera 50 usuarios ficticios (sin guardar)
router.get('/mockingusers', async (req, res) => {
    const users = await generateMockUsers(50);
    res.send({ status: "success", payload: users });
});

// POST /generateData - Genera N registros e inserta en la DB
router.post('/generateData', async (req, res) => {
    const { users, pets } = req.body; // Cantidades enviadas por el cliente
    
    try {
        const mockUsers = await generateMockUsers(users);
        const mockPets = generateMockPets(pets);

        await userModel.insertMany(mockUsers);
        await petModel.insertMany(mockPets);

        res.send({ 
            status: "success", 
            message: `Se insertaron ${users} usuarios y ${pets} mascotas correctamente.` 
        });
    } catch (error) {
        res.status(500).send({ status: "error", message: "Error insertando datos" });
    }
});

export default router;