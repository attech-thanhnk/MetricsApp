import { db } from '@vercel/postgres';

export default async function handler(req, res) {
    // Chỉ cho phép phương thức POST
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { dien, nuoc, key } = req.body;

    // Kiểm tra mã bảo mật (Lấy từ Environment Variable trên Vercel)
    if (key !== process.env.ACCESS_KEY) {
        return res.status(401).json({ error: 'Sai mã truy cập!' });
    }

    try {
        const client = await db.connect();
        
        // Thực hiện lệnh SQL chèn dữ liệu
        await client.sql`
            INSERT INTO Metrics (electric, water) 
            VALUES (${parseInt(dien)}, ${parseInt(nuoc)});
        `;
        
        return res.status(200).json({ message: 'Dữ liệu đã được lưu an toàn.' });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: 'Lỗi database: ' + error.message });
    }
}