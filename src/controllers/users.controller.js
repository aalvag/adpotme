import { usersService } from "../services/index.js"

const getAllUsers = async(req,res)=>{
    const users = await usersService.getAll();
    res.send({status:"success",payload:users})
}

const getUser = async(req,res)=> {
    const userId = req.params.uid;
    const user = await usersService.getUserById(userId);
    if(!user) return res.status(404).send({status:"error",error:"User not found"})
    res.send({status:"success",payload:user})
}

const updateUser =async(req,res)=>{
    const updateBody = req.body;
    const userId = req.params.uid;
    const user = await usersService.getUserById(userId);
    if(!user) return res.status(404).send({status:"error", error:"User not found"})
    const result = await usersService.update(userId,updateBody);
    res.send({status:"success",message:"User updated"})
}

const deleteUser = async(req,res) =>{
    const userId = req.params.uid;
    const result = await usersService.getUserById(userId);
    res.send({status:"success",message:"User deleted"})
}

// ==========================================
// PRÁCTICA INTEGRADORA - PARTE 4
// ==========================================
// UPLOAD DOCUMENTS
// ==========================================
// Endpoint: POST /api/users/:uid/documents
// Middleware: multer (uploader.array('document'))
// 
// Este controller recibe los archivos subidos por multer,
// construye los objetos de documento con name y reference,
// y los agrega al array "documents" del usuario.
//
// Cada archivo subido queda guardado en public/documents/
// y su ruta se guarda en la propiedad "reference".
// ==========================================
const uploadDocuments = async(req, res) => {
    try {
        const userId = req.params.uid;

        // Verificar que el usuario existe
        const user = await usersService.getUserById(userId);
        if (!user) return res.status(404).send({ status: "error", error: "User not found" });

        // Verificar que se subieron archivos
        if (!req.files || req.files.length === 0) {
            return res.status(400).send({ status: "error", error: "No files uploaded" });
        }

        // Construir los objetos de documento a partir de los archivos subidos
        // multer deja los archivos en req.files
        const newDocuments = req.files.map(file => ({
            name: file.originalname,                    // Nombre original del archivo
            reference: `documents/${file.filename}`     // Ruta relativa del archivo guardado
        }));

        // Agregar los nuevos documentos al array existente del usuario
        // (si el usuario fue creado antes de este campo, documents puede ser undefined)
        const existingDocs = user.documents || [];
        const updatedDocuments = [...existingDocs, ...newDocuments];
        await usersService.update(userId, { documents: updatedDocuments });

        res.send({
            status: "success",
            message: "Documents uploaded successfully",
            payload: newDocuments
        });
    } catch (error) {
        res.status(500).send({ status: "error", error: error.message });
    }
}

export default {
    deleteUser,
    getAllUsers,
    getUser,
    updateUser,
    uploadDocuments    // <-- Nuevo endpoint para subir documentos
}
