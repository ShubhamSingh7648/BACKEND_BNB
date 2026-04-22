import dotenv from 'dotenv';

type ServerConfig = {
    PORT: number | string;
};
type DbConfig ={
    DB_HOST: string,
    DB_NAME: string,
    DB_USER: string,
    DB_PASSWORD: string,
    DB_PORT: number
}
function loadEnv() {
    dotenv.config();
    console.log("Env variables loaded");
}

loadEnv();

export const serverConfig: ServerConfig = {
    PORT: process.env.PORT || 3000
};

export const dbConfig: DbConfig = {
    DB_PASSWORD: process.env.DB_PASSWORD || 'root',
    DB_HOST: process.env.DB_HOST || 'root',
    DB_NAME : process.env.DB_NAME || 'root',
    DB_USER: process.env.DB_USER || 'root',
    DB_PORT: Number(process.env.DB_PORT) || 3306
}
