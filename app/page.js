'use client';

import { useEffect, useRef } from 'react';

export default function Home() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    canvas.width = 1920;
    canvas.height = 1080;

    let frame = 0;
    const totalFrames = 300; // 10 seconds at 30fps

    // Animation state
    let childX = 400;
    let childY = 600;
    let ballX = 450;
    let ballY = 650;
    let legAngle = 0;
    let armAngle = 0;
    let ballVelX = 0;
    let ballVelY = 0;
    let phase = 'dribble'; // dribble, kick, celebrate

    function drawBackground() {
      // Sky
      const skyGradient = ctx.createLinearGradient(0, 0, 0, 700);
      skyGradient.addColorStop(0, '#87CEEB');
      skyGradient.addColorStop(1, '#E0F6FF');
      ctx.fillStyle = skyGradient;
      ctx.fillRect(0, 0, canvas.width, 700);

      // Mountains in background
      ctx.fillStyle = '#8B7355';
      ctx.beginPath();
      ctx.moveTo(0, 500);
      ctx.lineTo(300, 300);
      ctx.lineTo(600, 500);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(400, 500);
      ctx.lineTo(700, 250);
      ctx.lineTo(1000, 500);
      ctx.closePath();
      ctx.fill();

      // Grass field
      const grassGradient = ctx.createLinearGradient(0, 700, 0, canvas.height);
      grassGradient.addColorStop(0, '#4CAF50');
      grassGradient.addColorStop(1, '#2E7D32');
      ctx.fillStyle = grassGradient;
      ctx.fillRect(0, 700, canvas.width, canvas.height - 700);

      // Field lines
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(200, 900);
      ctx.lineTo(1720, 900);
      ctx.stroke();

      // Goal
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(1500, 750);
      ctx.lineTo(1500, 900);
      ctx.lineTo(1700, 900);
      ctx.lineTo(1700, 750);
      ctx.lineTo(1500, 750);
      ctx.stroke();

      // Net pattern
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 200; i += 30) {
        ctx.beginPath();
        ctx.moveTo(1500 + i, 750);
        ctx.lineTo(1500 + i, 900);
        ctx.stroke();
      }
      for (let i = 0; i < 150; i += 30) {
        ctx.beginPath();
        ctx.moveTo(1500, 750 + i);
        ctx.lineTo(1700, 750 + i);
        ctx.stroke();
      }
    }

    function drawKosovarFlag(x, y, size) {
      // Blue background
      ctx.fillStyle = '#244AA5';
      ctx.fillRect(x, y, size * 1.5, size);

      // Kosovo shape (simplified)
      ctx.fillStyle = '#D0A650';
      ctx.beginPath();
      ctx.moveTo(x + size * 0.4, y + size * 0.4);
      ctx.lineTo(x + size * 0.7, y + size * 0.35);
      ctx.lineTo(x + size * 0.9, y + size * 0.5);
      ctx.lineTo(x + size * 0.85, y + size * 0.7);
      ctx.lineTo(x + size * 0.5, y + size * 0.75);
      ctx.lineTo(x + size * 0.3, y + size * 0.65);
      ctx.closePath();
      ctx.fill();

      // Stars
      ctx.fillStyle = '#FFFFFF';
      for (let i = 0; i < 6; i++) {
        const starX = x + size * 0.3 + i * size * 0.15;
        const starY = y + size * 0.2;
        drawStar(starX, starY, 5, size * 0.04, size * 0.02);
      }
    }

    function drawStar(cx, cy, spikes, outerRadius, innerRadius) {
      let rot = Math.PI / 2 * 3;
      let x = cx;
      let y = cy;
      const step = Math.PI / spikes;

      ctx.beginPath();
      ctx.moveTo(cx, cy - outerRadius);
      for (let i = 0; i < spikes; i++) {
        x = cx + Math.cos(rot) * outerRadius;
        y = cy + Math.sin(rot) * outerRadius;
        ctx.lineTo(x, y);
        rot += step;

        x = cx + Math.cos(rot) * innerRadius;
        y = cy + Math.sin(rot) * innerRadius;
        ctx.lineTo(x, y);
        rot += step;
      }
      ctx.lineTo(cx, cy - outerRadius);
      ctx.closePath();
      ctx.fill();
    }

    function drawChild(x, y, legAngle, armAngle) {
      // Head
      ctx.fillStyle = '#FFD4A3';
      ctx.beginPath();
      ctx.arc(x, y - 100, 30, 0, Math.PI * 2);
      ctx.fill();

      // Hair
      ctx.fillStyle = '#2C1810';
      ctx.beginPath();
      ctx.arc(x, y - 110, 32, Math.PI, Math.PI * 2);
      ctx.fill();

      // Eyes
      ctx.fillStyle = '#000000';
      ctx.beginPath();
      ctx.arc(x - 10, y - 105, 3, 0, Math.PI * 2);
      ctx.arc(x + 10, y - 105, 3, 0, Math.PI * 2);
      ctx.fill();

      // Smile
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, y - 95, 12, 0.2, Math.PI - 0.2);
      ctx.stroke();

      // Body (Kosovo flag colors - blue shirt)
      ctx.fillStyle = '#244AA5';
      ctx.fillRect(x - 25, y - 70, 50, 60);

      // Arms
      ctx.strokeStyle = '#244AA5';
      ctx.lineWidth = 12;

      // Left arm
      ctx.beginPath();
      ctx.moveTo(x - 25, y - 60);
      ctx.lineTo(x - 40, y - 40 + Math.sin(armAngle) * 10);
      ctx.stroke();

      // Right arm
      ctx.beginPath();
      ctx.moveTo(x + 25, y - 60);
      ctx.lineTo(x + 40, y - 40 + Math.sin(armAngle + Math.PI) * 10);
      ctx.stroke();

      // Shorts (white)
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(x - 25, y - 10, 50, 35);

      // Legs
      ctx.strokeStyle = '#FFD4A3';
      ctx.lineWidth = 10;

      // Left leg
      ctx.beginPath();
      ctx.moveTo(x - 10, y + 25);
      ctx.lineTo(x - 15, y + 60 + Math.sin(legAngle) * 15);
      ctx.stroke();

      // Right leg (kicking leg)
      ctx.beginPath();
      ctx.moveTo(x + 10, y + 25);
      ctx.lineTo(x + 20 + Math.cos(legAngle) * 20, y + 50 + Math.sin(legAngle) * 20);
      ctx.stroke();

      // Shoes (black)
      ctx.fillStyle = '#000000';
      ctx.beginPath();
      ctx.ellipse(x - 15, y + 60 + Math.sin(legAngle) * 15, 12, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(x + 20 + Math.cos(legAngle) * 20, y + 50 + Math.sin(legAngle) * 20, 12, 6, legAngle, 0, Math.PI * 2);
      ctx.fill();
    }

    function drawBall(x, y) {
      // Ball
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(x, y, 20, 0, Math.PI * 2);
      ctx.fill();

      // Ball pattern (pentagons)
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, y - 15);
      ctx.lineTo(x - 10, y - 8);
      ctx.lineTo(x - 8, y + 5);
      ctx.lineTo(x + 8, y + 5);
      ctx.lineTo(x + 10, y - 8);
      ctx.closePath();
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(x - 10, y + 8, 6, 0, Math.PI * 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(x + 10, y + 8, 6, 0, Math.PI * 2);
      ctx.stroke();
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      drawBackground();
      drawKosovarFlag(100, 100, 80);

      // Animation logic
      if (frame < 120) {
        // Dribbling phase
        phase = 'dribble';
        childX = 400 + frame * 3;
        legAngle = Math.sin(frame * 0.2) * 0.5;
        armAngle = Math.sin(frame * 0.2) * 0.3;
        ballX = childX + 50 + Math.sin(frame * 0.3) * 10;
        ballY = 650 + Math.abs(Math.sin(frame * 0.3)) * 20;
      } else if (frame < 150) {
        // Preparing to kick
        phase = 'kick';
        const kickFrame = frame - 120;
        legAngle = kickFrame * 0.1;
        armAngle = -kickFrame * 0.05;
        ballX = childX + 50;
        ballY = 650;
      } else if (frame < 220) {
        // Ball flying to goal
        const flyFrame = frame - 150;
        if (flyFrame === 0) {
          ballVelX = 15;
          ballVelY = -8;
        }
        ballVelY += 0.3; // gravity
        ballX += ballVelX;
        ballY += ballVelY;

        legAngle = Math.max(0, 3 - flyFrame * 0.1);
        armAngle = 0;

        // Check if ball reached goal
        if (ballX > 1500 && ballX < 1700 && ballY > 750 && ballY < 900) {
          phase = 'celebrate';
        }
      } else {
        // Celebration
        phase = 'celebrate';
        armAngle = Math.sin(frame * 0.3) * 1.5;
        legAngle = Math.sin(frame * 0.2) * 0.3;

        // Child jumps
        childY = 600 - Math.abs(Math.sin((frame - 220) * 0.2)) * 40;
      }

      drawChild(childX, childY, legAngle, armAngle);
      drawBall(ballX, ballY);

      // Text overlay
      if (phase === 'celebrate' && frame > 240) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        ctx.fillRect(canvas.width / 2 - 250, canvas.height / 2 - 60, 500, 120);

        ctx.fillStyle = '#FFD700';
        ctx.font = 'bold 48px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('GOOOAL!', canvas.width / 2, canvas.height / 2);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = '32px Arial';
        ctx.fillText('🇽🇰 Kosovo Pride! 🇽🇰', canvas.width / 2, canvas.height / 2 + 50);
      }

      frame++;
      if (frame < totalFrames) {
        requestAnimationFrame(animate);
      } else {
        // Loop the animation
        frame = 0;
        childX = 400;
        childY = 600;
        ballX = 450;
        ballY = 650;
        ballVelX = 0;
        ballVelY = 0;
        requestAnimationFrame(animate);
      }
    }

    animate();
  }, []);

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#000',
    }}>
      <canvas
        ref={canvasRef}
        style={{
          maxWidth: '100%',
          maxHeight: '100%',
          objectFit: 'contain',
        }}
      />
    </div>
  );
}
