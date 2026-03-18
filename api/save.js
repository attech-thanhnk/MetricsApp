import { db } from '@vercel/postgres';

export default async function handler(req, res) {
    // 1. Chỉ cho phép gửi dữ liệu bằng POST
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Chỉ chấp nhận phương thức POST' });
    }

    // 2. Lấy dữ liệu từ Form gửi lên (khớp với file HTML của bạn)
    const { dien, nuoc, ngay, key } = req.body;

    // 3. Kiểm tra mã truy cập (so khớp với file .env)
    if (key !== process.env.ACCESS_KEY) {
        return res.status(401).json({ error: 'Sai mã truy cập!' });
    }

    try {
        const client = await db.connect();
        
        // 4. Lệnh SQL để lưu vào bảng Metrics
        await client.sql`
            INSERT INTO Metrics (electric, water, created_at) 
            VALUES (${parseInt(dien)}, ${parseInt(nuoc)}, ${ngay});
        `;
        
        return res.status(200).json({ message: 'Đã lưu dữ liệu thành công!' });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: 'Lỗi Database: ' + error.message });
    }
}