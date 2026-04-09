import * as SQLite from 'expo-sqlite';

const DATABASE_NAME = "meuAppLocation.sqlite";

export default function openDB() {
    
    const db = SQLite.openDatabaseSync(DATABASE_NAME);
    
    
    db.execSync(`
        CREATE TABLE IF NOT EXISTS localizacoes (
            id INTEGER PRIMARY KEY AUTOINCREMENT, 
            latitude REAL,
            longitude REAL
        );
    `);
    
    return db;
}