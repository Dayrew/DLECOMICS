import { config } from "mssql";


const dbConfig: config = {

    user:"ManagerDLE",
    password: "1234",
    server: "localhost",
    database:"DLEPROYECTO",
    options:{
        encrypt: true,
        trustServerCertificate: true,

    }
}

export default dbConfig;