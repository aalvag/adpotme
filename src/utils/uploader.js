import __dirname from "./index.js";
import multer from 'multer';
import fs from 'fs';

// ==========================================
// PRÁCTICA INTEGRADORA - PARTE 4
// ==========================================
// CONFIGURACIÓN DE MULTER CON DESTINO DINÁMICO
// ==========================================
// Multer nos permite subir archivos al servidor.
// La configuración de diskStorage nos permite definir:
//   - destination: DÓnde se guardan los archivos
//   - filename: Cómo se nombra el archivo
//
// En este caso, creamos un destino DINÁMICO que guarda
// los archivos en diferentes carpetas según el fieldname:
//   - Si es "image" (imagen de mascota)  → public/img
//   - Si es "document" (documento user)  → public/documents
//
// Referencia: El endpoint api/pets/withimage ya usa multer
// para subir imágenes de mascotas con uploader.single('image').
// ==========================================

// Crear las carpetas si no existen
const ensureDir = (dir) => {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
};

// ==========================================
// Storage con destino dinámico basado en fieldname
// ==========================================
const storage = multer.diskStorage({
    destination: function(req, file, cb) {
        let uploadPath;

        // Decidir la carpeta según el tipo de archivo
        if (file.fieldname === 'document') {
            // Los documentos del usuario van a public/documents
            uploadPath = `${__dirname}/../public/documents`;
        } else {
            // Las imágenes de mascotas van a public/img (comportamiento original)
            uploadPath = `${__dirname}/../public/img`;
        }

        // Crear la carpeta si no existe
        ensureDir(uploadPath);
        cb(null, uploadPath);
    },
    filename: function(req, file, cb) {
        // Nombre único: timestamp + nombre original
        cb(null, `${Date.now()}-${file.originalname}`);
    }
});

const uploader = multer({ storage });

export default uploader;
