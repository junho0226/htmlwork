const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

// Live Server에서 접근 허용
app.use(cors({
    origin: "http://127.0.0.1:5500"
}));

// JSON 데이터 처리
app.use(express.json());

// EXAONE API 요청
app.post("/api/chat", async (req, res) => {
    try {
        APIKEY=req.get("Authorization");
        console.log(APIKEY);
        const response = await fetch(
            "https://api.exaone.ai/v1/chat/completions",
            {
                method: "POST",
                headers: {
                    // "Authorization": `Bearer sk-_Ao7PF16XuilKxu-5DMg1PU52qOYSRPtEZ-jI0pzC_c`,
                    "Authorization": `${APIKEY}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(req.body)
            }
        );

        const data = await response.text();

        res.status(response.status);
        res.set("Content-Type",
            response.headers.get("content-type") || "text/plain"
        );
        res.send(data);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "API 요청 실패",
            message: error.message
        });
    }
});

// 서버 실행
app.listen(PORT, "127.0.0.1", () => {
    console.log(`Express 서버 실행: http://127.0.0.1:3000`);
});
