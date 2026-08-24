import React, { useRef, useEffect } from 'react'

import * as S from './styles'
import { Colors } from '../../styles'

// Define a estrutura de dados de cada partícula estelar individual.
interface GalaxyLineParticle {
  x: number
  y: number
  radius: number
  color: string
  alpha: number
  speed: number
  angle: number
  distance: number
  branchOffset: number
}

const GalaxyLinesCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let particles: GalaxyLineParticle[] = []
    let animationFrameId: number

    // ==========================================
    // CONFIGURAÇÕES CÓSMICAS E DE PERSPECTIVA
    // ==========================================
    const numParticles = 3000 // Quantidade total de estrelas/partículas
    const numBranches = 12 // Número de braços espirais da galáxia
    const galaxyWidthFactor = 0.65 // Fator de escala do tamanho da galáxia na tela

    // Achatamento do disco 3D (0 = linha reta, 1 = círculo perfeito)
    const tiltFactor = 0.45

    // Rotação diagonal
    const diagonalRotation = -25 * (Math.PI / 180)

    // ==========================================
    // CONTROLE DE REDIMENSIONAMENTO (RESPONSIVO)
    // ==========================================
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      initGalaxy() // Recalcula a galáxia proporcionalmente ao redimensionar a janela
    }

    // ==========================================
    // INICIALIZAÇÃO DA GALÁXIA
    // ==========================================
    const initGalaxy = () => {
      particles = []
      const centerX = canvas.width / 2
      const centerY = canvas.height / 2

      // Usa a maior dimensão da tela para manter a proporção correta no mobile e desktop
      const screenMax = Math.max(canvas.width, canvas.height)

      for (let i = 0; i < numParticles; i++) {
        const branchIndex = i % numBranches
        const baseAngle = (branchIndex / numBranches) * Math.PI * 2

        // Posicionamento e dispersão das partículas nos braços espirais
        const distance =
          Math.pow(Math.random(), 2) * (screenMax * galaxyWidthFactor) + 20
        const branchOffset = (Math.random() - 0.5) * (distance * 0.15)
        const angle = baseAngle + distance * 0.005 + branchOffset * 0.05

        // ==========================================
        // MAPA DE CORES POR DISTÂNCIA DO NÚCLEO
        // ==========================================
        const normalizedDist = distance / (screenMax * galaxyWidthFactor)
        let particleColor = ''

        if (normalizedDist < 0.15) {
          // Núcleo da galáxia
          const coreColors = [
            Colors.white,
            Colors.starWhite,
            Colors.silverLight,
            Colors.warningYellow,
          ]
          particleColor =
            coreColors[Math.floor(Math.random() * coreColors.length)]
        } else if (normalizedDist < 0.6) {
          // Corpo intermediário
          const midColors = [
            Colors.purple,
            Colors.pinkNeon,
            Colors.white,
            Colors.stellarBlue,
            Colors.silver,
          ]
          particleColor =
            midColors[Math.floor(Math.random() * midColors.length)]
        } else {
          // Bordas externas da galáxia
          const outerColors = [
            Colors.spaceGray,
            Colors.dustGray,
            Colors.purple,
            Colors.silverLight,
          ]
          particleColor =
            outerColors[Math.floor(Math.random() * outerColors.length)]
        }

        // ==========================================
        // MATRIZ DE ROTAÇÃO E PERSPECTIVA 3D
        // ==========================================
        const rawX = Math.cos(angle) * distance
        const rawY = Math.sin(angle) * distance * tiltFactor

        // Aplicação da rotação diagonal nos eixos X e Y
        const rotatedX =
          rawX * Math.cos(diagonalRotation) - rawY * Math.sin(diagonalRotation)
        const rotatedY =
          rawX * Math.sin(diagonalRotation) + rawY * Math.cos(diagonalRotation)

        // Adiciona a partícula finalizada ao array
        particles.push({
          x: centerX + rotatedX,
          y: centerY + rotatedY,
          radius: Math.random() * 1.5 + 0.3,
          color: particleColor,
          alpha: Math.random() * 0.6 + 0.1,
          speed: (Math.random() * 0.005 + 0.001) * 0.15,
          angle: angle,
          distance: distance,
          branchOffset: branchOffset,
        })
      }
    }

    // ==========================================
    // RENDERIZAÇÃO E ANIMAÇÃO DOS FRAMES
    // ==========================================
    const drawParticles = () => {
      // Cria o efeito de rastro suave limpando o canvas levemente a cada frame
      ctx.fillStyle = `${Colors.bgBlack}26`
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      const centerX = canvas.width / 2
      const centerY = canvas.height / 2

      particles.forEach((p) => {
        // Atualiza o ângulo orbital da partícula para criar o movimento de rotação
        p.angle += p.speed

        // Recalcula o achatamento 3D e a rotação diagonal em tempo de execução
        const rawX = Math.cos(p.angle) * p.distance
        const rawY = Math.sin(p.angle) * p.distance * tiltFactor

        const rotatedX =
          rawX * Math.cos(diagonalRotation) - rawY * Math.sin(diagonalRotation)
        const rotatedY =
          rawX * Math.sin(diagonalRotation) + rawY * Math.cos(diagonalRotation)

        p.x = centerX + rotatedX
        p.y = centerY + rotatedY

        // Desenha a partícula na tela com sua respectiva cor e opacidade (alpha)
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = `${p.color}${Math.floor(p.alpha * 255)
          .toString(16)
          .padStart(2, '0')}`
        ctx.fill()
      })
    }

    // Loop de animação contínua (requestAnimationFrame)
    const animate = () => {
      drawParticles()
      animationFrameId = requestAnimationFrame(animate)
    }

    // Listener para ajustar o tamanho da tela dinamicamente
    window.addEventListener('resize', resizeCanvas)
    resizeCanvas()
    animate()

    // Limpeza dos eventos e da animação ao desmontar o componente
    return () => {
      window.removeEventListener('resize', resizeCanvas)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return <S.CanvasContainer ref={canvasRef} />
}

export default GalaxyLinesCanvas
