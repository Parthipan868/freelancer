import { useEffect, useRef } from 'react';

export default function JunieBackground() {
    const canvasRef = useRef(null);
    const mouseRef = useRef({ x: 0, y: 0, active: false });
    const ripplesRef = useRef([]);
    const particlesRef = useRef([]);
    const timeRef = useRef(0);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        let animationId;
        
        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            initParticles();
        };
        
        const initParticles = () => {
            const particleCount = 200;
            particlesRef.current = [];
            
            for (let i = 0; i < particleCount; i++) {
                particlesRef.current.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    vx: (Math.random() - 0.5) * 0.5,
                    vy: (Math.random() - 0.5) * 0.5,
                    size: Math.random() * 2 + 1,
                    baseLightness: 50 + Math.random() * 20,
                    phase: Math.random() * Math.PI * 2,
                });
            }
        };

        const drawRadialBackground = () => {
            const centerX = canvas.width / 2;
            const centerY = canvas.height / 2;
            const maxRadius = Math.max(canvas.width, canvas.height);
            
            const gradient = ctx.createRadialGradient(
                centerX, centerY, 0,
                centerX, centerY, maxRadius
            );
            gradient.addColorStop(0, '#000000');
            gradient.addColorStop(1, '#001a00');
            
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        };

        resize();
        window.addEventListener('resize', resize);

        const animate = () => {
            timeRef.current += 0.02;
            
            ctx.fillStyle = 'rgba(0, 0, 0, 0.15)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            const mouse = mouseRef.current;

            particlesRef.current.forEach((p) => {
                if (mouse.active) {
                    const dx = mouse.x - p.x;
                    const dy = mouse.y - p.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    
                    if (dist < 200 && dist > 0) {
                        const force = (200 - dist) / 200;
                        p.vx += (dx / dist) * force * 0.01;
                        p.vy += (dy / dist) * force * 0.01;
                    }
                }

                p.vx *= 0.95;
                p.vy *= 0.95;
                
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0) p.x = canvas.width;
                if (p.x > canvas.width) p.x = 0;
                if (p.y < 0) p.y = canvas.height;
                if (p.y > canvas.height) p.y = 0;

                const lightness = p.baseLightness + Math.sin(timeRef.current + p.phase) * 20;
                const clampedLightness = Math.max(40, Math.min(70, lightness));
                
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = `hsl(150, 100%, ${clampedLightness}%)`;
                ctx.globalAlpha = 0.8;
                ctx.fill();
                ctx.globalAlpha = 1;
            });

            if (mouse.active) {
                ctx.save();
                ctx.globalCompositeOperation = 'destination-out';
                
                ctx.beginPath();
                ctx.moveTo(mouse.x, mouse.y);
                ctx.lineTo(mouse.x - 12, mouse.y - 20);
                ctx.lineTo(mouse.x - 4, mouse.y - 16);
                ctx.lineTo(mouse.x - 8, mouse.y - 28);
                ctx.lineTo(mouse.x + 4, mouse.y - 12);
                ctx.lineTo(mouse.x, mouse.y);
                ctx.fillStyle = 'rgba(255, 255, 255, 1)';
                ctx.fill();
                
                ctx.beginPath();
                ctx.arc(mouse.x, mouse.y - 16, 20, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
                ctx.fill();
                
                ctx.restore();

                ctx.save();
                ctx.beginPath();
                ctx.arc(mouse.x, mouse.y - 16, 25, 0, Math.PI * 2);
                const cursorGlow = ctx.createRadialGradient(
                    mouse.x, mouse.y - 16, 0,
                    mouse.x, mouse.y - 16, 25
                );
                cursorGlow.addColorStop(0, 'rgba(0, 255, 100, 0.5)');
                cursorGlow.addColorStop(1, 'rgba(0, 255, 100, 0)');
                ctx.fillStyle = cursorGlow;
                ctx.fill();
                ctx.restore();
            }

            ripplesRef.current = ripplesRef.current.filter((ripple) => {
                ripple.radius += 5;
                
                if (ripple.radius < 300) {
                    ctx.save();
                    ctx.globalCompositeOperation = 'destination-out';
                    
                    ctx.beginPath();
                    ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(0, 0, 0, ${0.3 - ripple.radius / 1000})`;
                    ctx.fill();
                    
                    ctx.beginPath();
                    ctx.arc(ripple.x, ripple.y, ripple.radius * 0.8, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(0, 0, 0, ${0.2 - ripple.radius / 1500})`;
                    ctx.fill();
                    
                    ctx.beginPath();
                    ctx.arc(ripple.x, ripple.y, ripple.radius * 0.6, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(0, 0, 0, ${0.15 - ripple.radius / 2000})`;
                    ctx.fill();
                    
                    ctx.restore();

                    particlesRef.current.forEach((p) => {
                        const dx = p.x - ripple.x;
                        const dy = p.y - ripple.y;
                        const dist = Math.sqrt(dx * dx + dy * dy);
                        
                        if (Math.abs(dist - ripple.radius) < 50 && dist > 0) {
                            const force = (50 - Math.abs(dist - ripple.radius)) / 50;
                            p.vx += (dx / dist) * force * 2;
                            p.vy += (dy / dist) * force * 2;
                        }
                    });
                }
                
                return ripple.radius < 300;
            });

            animationId = requestAnimationFrame(animate);
        };

        drawRadialBackground();
        animate();

        const handleMouseMove = (e) => {
            mouseRef.current.x = e.clientX;
            mouseRef.current.y = e.clientY;
            mouseRef.current.active = true;
        };

        const handleMouseLeave = () => {
            mouseRef.current.active = false;
        };

        const handleClick = (e) => {
            ripplesRef.current.push({
                x: e.clientX,
                y: e.clientY,
                radius: 0,
            });
        };

        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseleave', handleMouseLeave);
        document.addEventListener('click', handleClick);

        return () => {
            window.removeEventListener('resize', resize);
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseleave', handleMouseLeave);
            document.removeEventListener('click', handleClick);
            cancelAnimationFrame(animationId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                zIndex: 0,
                pointerEvents: 'none',
            }}
        />
    );
}
