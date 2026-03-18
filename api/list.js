import { db } from '@vercel/postgres';

export default async function handler(req, res) {
    // Chỉ cho phép lấy dữ liệu bằng GET
    if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

    try {
        const client = await db.connect();
        const { rows } = await client.sql`
            SELECT id, electric, water, TO_CHAR(created_at, 'DD/MM/YYYY') as ngay 
            FROM Metrics 
            ORDER BY id DESC 
            LIMIT 10;
        `;
        return res.status(200).json(rows);
    } catch (error) {
        return res.status(500).json({ error: 'Lỗi lấy dữ liệu: ' + error.message });
    }
}