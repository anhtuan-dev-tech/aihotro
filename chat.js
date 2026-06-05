export default async function handler(req, res) {
  // Chỉ chấp nhận phương thức POST từ giao diện gửi lên
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { message } = req.body;
  
  // Lấy API Key được giấu an toàn trong cấu hình của Vercel
  const apiKey = process.env.GEMINI_API_KEY; 

  try {
    // Gọi trực tiếp đến server của Google AI Studio
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: message }] }]
      })
    });

    const data = await response.json();
    const reply = data.candidates[0].content.parts[0].text;

    // Trả kết quả về cho giao diện web
    return res.status(200).json({ reply });
  } catch (error) {
    return res.status(500).json({ error: 'Lỗi kết nối API' });
  }
}
	