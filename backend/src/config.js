// Centralized Environment Variables Verification
export const TOKEN_SECRET = process.env.JWT_SECRET || 'FJFJFJ';

if (!process.env.DATABASE) {
    console.warn("⚠️ ERROR CRÍTICO: La variable de entorno DATABASE no está definida. La aplicación fallará al intentar conectar.");
}

export const DATABASE_URL = process.env.DATABASE;
export const PORT = process.env.PORT || 3000;