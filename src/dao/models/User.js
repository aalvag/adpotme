import mongoose from 'mongoose';

const collection = 'Users';

const schema = new mongoose.Schema({
    first_name:{
        type: String,
        required:true
    },
    last_name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    role: {
        type:String,
        default:'user'
    },
    pets:{
        type:[
            {
                _id:{
                    type:mongoose.SchemaTypes.ObjectId,
                    ref:'Pets'
                }
            }
        ],
        default:[]
    },
    // ==========================================
    // PRÁCTICA INTEGRADORA - PARTE 4
    // ==========================================
    // Nuevo campo: documents
    // Array que almacena los documentos subidos por el usuario.
    // Cada objeto contiene:
    //   - name: String (nombre del documento, ej: "DNI", "Comprobante de domicilio")
    //   - reference: String (link/ruta al archivo subido)
    // No es necesario crear un modelo de Mongoose separado para esto,
    // ya que es un subdocumento embebido dentro del User.
    // ==========================================
    documents:{
        type:[
            {
                name:{
                    type:String,
                    required:true
                },
                reference:{
                    type:String,
                    required:true
                }
            }
        ],
        default:[]
    },
    // ==========================================
    // Nuevo campo: last_connection
    // Registra la última vez que el usuario hizo login o logout.
    // Se actualiza automáticamente en los endpoints de sessions.
    // ==========================================
    last_connection:{
        type:Date,
        default:null
    }
})

const userModel = mongoose.model(collection,schema);

export default userModel;