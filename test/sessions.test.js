import chai from 'chai';
import supertest from 'supertest';
import mongoose from 'mongoose';

const expect = chai.expect;
const requester = supertest('http://localhost:8080');

// ==========================================
// PRÁCTICA INTEGRADORA - PARTE 4
// ==========================================
// TESTS FUNCIONALES - SESSIONS
// ==========================================
// Tests para los endpoints de api/sessions/register
// y api/sessions/login utilizando:
//   - Mocha: Framework de testing
//   - Chai: Librería de aserciones (expect)
//   - SuperTest: Testing de endpoints HTTP
//
// Para ejecutar los tests:
//   npm test
// ==========================================

// IMPORTANTE: Configurar la URL de MongoDB aquí
// o usar una variable de entorno en tu máquina
const MONGO_URL = process.env.MONGO_URL || "mongodb+srv://<usuario>:<password>@<cluster>.mongodb.net/<dbname>";

describe('Testing funcional - Sessions API', function() {

    // Variable para guardar datos entre tests
    let cookie;

    // ==========================================
    // before: Se ejecuta UNA VEZ antes de todos los tests
    // Acá nos conectamos a la base de datos
    // ==========================================
    before(async function() {
        await mongoose.connect(MONGO_URL);
    });

    // ==========================================
    // after: Se ejecuta UNA VEZ después de todos los tests
    // Acá cerramos la conexión a la base de datos
    // ==========================================
    after(async function() {
        await mongoose.connection.close();
    });

    // ==========================================
    // GRUPO DE TESTS: REGISTER
    // ==========================================
    describe('POST /api/sessions/register', function() {

        it('Debe registrar un usuario correctamente y retornar status success', async function() {
            // Generar un email único para cada ejecución del test
            const newUser = {
                first_name: "Test",
                last_name: "User",
                email: `test_${Date.now()}@mail.com`,  // Email único
                password: "123456"
            };

            const response = await requester.post('/api/sessions/register').send(newUser);

            // ==========================================
            // Aserciones con Chai:
            //   - expect(...).to.equal()  → verifica igualdad
            //   - expect(...).to.have.property() → verifica que exista una propiedad
            // ==========================================
            expect(response.status).to.equal(200);
            expect(response.body).to.have.property('status', 'success');
            expect(response.body).to.have.property('payload'); // Debe devolver el ID del usuario
        });

        it('Debe fallar si faltan campos obligatorios', async function() {
            const incompleteUser = {
                first_name: "Test",
                // Falta last_name, email y password
            };

            const response = await requester.post('/api/sessions/register').send(incompleteUser);

            expect(response.status).to.equal(400);
            expect(response.body).to.have.property('status', 'error');
        });

        it('Debe fallar si el email ya existe', async function() {
            // Crear un usuario primero
            const uniqueEmail = `duplicate_${Date.now()}@mail.com`;
            const user = {
                first_name: "First",
                last_name: "User",
                email: uniqueEmail,
                password: "123456"
            };

            // Primer registro (debería funcionar)
            await requester.post('/api/sessions/register').send(user);

            // Segundo registro con mismo email (debería fallar)
            const response = await requester.post('/api/sessions/register').send(user);

            expect(response.status).to.equal(400);
            expect(response.body).to.have.property('error', 'User already exists');
        });
    });

    // ==========================================
    // GRUPO DE TESTS: LOGIN
    // ==========================================
    describe('POST /api/sessions/login', function() {

        // ==========================================
        // before (dentro de describe): Se ejecuta antes
        // de CADA test dentro de este grupo.
        // Acá creamos un usuario para poder hacer login.
        // ==========================================
        before(async function() {
            const testUser = {
                first_name: "Login",
                last_name: "Test",
                email: "logintest@mail.com",
                password: "123456"
            };

            // Registrar el usuario (si ya existe, ignora el error)
            try {
                await requester.post('/api/sessions/register').send(testUser);
            } catch (e) {
                // Ya existe, no importa
            }
        });

        it('Debe loguear un usuario correctamente y devolver una cookie', async function() {
            const credentials = {
                email: "logintest@mail.com",
                password: "123456"
            };

            const response = await requester.post('/api/sessions/login').send(credentials);

            // ==========================================
            // SuperTest guarda las cookies en response.headers['set-cookie']
            // Verificamos que la cookie se haya seteado
            // ==========================================
            cookie = response.headers['set-cookie'];
            expect(cookie).to.be.ok;  // ok = truthy (existe y no es null/undefined)
            expect(response.status).to.equal(200);
            expect(response.body).to.have.property('status', 'success');
        });

        it('Debe fallar con credenciales incorrectas (password)', async function() {
            const credentials = {
                email: "logintest@mail.com",
                password: "wrongpassword"
            };

            const response = await requester.post('/api/sessions/login').send(credentials);

            expect(response.status).to.equal(400);
            expect(response.body).to.have.property('error', 'Incorrect password');
        });

        it('Debe fallar si el usuario no existe', async function() {
            const credentials = {
                email: "nonexistent@mail.com",
                password: "123456"
            };

            const response = await requester.post('/api/sessions/login').send(credentials);

            expect(response.status).to.equal(404);
            expect(response.body).to.have.property('error', "User doesn't exist");
        });

        it('Debe fallar si faltan campos (email o password)', async function() {
            const incompleteCredentials = {
                email: "logintest@mail.com"
                // Falta password
            };

            const response = await requester.post('/api/sessions/login').send(incompleteCredentials);

            expect(response.status).to.equal(400);
            expect(response.body).to.have.property('error', 'Incomplete values');
        });
    });
});
