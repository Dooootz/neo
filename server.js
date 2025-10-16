import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send(`
<html>
  <head>
    <title>システム侵入中...</title>
    <meta charset="utf-8" />
    <style>
      html, body {
        margin: 0;
        padding: 0;
        overflow: hidden;
        background: black;
        height: 100%;
      }
      #matrix { display:block; }
    </style>
  </head>
  <body>
    <canvas id="matrix"></canvas>
    <script type="module">
      const canvas = document.getElementById('matrix');
      const ctx = canvas.getContext('2d');
      let width = canvas.width = window.innerWidth;
      let height = canvas.height = window.innerHeight;

      const chars = 'アァイィウエェオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789';
      const fontSize = 16;
      const columns = Math.floor(width / fontSize);
      const drops = Array(columns).fill(1);

      const colors = ['rgba(4,255,0,1)', 'rgba(255,25,25,1)', 'rgba(0,255,255,1)', 'rgba(255,255,0,1)'];
      let colorIndex = 0;

      function draw() {
        ctx.fillStyle = 'rgba(0,0,0,0.15)';
        ctx.fillRect(0, 0, width, height);
        ctx.fillStyle = colors[colorIndex];
        ctx.font = fontSize + 'px monospace';

        for (let i = 0; i < drops.length; i++) {
          const char = chars.charAt(Math.floor(Math.random() * chars.length));
          ctx.fillText(char, i * fontSize, drops[i] * fontSize);

          if (drops[i] * fontSize > height && Math.random() > 0.975) drops[i] = 0;
          drops[i] += 0.5; // slow it down nicely
        }
      }

      setInterval(draw, 45); // slower frame timing

      window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      });

      window.addEventListener('click', () => {
        colorIndex = (colorIndex + 1) % colors.length;
      });
    </script>
  </body>
</html>
  `);
});


const PORT = 3000;
app.listen(PORT, () =>
  console.log(`🚀 Server running on http://localhost:${PORT}`)
);